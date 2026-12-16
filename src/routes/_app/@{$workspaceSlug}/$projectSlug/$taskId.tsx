import {
  SheetContent,
  SheetRoot,
  SheetTrigger,
} from "@omnidotdev/thornberry/sheet";
import { useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import {
  ArrowLeftIcon,
  FolderInputIcon,
  LinkIcon,
  MoreHorizontalIcon,
  SlidersHorizontalIcon,
  Trash2Icon,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useDebounceCallback } from "usehooks-ts";

import { Link, LinkPreviews, RichTextEditor } from "@/components/core";
import { NotFound } from "@/components/layout";
import { AttachmentsSection, Comments, TaskActivity } from "@/components/tasks";
import DeleteTaskDialog from "@/components/tasks/DeleteTaskDialog";
import MoveTaskDialog from "@/components/tasks/MoveTaskDialog";
import TaskKey from "@/components/tasks/TaskKey";
import TaskProperties from "@/components/tasks/TaskProperties";
import { Button } from "@/components/ui/button";
import {
  MenuContent,
  MenuItem,
  MenuPositioner,
  MenuRoot,
  MenuTrigger,
} from "@/components/ui/menu";
import { useTasksQuery, useUpdateTaskMutation } from "@/generated/graphql";
import useDialogStore, { DialogType } from "@/lib/hooks/store/useDialogStore";
import useTaskStore from "@/lib/hooks/store/useTaskStore";
import useViewer from "@/lib/hooks/useViewer";
import useViewportSize, { Breakpoint } from "@/lib/hooks/useViewportSize";
import loadOgVersion from "@/lib/og/loadOgVersion";
import ogImageUrl from "@/lib/og/ogImageUrl";
import projectOptions from "@/lib/options/project.options";
import projectBySlugOptions from "@/lib/options/projectBySlug.options";
import taskOptions from "@/lib/options/task.options";
import taskByNumberOptions from "@/lib/options/taskByNumber.options";
import {
  canAssignTask,
  canDeleteAttachment,
  canEditTask,
} from "@/lib/permissions";
import createMetaTags from "@/lib/util/createMetaTags";
import getQueryKeyPrefix from "@/lib/util/getQueryKeyPrefix";
import signInHref from "@/lib/util/signInHref";
import { buildTaskKey, parseTaskParam, stripMarkup } from "@/lib/util/taskUrl";

import type { TaskQuery } from "@/generated/graphql";
import type { OgCardTarget } from "@/server/functions/og";

/** A title's visible text, ignoring the markup the editor wraps it in */
const titleText = (html: string | null | undefined): string =>
  (html ?? "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();

export const Route = createFileRoute(
  "/_app/@{$workspaceSlug}/$projectSlug/$taskId",
)({
  loader: async ({
    params: { taskId: taskParam, workspaceSlug, projectSlug },
    context: { queryClient, organizationId, session },
    preload,
  }) => {
    if (!organizationId) throw notFound();

    const { projectBySlugAndOrganizationId: project } =
      await queryClient.ensureQueryData(
        projectBySlugOptions({ slug: projectSlug, organizationId }),
      );

    // Unauth users can only view public projects. Private (or nonexistent)
    // projects, which the visitor may be able to access once authenticated,
    // hand off to sign-in and return here afterward rather than surfacing a 404
    // (which would also leak whether the slug exists)
    if (!session?.user?.rowId && !project?.isPublic) {
      throw redirect({
        href: signInHref(`/@${workspaceSlug}/${projectSlug}/${taskParam}`),
      });
    }

    if (!project) throw notFound();

    const parsed = parseTaskParam(taskParam);
    if (parsed.type === "invalid") throw notFound();

    // resolve the task rowId from either the legacy UUID permalink or the
    // vanity {number}-{slug} key
    let resolved: { rowId: string; number: number; content?: string | null };
    if (parsed.type === "uuid") {
      const { task } = await queryClient.ensureQueryData(
        taskOptions({ rowId: parsed.rowId }),
      );
      if (!task) throw notFound();
      resolved = {
        rowId: task.rowId,
        number: task.number!,
        content: task.content,
      };
    } else {
      const { taskByProjectIdAndNumber: task } =
        await queryClient.ensureQueryData(
          taskByNumberOptions({
            projectId: project.rowId,
            number: parsed.number,
          }),
        );
      if (!task) throw notFound();
      resolved = {
        rowId: task.rowId,
        number: task.number!,
        content: task.content,
      };
    }

    // redirect legacy UUID permalinks and stale title slugs to the canonical key
    const canonicalKey = buildTaskKey({
      prefix: project.prefix,
      number: resolved.number,
      content: resolved.content,
    });
    // Guard against preload so hovering a legacy/stale task link does not navigate
    if (!preload && taskParam !== canonicalKey) {
      throw redirect({
        to: "/@{$workspaceSlug}/$projectSlug/$taskId",
        params: { workspaceSlug, projectSlug, taskId: canonicalKey },
        replace: true,
      });
    }

    const ogTarget: OgCardTarget = [
      "task",
      workspaceSlug,
      projectSlug,
      String(resolved.number),
    ];

    // ensure the full task (keyed by rowId) is cached for the page components
    const [, ogVersion] = await Promise.all([
      queryClient.ensureQueryData(taskOptions({ rowId: resolved.rowId })),
      project.isPublic ? loadOgVersion(ogTarget) : null,
    ]);

    const title = resolved.content ? stripMarkup(resolved.content) : "";

    return {
      organizationId,
      projectId: project.rowId,
      projectName: project.name,
      taskId: resolved.rowId,
      taskTitle: title || undefined,
      // only public projects have a dynamic card (the route is gated to public
      // too); a task in a private project advertises the static Runa card
      ogImageUrl: project.isPublic
        ? ogImageUrl(ogTarget, ogVersion)
        : undefined,
      isPublicAccess: !session?.user?.rowId || undefined,
    };
  },
  head: ({ loaderData }) => ({
    meta: createMetaTags({
      title: loaderData?.taskTitle ?? "Task",
      description: loaderData?.projectName
        ? `View and manage a task for ${loaderData.projectName}.`
        : undefined,
      image: loaderData?.ogImageUrl,
    }),
  }),
  notFoundComponent: () => <NotFound>Task Not Found</NotFound>,
  component: TaskPage,
});

function TaskPage() {
  const loaderData = Route.useLoaderData();
  const isPublicAccess =
    "isPublicAccess" in loaderData && loaderData.isPublicAccess;
  const { session } = Route.useRouteContext();

  if (isPublicAccess || !session?.user?.rowId) {
    return <PublicTaskView />;
  }

  return <AuthenticatedTaskPage />;
}

function PublicTaskView() {
  const { projectId, taskId } = Route.useLoaderData();
  const { workspaceSlug, projectSlug } = Route.useParams();

  const { data: task } = useSuspenseQuery({
    ...taskOptions({ rowId: taskId }),
    select: (data) => data?.task,
  });

  const { data: project } = useSuspenseQuery({
    ...projectOptions({ rowId: projectId }),
    select: (data) => data?.project,
  });

  return (
    <div className="custom-scrollbar flex w-full flex-col overflow-y-auto px-6 py-10">
      <div className="mb-6 flex items-center gap-1">
        <Link
          to="/@{$workspaceSlug}/$projectSlug"
          params={{ workspaceSlug, projectSlug }}
          variant="ghost"
          size="icon"
          aria-label="Go back"
        >
          <ArrowLeftIcon className="size-4" />
        </Link>

        <TaskKey
          prefix={project?.prefix}
          number={task?.number}
          className="text-muted-foreground text-sm"
        />
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_280px]">
        <div className="flex min-w-0 flex-col gap-6">
          <RichTextEditor
            defaultContent={task?.content}
            className="min-h-0 border-0 bg-transparent p-0 text-2xl font-semibold dark:bg-transparent"
            editorClassName="min-h-0"
            skeletonClassName="h-8 min-w-40"
            editable={false}
          />

          {task?.description && (
            <div className="prose dark:prose-invert max-w-none">
              <RichTextEditor
                defaultContent={task.description}
                className="min-h-0 border-0 bg-transparent p-0 dark:bg-transparent"
                editorClassName="min-h-0"
                editable={false}
              />
            </div>
          )}
        </div>

        <aside className="hidden lg:block">
          <div className="sticky top-0">
            {task && (
              <TaskProperties
                task={task}
                projectId={projectId}
                editable={false}
                canAssign={false}
                onPatch={() => {}}
              />
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}

function AuthenticatedTaskPage() {
  const { projectId, organizationId, taskId } = Route.useLoaderData();
  const { workspaceSlug, projectSlug } = Route.useParams();

  // keep the shared task store pointed at the resolved rowId so dialogs opened
  // from the detail route (where the URL param is a vanity key) target it
  const { setTaskId } = useTaskStore();
  useEffect(() => {
    setTaskId(taskId);
  }, [taskId, setTaskId]);

  const matches = useViewportSize({ breakpoint: Breakpoint.Large });
  const [isTaskSidebarOpen, setIsTaskSidebarOpen] = useState(false);

  const { data: task } = useSuspenseQuery({
    ...taskOptions({ rowId: taskId }),
    select: (data) => data?.task,
  });

  // UX only, the API refuses the same writes: a task is edited by its author
  // or a workspace admin, and assigned by any workspace member
  const viewer = useViewer();
  const canEdit = canEditTask(viewer, task?.authorId);
  const canAssign = canAssignTask(viewer);

  const { data: project } = useSuspenseQuery({
    ...projectOptions({ rowId: projectId }),
    select: (data) => data?.project,
  });

  const queryClient = useQueryClient();
  const taskQueryKey = taskOptions({ rowId: taskId }).queryKey;

  const { mutate: updateTask } = useUpdateTaskMutation({
    onMutate: async (variables) => {
      // cancel any outgoing refetches
      await queryClient.cancelQueries({ queryKey: taskQueryKey });

      // snapshot the previous value
      const previousTask = queryClient.getQueryData(taskQueryKey);

      // optimistically update the cache
      queryClient.setQueryData<TaskQuery>(taskQueryKey, (old) => {
        if (!old?.task) return old;
        return {
          ...old,
          task: { ...old.task, ...variables.patch },
        } as TaskQuery;
      });

      // return context with the previous value
      return { previousTask };
    },
    onError: (_err, _variables, context) => {
      // rollback on error
      if (context?.previousTask) {
        queryClient.setQueryData(taskQueryKey, context.previousTask);
      }
    },
    meta: {
      invalidates: [
        // invalidate this specific task
        taskQueryKey,
        getQueryKeyPrefix(useTasksQuery),
      ],
      errorMessage: "Couldn't update the task. Please try again.",
    },
  });

  const handleContentUpdate = useDebounceCallback(updateTask, 300);
  const handleDescriptionUpdate = useDebounceCallback(updateTask, 300);

  const { setIsOpen: setIsDeleteTaskDialogOpen } = useDialogStore({
    type: DialogType.DeleteTask,
  });
  const { setIsOpen: setIsMoveTaskDialogOpen } = useDialogStore({
    type: DialogType.MoveTask,
  });

  useEffect(() => {
    if (matches && isTaskSidebarOpen) {
      setIsTaskSidebarOpen(false);
    }
  }, [matches, isTaskSidebarOpen]);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("Link copied to clipboard");
    } catch {
      // clipboard unavailable (e.g. insecure context); ignore silently
    }
  };

  return (
    <div className="custom-scrollbar flex w-full flex-col overflow-y-auto px-6 py-10">
      {/* Top bar */}
      <div className="mb-6 flex items-center justify-between gap-3">
        <div className="flex items-center gap-1">
          <Link
            to="/@{$workspaceSlug}/$projectSlug"
            params={{ workspaceSlug, projectSlug }}
            variant="ghost"
            size="icon"
            aria-label="Go back"
          >
            <ArrowLeftIcon className="size-4" />
          </Link>

          <TaskKey
            prefix={project?.prefix}
            number={task?.number}
            className="text-muted-foreground text-sm"
          />
        </div>

        <div className="flex items-center gap-1">
          {/* Properties live in a slide-over on smaller screens */}
          <div className="lg:hidden">
            <SheetRoot
              open={isTaskSidebarOpen}
              onOpenChange={({ open }) => setIsTaskSidebarOpen(open)}
            >
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Properties">
                  <SlidersHorizontalIcon className="size-4" />
                </Button>
              </SheetTrigger>
              <SheetContent className="w-3/4 overflow-y-auto p-4" side="right">
                {task && (
                  <TaskProperties
                    task={task}
                    projectId={projectId}
                    editable={canEdit}
                    canAssign={canAssign}
                    onPatch={(patch) => updateTask({ rowId: taskId, patch })}
                  />
                )}
              </SheetContent>
            </SheetRoot>
          </div>

          <MenuRoot positioning={{ placement: "bottom-end" }}>
            <MenuTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Task actions">
                <MoreHorizontalIcon className="size-4" />
              </Button>
            </MenuTrigger>

            <MenuPositioner>
              <MenuContent>
                <MenuItem value="copy" onClick={copyLink}>
                  <LinkIcon />
                  <span>Copy link</span>
                </MenuItem>

                {canEdit && (
                  <MenuItem
                    value="move"
                    onClick={() => setIsMoveTaskDialogOpen(true)}
                  >
                    <FolderInputIcon />
                    <span>Move to project</span>
                  </MenuItem>
                )}

                {canEdit && (
                  <MenuItem
                    value="delete"
                    variant="destructive"
                    onClick={() => setIsDeleteTaskDialogOpen(true)}
                  >
                    <Trash2Icon />
                    <span>Delete task</span>
                  </MenuItem>
                )}
              </MenuContent>
            </MenuPositioner>
          </MenuRoot>
        </div>
      </div>

      {/* Body */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_280px]">
        <div className="flex min-w-0 flex-col gap-6">
          <RichTextEditor
            defaultContent={task?.content}
            className="min-h-0 border-0 bg-transparent p-0 text-2xl font-semibold outline-none hover:outline-none dark:bg-transparent"
            editorClassName="min-h-0"
            skeletonClassName="h-8 min-w-40"
            editable={canEdit}
            hideToolbar
            onUpdate={({ getHTML, isEmpty }) => {
              // Only save on a genuine change. Lexical fires onUpdate on initial
              // content load/normalization too, which otherwise writes the task
              // (and emits an event) just from viewing it.
              // Compare as text, and only once the task is loaded: right after
              // a move the page re-keys and the editor can re-emit the same
              // title in different markup, which recorded a bogus rename.
              const next = getHTML();
              if (
                task &&
                !isEmpty &&
                titleText(next) !== titleText(task.content)
              ) {
                handleContentUpdate({
                  rowId: taskId,
                  patch: { content: next },
                });
              }
            }}
          />

          <RichTextEditor
            defaultContent={task?.description}
            editable={canEdit}
            enableBlockDrag
            imageUpload={{ taskId }}
            placeholder={canEdit ? "Add a description…" : undefined}
            className="min-h-[160px] overflow-hidden rounded-xl border"
            skeletonClassName="h-[160px]"
            onUpdate={({ getHTML, isEmpty }) => {
              // Only save on a genuine change (see title editor above); the
              // initial-load emit must not write the task on view.
              const next = isEmpty ? "" : getHTML();
              if (task && next !== (task.description ?? "")) {
                handleDescriptionUpdate({
                  rowId: taskId,
                  patch: { description: next },
                });
              }
            }}
          />

          <LinkPreviews content={task?.description} />

          <AttachmentsSection
            taskId={taskId}
            organizationId={organizationId}
            canUpload={canEdit}
            canDelete={(uploaderId) =>
              canDeleteAttachment(viewer, {
                uploaderId,
                taskAuthorId: task?.authorId,
              })
            }
          />
          <Comments />
          <TaskActivity />
        </div>

        <aside className="hidden lg:block">
          <div className="sticky top-0">
            {task && (
              <TaskProperties
                task={task}
                projectId={projectId}
                editable={canEdit}
                canAssign={canAssign}
                onPatch={(patch) => updateTask({ rowId: taskId, patch })}
              />
            )}
          </div>
        </aside>
      </div>

      <DeleteTaskDialog />

      <MoveTaskDialog
        currentProjectId={projectId}
        organizationId={organizationId}
        workspaceSlug={workspaceSlug}
      />
    </div>
  );
}
