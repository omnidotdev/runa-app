import { Badge } from "@omnidotdev/thornberry/badge";
import { useNavigate, useParams } from "@tanstack/react-router";
import {
  AlignLeftIcon,
  CalendarIcon,
  MessageCircleIcon,
  PaperclipIcon,
} from "lucide-react";
import { useRef, useState } from "react";

import {
  ActionHint,
  Assignees,
  Label,
  RichTextEditor,
  Tooltip,
} from "@/components/core";
import useDialogStore, { DialogType } from "@/lib/hooks/store/useDialogStore";
import useDragStore from "@/lib/hooks/store/useDragStore";
import useTaskStore from "@/lib/hooks/store/useTaskStore";
import useViewer from "@/lib/hooks/useViewer";
import { canAssignTask, canEditTask } from "@/lib/permissions";
import { formatDueDate } from "@/lib/util/dueDate";
import { buildTaskKey } from "@/lib/util/taskUrl";
import TaskContextMenu from "../tasks/TaskContextMenu";
import BoardItemBase from "./BoardItemBase";

import type { LabelFragment, TaskFragment } from "@/generated/graphql";

interface Props {
  task: TaskFragment;
  index: number;
  displayId: string;
  /** Project prefix, so the task link lands on the canonical `PREFIX-number` key. */
  prefix?: string | null;
}

const BoardItem = ({ task, index, displayId, prefix }: Props) => {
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

  const handleSetTaskId = () => {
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

  const handleClearTaskId = () => {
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

  const navigateToTask = () => {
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
  };

  return (
    <TaskContextMenu
      taskRowId={task.rowId}
      canEdit={canEdit}
      canAssign={canAssign}
    >
      <BoardItemBase
        draggableId={task.rowId}
        index={index}
        displayId={displayId}
        priority={task.priority}
        isDragDisabled={!canEdit}
        onMouseEnter={handleSetTaskId}
        onMouseLeave={handleClearTaskId}
        onFocus={handleSetTaskId}
        onBlur={handleClearTaskId}
        onKeyDown={(evt) => {
          if (evt.key === "Enter") {
            navigateToTask();
          }
        }}
        onClick={navigateToTask}
        content={
          <RichTextEditor
            defaultContent={task?.content}
            className="dark:bg-background min-h-0! w-fit border-0 p-0 text-left text-xs [&_.ProseMirror]:line-clamp-2 [&_.ProseMirror]:overflow-hidden"
            skeletonClassName="h-4 w-40"
            editable={false}
          />
        }
        assignees={
          task.assignees.nodes.length > 0 ? (
            <ActionHint
              enabled={canAssign}
              positioning={{ placement: "bottom-end", gutter: -4 }}
              tooltip="Update Assignees"
              shortcut="A"
            >
              <Assignees
                assignees={task.assignees.nodes.map(
                  (assignee) => assignee.user?.identityProviderId!,
                )}
                className="flex w-fit items-center"
              />
            </ActionHint>
          ) : undefined
        }
        labels={
          task.taskLabels.nodes.length > 0 ? (
            <ActionHint
              enabled={canEdit}
              positioning={{ placement: "top-start", shift: -6 }}
              tooltip="Update Labels"
              shortcut="L"
            >
              <div className="flex max-h-6 flex-wrap gap-1 overflow-hidden">
                {task.taskLabels.nodes.slice(0, 3).map(({ label }) => (
                  <Label key={label?.rowId} label={label as LabelFragment} />
                ))}
                {task.taskLabels.nodes.length > 3 && (
                  <Badge variant="outline" className="border-border text-xs">
                    +{task.taskLabels.nodes.length - 3}
                  </Badge>
                )}
              </div>
            </ActionHint>
          ) : undefined
        }
        footer={
          <div className="text-base-500 dark:text-base-400 ml-auto flex items-center gap-2 text-xs">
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

            {task.attachments.totalCount > 0 && (
              <Tooltip
                positioning={{ placement: "top" }}
                tooltip={`${task.attachments.totalCount} attachment${task.attachments.totalCount === 1 ? "" : "s"}`}
                trigger={
                  <div className="flex items-center gap-0.5">
                    <PaperclipIcon className="size-3" />
                    <span>{task.attachments.totalCount}</span>
                  </div>
                }
              />
            )}

            {task.dueDate && (
              <ActionHint
                enabled={canEdit}
                positioning={{ placement: "top-end", shift: -8 }}
                tooltip="Update Due Date"
                shortcut="D"
              >
                <div className="flex items-center gap-1">
                  <CalendarIcon className="size-3" />
                  <span>{formatDueDate(task.dueDate, task.dueHasTime)}</span>
                </div>
              </ActionHint>
            )}
          </div>
        }
      />
    </TaskContextMenu>
  );
};

export default BoardItem;
