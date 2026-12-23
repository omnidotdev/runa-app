import { Button } from "@omnidotdev/thornberry/button";
import {
  DialogBackdrop,
  DialogCloseTrigger,
  DialogContent,
  DialogDescription,
  DialogPortal,
  DialogPositioner,
  DialogRoot,
  DialogTitle,
} from "@omnidotdev/thornberry/dialog";
import { Input } from "@omnidotdev/thornberry/input";
import { useHotkey } from "@omnidotdev/thornberry/use-hotkeys";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "@tanstack/react-router";
import { useRef } from "react";
import { toast } from "sonner";

import {
  useCreateProjectMutation,
  useProjectColumnsQuery,
  useProjectsQuery,
  useProjectsSidebarQuery,
} from "@/generated/graphql";
import { Hotkeys } from "@/lib/constants/hotkeys";
import { mutationErrorToast } from "@/lib/contentCheck/contentCheckToast";
import useDialogStore, { DialogType } from "@/lib/hooks/store/useDialogStore";
import useProjectStore from "@/lib/hooks/store/useProjectStore";
import { useCurrentUserRole } from "@/lib/hooks/useCurrentUserRole";
import useForm from "@/lib/hooks/useForm";
import useMaxProjectsReached from "@/lib/hooks/useMaxProjectsReached";
import projectColumnsOptions from "@/lib/options/projectColumns.options";
import projectsOptions from "@/lib/options/projects.options";
import { Role } from "@/lib/permissions";
import { keyBetween } from "@/lib/util/fractionalKey";
import generatePrefix from "@/lib/util/generatePrefix";
import generateSlug from "@/lib/util/generateSlug";
import getQueryKeyPrefix from "@/lib/util/getQueryKeyPrefix";
import resolveProjectColumnId from "@/lib/util/resolveProjectColumnId";
import { submitOnEnter, submitOnModEnter } from "@/lib/util/submitOnEnter";
import { useWorkspace } from "@/providers/WorkspaceProvider";

const CreateProjectDialog = () => {
  const { workspaceSlug } = useParams({ strict: false });

  const nameRef = useRef<HTMLInputElement>(null);
  const orgContext = useWorkspace();

  const currentOrg = workspaceSlug
    ? orgContext?.workspaces.find((org) => org.slug === workspaceSlug)
    : undefined;
  const organizationId = currentOrg?.id;
  const orgName = currentOrg?.name;

  const { projectColumnId, setProjectColumnId } = useProjectStore();

  // Get role from IDP organization claims
  const currentUserRole = useCurrentUserRole(organizationId);
  const isMember = !organizationId || currentUserRole === Role.Member;

  const maxProjectsReached = useMaxProjectsReached(organizationId);

  const { data: projects } = useQuery({
    ...projectsOptions({ organizationId: organizationId! }),
    enabled: !!organizationId,
    select: (data) => data?.projects?.nodes ?? [],
  });

  const { data: projectColumns } = useQuery({
    ...projectColumnsOptions({ organizationId: organizationId! }),
    enabled: !!organizationId,
    select: (data) => data?.projectColumns?.nodes ?? [],
  });

  const newProjectColumnId =
    projectColumnId ?? projectColumns?.[0]?.rowId ?? null;

  const { isOpen: isCreateProjectOpen, setIsOpen: setIsCreateProjectOpen } =
    useDialogStore({
      type: DialogType.CreateProject,
    });

  useHotkey(
    Hotkeys.CreateProject,
    () => setIsCreateProjectOpen(!isCreateProjectOpen),
    { enabled: !!workspaceSlug },
  );

  const { mutateAsync: createNewProject } = useCreateProjectMutation({
    meta: {
      invalidates: [
        getQueryKeyPrefix(useProjectsQuery),
        getQueryKeyPrefix(useProjectColumnsQuery),
        getQueryKeyPrefix(useProjectsSidebarQuery),
      ],
    },
    // Default columns and user preference are created server-side
  });

  const isProjectNameAvailable = async (name: string) => {
    if (!projects) return true;

    return !projects.some(
      (project) => project.name.toLowerCase() === name.toLowerCase(),
    );
  };

  const form = useForm({
    defaultValues: {
      name: "",
      description: "",
      projectColumnId: newProjectColumnId,
    },
    validators: {
      onSubmitAsync: async ({ value }) => {
        if (value.name.trim().length < 3) {
          return {
            fields: {
              name: "Project name must be at least 3 characters long",
            },
          };
        }

        const isAvailable = await isProjectNameAvailable(value.name);

        if (!isAvailable) {
          return {
            fields: {
              name: "This project name is already taken",
            },
          };
        }

        return null;
      },
    },
    onSubmit: async ({ value, formApi }) => {
      // Resolve the target column, falling back to the first available one.
      // A workspace always has default columns provisioned, but guard against
      // the empty case rather than sending a null column id (which the API
      // rejects with an opaque error).
      const targetColumnId = resolveProjectColumnId(
        value.projectColumnId,
        projectColumns,
      );

      if (!targetColumnId) {
        toast.error("This workspace is still being set up. Please try again.");
        return;
      }

      // Append the new project after the last one in the target project column.
      // `projects` is returned `COLUMN_INDEX_ASC`.
      const lastProjectInColumn = (projects ?? [])
        .filter((p) => p.projectColumnId === targetColumnId)
        .at(-1);

      toast.promise(
        createNewProject({
          input: {
            project: {
              organizationId: organizationId!,
              name: value.name,
              slug: generateSlug(value.name),
              prefix: generatePrefix(value.name),
              description: value.description,
              projectColumnId: targetColumnId,
              columnIndex: keyBetween(
                lastProjectInColumn?.columnIndex ?? null,
                null,
              ),
            },
          },
        }),
        {
          loading: "Creating Project...",
          success: "Project created successfully!",
          error: (error) =>
            mutationErrorToast(
              error,
              "Something went wrong! Please try again.",
            ),
        },
      );

      setIsCreateProjectOpen(false);
      setProjectColumnId(null);
      formApi.reset();
    },
  });

  if (!workspaceSlug || isMember || maxProjectsReached) return null;

  return (
    <DialogRoot
      open={isCreateProjectOpen}
      onOpenChange={({ open }) => {
        setIsCreateProjectOpen(open);
        form.reset();

        if (!open) {
          setProjectColumnId(null);
        }
      }}
      initialFocusEl={() => nameRef.current}
      trapFocus
    >
      <DialogPortal>
        <DialogBackdrop />
        <DialogPositioner>
          <DialogContent>
            <DialogCloseTrigger />
            <div className="flex flex-col gap-1.5">
              <DialogTitle>Create Project</DialogTitle>
              <DialogDescription>
                Create a new project for the{" "}
                <strong className="text-primary">{orgName}</strong> workspace.
              </DialogDescription>
            </div>

            <form
              onSubmit={async (e) => {
                e.preventDefault();
                e.stopPropagation();
                await form.handleSubmit();
              }}
              onKeyDown={submitOnModEnter(() => form.handleSubmit())}
              className="flex flex-col gap-2"
            >
              <form.Field name="name">
                {(field) => (
                  <div className="flex flex-col gap-2">
                    <Input
                      ref={nameRef}
                      name="name"
                      type="text"
                      value={field.state.value}
                      onChange={(e) => field.handleChange(e.target.value)}
                      onKeyDown={submitOnEnter(() => form.handleSubmit())}
                      placeholder="Project Name"
                      autoComplete="off"
                    />

                    {field.state.meta.errors.map((error, index) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: Allow index key for error messages
                      <p key={index} className="text-destructive text-xs">
                        {error}
                      </p>
                    ))}
                  </div>
                )}
              </form.Field>

              <form.Field name="description">
                {(field) => (
                  <textarea
                    name="description"
                    autoComplete="off"
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                    placeholder="Project Description (optional)"
                    className="border-input placeholder:text-muted-foreground focus-visible:ring-ring focus-visible:ring-offset-background aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 flex field-sizing-content min-h-16 w-full rounded-md border px-3 py-2 text-xs shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
                  />
                )}
              </form.Field>

              <div className="mt-4 flex justify-end gap-2">
                <Button
                  onClick={() => {
                    setIsCreateProjectOpen(false);
                    form.reset();
                  }}
                  variant="outline"
                  tabIndex={0}
                >
                  Cancel
                </Button>

                <form.Subscribe
                  selector={(state) => [
                    state.canSubmit,
                    state.isSubmitting,
                    state.isDefaultValue,
                  ]}
                >
                  {([canSubmit, isSubmitting, isDefaultValue]) => (
                    <Button
                      type="submit"
                      disabled={!canSubmit || isSubmitting || isDefaultValue}
                      tabIndex={0}
                    >
                      Create
                    </Button>
                  )}
                </form.Subscribe>
              </div>
            </form>
          </DialogContent>
        </DialogPositioner>
      </DialogPortal>
    </DialogRoot>
  );
};

export default CreateProjectDialog;
