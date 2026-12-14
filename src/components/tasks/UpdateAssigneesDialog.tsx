import { useQuery } from "@tanstack/react-query";
import { useLoaderData, useParams } from "@tanstack/react-router";
import { useEffect } from "react";
import { useHotkeys } from "react-hotkeys-hook";

import { Button } from "@/components/ui/button";
import {
  DialogBackdrop,
  DialogCloseTrigger,
  DialogContent,
  DialogDescription,
  DialogPositioner,
  DialogRoot,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  useCreateAssigneeMutation,
  useDeleteAssigneeMutation,
  useTasksQuery,
} from "@/generated/graphql";
import { Hotkeys } from "@/lib/constants/hotkeys";
import { taskFormDefaults } from "@/lib/constants/taskFormDefaults";
import useDialogStore, { DialogType } from "@/lib/hooks/store/useDialogStore";
import useTaskStore from "@/lib/hooks/store/useTaskStore";
import useForm from "@/lib/hooks/useForm";
import useViewer from "@/lib/hooks/useViewer";
import pricesOptions from "@/lib/options/prices.options";
import subscriptionOptions from "@/lib/options/subscription.options";
import taskOptions from "@/lib/options/task.options";
import { canAssignTask } from "@/lib/permissions";
import { getMaxAssignees, getTierFromSubscription } from "@/lib/types/tier";
import getQueryKeyPrefix from "@/lib/util/getQueryKeyPrefix";
import { parseTaskParam } from "@/lib/util/taskUrl";
import AssigneeLimitNotice from "./AssigneeLimitNotice";
import UpdateAssignees from "./UpdateAssignees";

export default function UpdateAssigneesDialog() {
  const { taskId: paramsTaskId } = useParams({ strict: false });
  const { organizationId } = useLoaderData({
    from: "/_app/@{$workspaceSlug}",
  });

  const { taskId: storeTaskId, setTaskId } = useTaskStore();
  // on the detail route the URL param is a vanity key, so fall back to the
  // store (set to the resolved rowId); only a legacy UUID param is a rowId
  const taskId =
    paramsTaskId && parseTaskParam(paramsTaskId).type === "uuid"
      ? paramsTaskId
      : storeTaskId;

  const { isOpen, setIsOpen } = useDialogStore({
    type: DialogType.UpdateAssignees,
  });

  // any workspace member may assign a task (UX only, the API decides)
  const canAssign = canAssignTask(useViewer());

  const taskQueryKey = taskOptions({ rowId: taskId! }).queryKey;

  const { data: task } = useQuery({
    ...taskOptions({ rowId: taskId! }),
    enabled: !!taskId,
    select: (data) => data?.task,
  });

  // TODO: Fetch subscriptions from loader data
  const { data: subscription } = useQuery({
    ...subscriptionOptions(organizationId!),
    enabled: !!organizationId,
  });

  const { data: prices } = useQuery({
    ...pricesOptions(),
  });

  const tier = getTierFromSubscription(
    subscription,
    prices,
    subscription?.priceId,
  );

  const maxAssignees = getMaxAssignees(tier);

  const defaultAssignees = task?.assignees?.nodes?.map(
    (assignee) => assignee?.user?.identityProviderId!,
  );

  const mutationOptions = {
    meta: {
      invalidates: [taskQueryKey, getQueryKeyPrefix(useTasksQuery)],
      errorMessage: "Couldn't update the assignees. Please try again.",
    },
  };

  const { mutateAsync: removeAssigneeAsync } =
    useDeleteAssigneeMutation(mutationOptions);
  const { mutateAsync: addNewAssigneeAsync } =
    useCreateAssigneeMutation(mutationOptions);

  const form = useForm({
    defaultValues: {
      ...taskFormDefaults,
      assignees: defaultAssignees ?? [],
    },
    onSubmit: async ({ value: { assignees }, formApi }) => {
      const currentNodes = task?.assignees?.nodes ?? [];

      const toRemove = currentNodes.filter(
        (node) => !assignees.includes(node?.user?.identityProviderId!),
      );
      const toAdd = assignees.filter(
        (node) => !defaultAssignees?.includes(node),
      );

      // TODO: shouldn't be necessary
      if (toRemove.length === 0 && toAdd.length === 0) {
        formApi.reset();
        setIsOpen(false);
        setTaskId(null);
        return;
      }

      const mutations: Promise<unknown>[] = [];
      for (const node of toRemove) {
        mutations.push(
          removeAssigneeAsync({ taskId: taskId!, userId: node.userId }).then(
            (data) => {
              return data;
            },
          ),
        );
      }

      for (const userId of toAdd) {
        mutations.push(
          addNewAssigneeAsync({
            input: { assignee: { taskId: taskId!, userId } },
          }).then((data) => {
            return data;
          }),
        );
      }

      await Promise.allSettled(mutations);

      formApi.reset();
      setIsOpen(false);
      setTaskId(null);
    },
  });

  useHotkeys(
    Hotkeys.UpdateAssignees,
    () => setIsOpen(!isOpen),
    { description: "Create/Update Assignees", enabled: canAssign },
    [isOpen],
  );

  // Re-sync the form to the current task whenever the dialog opens or the target
  // task changes. The hotkey toggles `isOpen` directly, so `onOpenChange` never
  // fires on open; without this, a previously-hovered card's assignees leak in.
  // biome-ignore lint/correctness/useExhaustiveDependencies: reset is keyed on the resolved task, not the derived defaultAssignees
  useEffect(() => {
    if (isOpen) {
      form.reset({ ...taskFormDefaults, assignees: defaultAssignees ?? [] });
    }
  }, [isOpen, taskId, task]);

  if (!taskId || !canAssign) return null;

  return (
    <DialogRoot
      open={isOpen}
      onOpenChange={({ open }) => {
        setIsOpen(open);
        if (!open) {
          setTaskId(null);
        }
      }}
    >
      <DialogBackdrop />

      <DialogPositioner>
        <DialogContent>
          <DialogCloseTrigger />

          <DialogTitle>Update Assignees</DialogTitle>

          <DialogDescription>
            Update the users assigned to this task.
          </DialogDescription>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              e.stopPropagation();
              form.handleSubmit();
            }}
            className="flex flex-col gap-2"
          >
            <UpdateAssignees
              form={form}
              maxAssignees={maxAssignees}
              // pass default assignees instead of relying on form values
              initialAssignees={defaultAssignees}
            />

            <AssigneeLimitNotice tier={tier} maxAssignees={maxAssignees} />

            <div className="mt-4 flex justify-end gap-2">
              <DialogCloseTrigger asChild>
                <Button variant="outline">Cancel</Button>
              </DialogCloseTrigger>

              <form.Subscribe
                selector={(state) => [
                  state.canSubmit,
                  state.isSubmitting,
                  state.isDirty,
                ]}
              >
                {([canSubmit, isSubmitting, isDirty]) => (
                  <Button
                    type="submit"
                    disabled={!canSubmit || isSubmitting || !isDirty}
                  >
                    Update Assignees
                  </Button>
                )}
              </form.Subscribe>
            </div>
          </form>
        </DialogContent>
      </DialogPositioner>
    </DialogRoot>
  );
}
