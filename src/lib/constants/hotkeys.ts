import { GLOBAL_HOTKEYS } from "@omnidotdev/thornberry/use-hotkeys";

/**
 * Runa keyboard bindings, in the TanStack Hotkeys format. The shared bindings
 * (command palette, theme toggle) are sourced from thornberry's
 * `GLOBAL_HOTKEYS` so they stay normalized across the fleet; the rest are
 * Runa-specific.
 */
export const Hotkeys = {
  CommandPalette: GLOBAL_HOTKEYS.commandPalette,
  ToggleTheme: GLOBAL_HOTKEYS.toggleTheme,
  ShowShortcuts: "?",
  ToggleSidebar: "B",
  ToggleViewMode: "V",
  CreateTask: "C",
  CreateProject: "P",
  ToggleFilter: "F",
  UpdateAssignees: "A",
  UpdateDueDate: "D",
  UpdateTaskLabels: "L",
  UpdateTaskStatus: "S",
  UpdateTaskPriority: "Shift+P",
  ToggleSidebarOptions: "Shift+O",
  // TODO: enable once team billing implemented
  // InviteMember: "I",
} as const;

export type Hotkeys = (typeof Hotkeys)[keyof typeof Hotkeys];
