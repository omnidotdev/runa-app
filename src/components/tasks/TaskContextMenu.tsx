import { Portal } from "@ark-ui/react/portal";
import { useNavigate, useParams } from "@tanstack/react-router";
import { Trash2Icon } from "lucide-react";

import { Shortcut } from "@/components/core";
import {
  MenuContent,
  MenuContextTrigger,
  MenuItem,
  MenuPositioner,
  MenuRoot,
} from "@/components/ui/menu";
import { Hotkeys } from "@/lib/constants/hotkeys";
import useDialogStore, { DialogType } from "@/lib/hooks/store/useDialogStore";
import useTaskStore from "@/lib/hooks/store/useTaskStore";

import type { PropsWithChildren } from "react";

type Props = {
  taskRowId: string;
  /** Whether the viewer may edit the task (its author, or a workspace admin or owner) */
  canEdit: boolean;
  /** Whether the viewer may change the assignees (any workspace member) */
  canAssign: boolean;
};

/**
 * Right-click menu for a task card. Lists only the actions the viewer may take;
 * the API refuses the rest regardless.
 */
const TaskContextMenu = ({
  taskRowId,
  canEdit,
  canAssign,
  children,
}: PropsWithChildren<Props>) => {
  const navigate = useNavigate();
  const { workspaceSlug, projectSlug } = useParams({
    from: "/_app/@{$workspaceSlug}/$projectSlug/",
  });

  const { setTaskId } = useTaskStore();

  const { setIsOpen: setIsUpdateAssigneesDialogOpen } = useDialogStore({
    type: DialogType.UpdateAssignees,
  });
  const { setIsOpen: setIsUpdateDueDateDialogOpen } = useDialogStore({
    type: DialogType.UpdateDueDate,
  });
  const { setIsOpen: setIsUpdateTaskLabelsDialogOpen } = useDialogStore({
    type: DialogType.UpdateTaskLabels,
  });
  const { setIsOpen: setIsDeleteTaskDialogOpen } = useDialogStore({
    type: DialogType.DeleteTask,
  });
  const { setIsOpen: setIsMoveTaskDialogOpen } = useDialogStore({
    type: DialogType.MoveTask,
  });

  const navigateToTask = () => {
    navigate({
      to: "/@{$workspaceSlug}/$projectSlug/$taskId",
      params: { workspaceSlug, projectSlug, taskId: taskRowId },
    });
  };

  const handleOpenAssigneesDialog = () => {
    setTaskId(taskRowId);
    setIsUpdateAssigneesDialogOpen(true);
  };

  const handleOpenDueDateDialog = () => {
    setTaskId(taskRowId);
    setIsUpdateDueDateDialogOpen(true);
  };

  const handleOpenTaskLabelsDialog = () => {
    setTaskId(taskRowId);
    setIsUpdateTaskLabelsDialogOpen(true);
  };

  const handleOpenDeleteTaskDialog = () => {
    setTaskId(taskRowId);
    setIsDeleteTaskDialogOpen(true);
  };

  const handleOpenMoveTaskDialog = () => {
    setTaskId(taskRowId);
    setIsMoveTaskDialogOpen(true);
  };

  return (
    <MenuRoot>
      <MenuContextTrigger className="w-full">{children}</MenuContextTrigger>

      <Portal>
        <MenuPositioner>
          <MenuContent>
            <MenuItem value="view" onSelect={navigateToTask}>
              View Task Details
            </MenuItem>

            {canAssign && (
              <MenuItem value="assignees" onSelect={handleOpenAssigneesDialog}>
                Update Assignees
                <Shortcut>{Hotkeys.UpdateAssignees}</Shortcut>
              </MenuItem>
            )}

            {canEdit && (
              <>
                <MenuItem value="date" onSelect={handleOpenDueDateDialog}>
                  Update Date
                  <Shortcut>{Hotkeys.UpdateDueDate}</Shortcut>
                </MenuItem>

                <MenuItem value="labels" onSelect={handleOpenTaskLabelsDialog}>
                  Update Labels
                  <Shortcut>{Hotkeys.UpdateTaskLabels}</Shortcut>
                </MenuItem>

                <MenuItem value="move" onSelect={handleOpenMoveTaskDialog}>
                  Move to Project
                </MenuItem>

                <MenuItem
                  value="delete"
                  variant="destructive"
                  onSelect={handleOpenDeleteTaskDialog}
                >
                  <Trash2Icon /> <span>Delete</span>
                </MenuItem>
              </>
            )}
          </MenuContent>
        </MenuPositioner>
      </Portal>
    </MenuRoot>
  );
};

export default TaskContextMenu;
