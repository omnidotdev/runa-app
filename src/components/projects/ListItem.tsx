import { Draggable } from "@hello-pangea/dnd";
import { useNavigate, useParams } from "@tanstack/react-router";
import { AlignLeftIcon, CalendarIcon, MessageCircleIcon } from "lucide-react";
import { useRef, useState } from "react";

import {
  ActionHint,
  Assignees,
  Label,
  RichTextEditor,
  Tooltip,
} from "@/components/core";
import { PriorityIcon } from "@/components/tasks";
import useDialogStore, { DialogType } from "@/lib/hooks/store/useDialogStore";
import useDragStore from "@/lib/hooks/store/useDragStore";
import useTaskStore from "@/lib/hooks/store/useTaskStore";
import useViewer from "@/lib/hooks/useViewer";
import { canAssignTask, canEditTask } from "@/lib/permissions";
import { formatDueDate } from "@/lib/util/dueDate";
import { buildTaskKey } from "@/lib/util/taskUrl";
import { cn } from "@/lib/utils";
import TaskContextMenu from "../tasks/TaskContextMenu";

import type { LabelFragment, TaskFragment } from "@/generated/graphql";

interface Props {
  task: TaskFragment;
  index: number;
  displayId: string;
  /** Project prefix, so the task link lands on the canonical `PREFIX-number` key. */
  prefix?: string | null;
}

const ListItem = ({ task, index, displayId, prefix }: Props) => {
  const navigate = useNavigate();
  const { workspaceSlug, projectSlug } = useParams({
    from: "/_app/@{$workspaceSlug}/$projectSlug/",
  });

  const [isHovered, setIsHovered] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const { isDragging } = useDragStore();
  const { taskId, setTaskId } = useTaskStore();
  const { isOpen: isUpdateAssigneesDialogOpen } = useDialogStore({
      type: DialogType.UpdateAssignees,
    }),
    { isOpen: isUpdateDueDateDialogOpen } = useDialogStore({
      type: DialogType.UpdateDueDate,
    }),
    { isOpen: isUpdateTaskLabelsDialogOpen } = useDialogStore({
      type: DialogType.UpdateTaskLabels,
    });

  const isUpdateDialogOpen =
    isUpdateAssigneesDialogOpen ||
    isUpdateDueDateDialogOpen ||
    isUpdateTaskLabelsDialogOpen;

  // UX only, the API refuses the same writes: the author or a workspace admin
  // edits, moves, and deletes a task, and any workspace member assigns it
  const viewer = useViewer();
  const canEdit = canEditTask(viewer, task.authorId);
  const canAssign = canAssignTask(viewer);

  const handleOnMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      setIsHovered(true);
      // NB: tracking global `isDragging` is important to not trigger these handlers while a user is dragging a task
      if (!isUpdateDialogOpen && !isDragging && !taskId) {
        setTaskId(task.rowId);
      }
    }, 300);
  };

  const handleOnMouseLeave = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    if (isHovered) {
      setIsHovered(false);
      if (!isUpdateDialogOpen && !isDragging && taskId) {
        setTaskId(null);
      }
    }
  };

  return (
    <TaskContextMenu
      taskRowId={task.rowId}
      canEdit={canEdit}
      canAssign={canAssign}
    >
      <Draggable
        draggableId={task.rowId}
        index={index}
        isDragDisabled={!canEdit}
      >
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.draggableProps}
            {...provided.dragHandleProps}
            // NB: tracking global `isDragging` is important to not trigger these handlers while a user is dragging a task
            onMouseEnter={handleOnMouseEnter}
            onMouseLeave={handleOnMouseLeave}
            onClick={() => {
              if (!snapshot.isDragging) {
                navigate({
                  to: "/@{$workspaceSlug}/$projectSlug/$taskId",
                  params: {
                    workspaceSlug,
                    projectSlug,
                    taskId: buildTaskKey({
                      prefix,
                      number: task.number!,
                      content: task.content,
                    }),
                  },
                });
              }
            }}
            className={cn(
              "group flex cursor-pointer items-center gap-3 bg-background px-3 py-1.5 last:rounded-b-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
              snapshot.isDragging ? "z-10 rounded-md border" : "",
            )}
          >
            <PriorityIcon
              priority={task.priority}
              className="shrink-0 scale-75 opacity-50"
            />

            <span className="text-base-400 dark:text-base-400 shrink-0 font-mono text-xs">
              {displayId}
            </span>

            <div className="min-w-0 flex-1">
              <RichTextEditor
                defaultContent={task?.content}
                className="w-full border-0 bg-transparent p-0 text-left dark:bg-transparent"
                editorClassName="line-clamp-1 min-h-0 p-0 text-xs md:text-xs"
                skeletonClassName="h-4 w-40"
                editable={false}
              />
            </div>

            <div className="hidden shrink-0 items-center gap-2 sm:flex">
              {task.taskLabels.nodes.length > 0 && (
                <ActionHint
                  enabled={canEdit}
                  positioning={{
                    placement: "top-start",
                    shift: -6,
                  }}
                  tooltip="Update Labels"
                  shortcut="L"
                >
                  <div className="flex flex-wrap gap-1">
                    {task.taskLabels.nodes?.map(({ label }) => (
                      <Label
                        key={label?.rowId}
                        label={label as LabelFragment}
                      />
                    ))}
                  </div>
                </ActionHint>
              )}

              <div className="text-base-500 dark:text-base-400 flex items-center gap-2 text-xs">
                {task.description && (
                  <Tooltip
                    positioning={{ placement: "top" }}
                    tooltip="Has description"
                    trigger={
                      <div className="flex items-center">
                        <AlignLeftIcon className="size-3" />
                      </div>
                    }
                  />
                )}

                {task.posts.totalCount > 0 && (
                  <Tooltip
                    positioning={{ placement: "top" }}
                    tooltip={`${task.posts.totalCount} comment${task.posts.totalCount === 1 ? "" : "s"}`}
                    trigger={
                      <div className="flex items-center gap-0.5">
                        <MessageCircleIcon className="size-3" />
                        <span>{task.posts.totalCount}</span>
                      </div>
                    }
                  />
                )}

                {task.dueDate && (
                  <ActionHint
                    enabled={canEdit}
                    positioning={{
                      placement: "top-end",
                      shift: -8,
                    }}
                    tooltip="Update Due Date"
                    shortcut="D"
                  >
                    <div className="flex items-center gap-1">
                      <CalendarIcon className="size-3" />
                      <span>
                        {formatDueDate(task.dueDate, task.dueHasTime)}
                      </span>
                    </div>
                  </ActionHint>
                )}
              </div>
            </div>

            {task.assignees.nodes.length > 0 && (
              <ActionHint
                enabled={canAssign}
                positioning={{
                  placement: "bottom-end",
                  gutter: -4,
                }}
                tooltip="Update Assignees"
                shortcut="A"
              >
                <Assignees
                  assignees={task.assignees.nodes.map(
                    (assignee) => assignee.user?.identityProviderId!,
                  )}
                  className="flex w-fit shrink-0 items-center"
                />
              </ActionHint>
            )}
          </div>
        )}
      </Draggable>
    </TaskContextMenu>
  );
};

export default ListItem;
