import { useQuery } from "@tanstack/react-query";
import { useMatch, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";

import ConfirmDialog from "@/components/ui/confirm-dialog";
import {
  useDeleteTaskMutation,
  useProjectQuery,
  useTasksQuery,
} from "@/generated/graphql";
import useDialogStore, { DialogType } from "@/lib/hooks/store/useDialogStore";
import useTaskStore from "@/lib/hooks/store/useTaskStore";
import taskOptions from "@/lib/options/task.options";
import getQueryKeyPrefix from "@/lib/util/getQueryKeyPrefix";
import { isTaskRowId, stripMarkup } from "@/lib/util/taskUrl";

const DeleteTaskDialog = () => {
  const navigate = useNavigate();

  const { taskId } = useTaskStore();

  const taskDetailMatch = useMatch({
    from: "/_app/@{$workspaceSlug}/$projectSlug/$taskId",
    shouldThrow: false,
  });

  const {
    isOpen: isDeleteTaskDialogOpen,
    setIsOpen: setIsDeleteTaskDialogOpen,
  } = useDialogStore({
    type: DialogType.DeleteTask,
  });

  // the task's title, so the confirmation names what is about to go
  const { data: taskTitle } = useQuery({
    ...taskOptions({ rowId: taskId! }),
    enabled: isDeleteTaskDialogOpen && isTaskRowId(taskId),
    select: (data) => stripMarkup(data?.task?.content ?? ""),
  });

  const { mutate: deleteTask, isPending } = useDeleteTaskMutation({
    meta: {
      invalidates: [
        getQueryKeyPrefix(useTasksQuery),
        getQueryKeyPrefix(useProjectQuery),
      ],
    },

    onSuccess: () => {
      if (taskDetailMatch) {
        navigate({
          to: "/@{$workspaceSlug}/$projectSlug",
          params: {
            workspaceSlug: taskDetailMatch.params.workspaceSlug,
            projectSlug: taskDetailMatch.params.projectSlug,
          },
          replace: true,
        });
      }
    },

    // generic on purpose, a refusal included: the server's reason stays server-side
    onError: () => {
      toast.error("Failed to delete task. Please try again.");
    },

    onSettled: () => setIsDeleteTaskDialogOpen(false),
  });

  return (
    <ConfirmDialog
      open={isDeleteTaskDialogOpen}
      onOpenChange={setIsDeleteTaskDialogOpen}
      title={taskTitle ? `Delete task "${taskTitle}"?` : "Delete this task?"}
      description="The task, its comments, and its attachments are removed for everyone. This action cannot be undone."
      confirmLabel="Delete"
      isPending={isPending}
      onConfirm={() => {
        // the detail route param is a vanity key, so always use the resolved
        // rowId the page keeps in the task store, and guard against ever
        // sending a non-rowId to the UUID-typed mutation
        if (!isTaskRowId(taskId)) {
          toast.error("Failed to delete task. Please try again.");
          setIsDeleteTaskDialogOpen(false);
          return;
        }

        deleteTask({ rowId: taskId });
      }}
    />
  );
};

export default DeleteTaskDialog;
