/**
 * Runa-specific keyboard bindings, in the TanStack Hotkeys format. The shared
 * bindings (command palette, theme, sidebar, shortcuts list) live in
 * thornberry's `GLOBAL_HOTKEYS` so they stay normalized across the fleet
 */
export const Hotkeys = {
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
