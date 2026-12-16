/**
 * UI-level permission helpers for role-based access control.
 *
 * IMPORTANT: These functions are for UI/UX purposes only (e.g., hiding buttons, disabling actions).
 * Actual authorization is enforced server-side via the PDP.
 * The API is the security boundary - these checks simply provide a better user experience
 * by preventing users from attempting actions they cannot perform.
 */

/**
 * Role type matching the IDP organization member roles.
 * This replaces the GraphQL Role enum since membership is now managed by the IDP.
 */
export type Role = "owner" | "admin" | "member";

/**
 * Role enum-like object for compatibility with existing code.
 */
export const Role = {
  Owner: "owner" as const,
  Admin: "admin" as const,
  Member: "member" as const,
};

/**
 * Check if user has admin or owner role.
 */
export const isAdminOrOwner = (role: Role): boolean =>
  role === Role.Admin || role === Role.Owner;

/**
 * Check if user is the workspace owner.
 */
export const isOwner = (role: Role): boolean => role === Role.Owner;

/**
 * The signed-in viewer as the permission checks below see them.
 */
export interface Viewer {
  /** The viewer's runa-api user row id */
  userId?: string | null;
  /** The viewer's role in the workspace that owns the resource, absent when they are not a member */
  role?: Role;
}

/**
 * Check if the viewer wrote a row. Both ids must be known, so a missing
 * session id or a missing author never counts as a match.
 */
export const isAuthor = (
  viewer: Viewer,
  authorId: string | null | undefined,
): boolean => !!viewer.userId && !!authorId && viewer.userId === authorId;

/**
 * Check if the viewer may edit, move, or delete a task, or change its status,
 * priority, due date, labels, and attachments: its author, or a workspace
 * admin or owner. Mirrors the API's task, task label, and attachment upload rules.
 */
export const canEditTask = (
  viewer: Viewer,
  taskAuthorId: string | null | undefined,
): boolean =>
  !!viewer.role &&
  (isAuthor(viewer, taskAuthorId) || isAdminOrOwner(viewer.role));

/**
 * Check if the viewer may assign or unassign members on a task. The API asks
 * only for membership of the task's project, so any workspace member may,
 * whoever wrote the task.
 */
export const canAssignTask = (viewer: Viewer): boolean => !!viewer.role;

/**
 * Check if the viewer may edit or delete a comment: its author, or a workspace
 * admin or owner.
 */
export const canManageComment = (
  viewer: Viewer,
  commentAuthorId: string | null | undefined,
): boolean =>
  !!viewer.role &&
  (isAuthor(viewer, commentAuthorId) || isAdminOrOwner(viewer.role));

/**
 * Check if the viewer may remove an attachment: its uploader, the task's
 * author, or a workspace admin or owner.
 */
export const canDeleteAttachment = (
  viewer: Viewer,
  {
    uploaderId,
    taskAuthorId,
  }: {
    uploaderId: string | null | undefined;
    taskAuthorId: string | null | undefined;
  },
): boolean =>
  !!viewer.role &&
  (isAuthor(viewer, uploaderId) || canEditTask(viewer, taskAuthorId));
