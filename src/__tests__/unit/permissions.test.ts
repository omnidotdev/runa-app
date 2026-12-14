import { describe, expect, it } from "bun:test";

import {
  Role,
  canAssignTask,
  canDeleteAttachment,
  canEditTask,
  canManageComment,
  isAdminOrOwner,
  isAuthor,
  isOwner,
} from "@/lib/permissions";

import type { Viewer } from "@/lib/permissions";

const ME = "user-me";
const SOMEONE_ELSE = "user-other";

const member: Viewer = { userId: ME, role: Role.Member };
const admin: Viewer = { userId: ME, role: Role.Admin };
const owner: Viewer = { userId: ME, role: Role.Owner };
/** Signed in, but not a member of the workspace that owns the resource */
const outsider: Viewer = { userId: ME };

describe("isAdminOrOwner", () => {
  it("returns true for owner", () => {
    expect(isAdminOrOwner(Role.Owner)).toBe(true);
  });

  it("returns true for admin", () => {
    expect(isAdminOrOwner(Role.Admin)).toBe(true);
  });

  it("returns false for member", () => {
    expect(isAdminOrOwner(Role.Member)).toBe(false);
  });
});

describe("isOwner", () => {
  it("returns true for owner", () => {
    expect(isOwner(Role.Owner)).toBe(true);
  });

  it("returns false for admin", () => {
    expect(isOwner(Role.Admin)).toBe(false);
  });

  it("returns false for member", () => {
    expect(isOwner(Role.Member)).toBe(false);
  });
});

describe("isAuthor", () => {
  it("matches the viewer's own row", () => {
    expect(isAuthor(member, ME)).toBe(true);
  });

  it("does not match someone else's row", () => {
    expect(isAuthor(member, SOMEONE_ELSE)).toBe(false);
  });

  it("never matches when either id is missing", () => {
    // an unresolved session id and an authorless row are both undefined, and
    // must not read as the same person
    expect(isAuthor({ role: Role.Member }, undefined)).toBe(false);
    expect(isAuthor({ userId: null, role: Role.Member }, null)).toBe(false);
    expect(isAuthor(member, null)).toBe(false);
    expect(isAuthor({ role: Role.Member }, ME)).toBe(false);
  });
});

describe("canEditTask", () => {
  it("lets a member edit the task they wrote", () => {
    expect(canEditTask(member, ME)).toBe(true);
  });

  it("keeps a member off someone else's task", () => {
    expect(canEditTask(member, SOMEONE_ELSE)).toBe(false);
  });

  it("lets a workspace admin or owner edit any task", () => {
    expect(canEditTask(admin, SOMEONE_ELSE)).toBe(true);
    expect(canEditTask(owner, SOMEONE_ELSE)).toBe(true);
    // an admin still may before the task's author has loaded
    expect(canEditTask(admin, undefined)).toBe(true);
  });

  it("keeps a member off a task whose author is unknown", () => {
    expect(canEditTask(member, undefined)).toBe(false);
    expect(canEditTask(member, null)).toBe(false);
  });

  it("refuses anyone outside the workspace, even the task's author", () => {
    expect(canEditTask(outsider, ME)).toBe(false);
  });
});

describe("canAssignTask", () => {
  it("lets any workspace member assign, whoever wrote the task", () => {
    expect(canAssignTask(member)).toBe(true);
    expect(canAssignTask(admin)).toBe(true);
    expect(canAssignTask(owner)).toBe(true);
  });

  it("refuses anyone outside the workspace", () => {
    expect(canAssignTask(outsider)).toBe(false);
  });
});

describe("canManageComment", () => {
  it("lets a member edit or delete their own comment", () => {
    expect(canManageComment(member, ME)).toBe(true);
  });

  it("keeps a member off someone else's comment", () => {
    expect(canManageComment(member, SOMEONE_ELSE)).toBe(false);
  });

  it("lets a workspace admin or owner manage anyone's comment", () => {
    expect(canManageComment(admin, SOMEONE_ELSE)).toBe(true);
    expect(canManageComment(owner, SOMEONE_ELSE)).toBe(true);
  });

  it("refuses an author who is no longer in the workspace", () => {
    expect(canManageComment(outsider, ME)).toBe(false);
  });
});

describe("canDeleteAttachment", () => {
  it("lets a member remove a file they uploaded to someone else's task", () => {
    expect(
      canDeleteAttachment(member, {
        uploaderId: ME,
        taskAuthorId: SOMEONE_ELSE,
      }),
    ).toBe(true);
  });

  it("lets a member remove any file on a task they wrote", () => {
    expect(
      canDeleteAttachment(member, {
        uploaderId: SOMEONE_ELSE,
        taskAuthorId: ME,
      }),
    ).toBe(true);
  });

  it("keeps a member off someone else's file on someone else's task", () => {
    expect(
      canDeleteAttachment(member, {
        uploaderId: SOMEONE_ELSE,
        taskAuthorId: SOMEONE_ELSE,
      }),
    ).toBe(false);
  });

  it("lets a workspace admin remove any file", () => {
    expect(
      canDeleteAttachment(admin, {
        uploaderId: SOMEONE_ELSE,
        taskAuthorId: SOMEONE_ELSE,
      }),
    ).toBe(true);
  });

  it("refuses an uploader who is no longer in the workspace", () => {
    expect(
      canDeleteAttachment(outsider, {
        uploaderId: ME,
        taskAuthorId: ME,
      }),
    ).toBe(false);
  });
});
