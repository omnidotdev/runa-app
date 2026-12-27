import { beforeEach, describe, expect, it, mock } from "bun:test";

import {
  isAccountMissing,
  markAccountMissing,
} from "@/lib/auth/accountMissing";
import * as authFunctions from "@/server/functions/auth";

/**
 * A session with no `rowId` is ended only when the API answered that it has no
 * account for it, never because the API could not be reached
 */

const signOutAndRedirect = mock(async () => {
  throw new Error("signed out");
});

mock.module("@/server/functions/auth", () => ({
  ...authFunctions,
  signOutAndRedirect,
}));

const { Route: appRoute } = await import("@/routes/_app");
const { Route: homeRoute } = await import("@/routes/_public/index");

type Context = {
  session: { user: { rowId?: string } } | null;
  authDegraded: boolean;
  accountMissing: boolean;
};

const context = (overrides: Partial<Context> = {}): Context => ({
  session: { user: {} },
  authDegraded: false,
  accountMissing: false,
  ...overrides,
});

const open = (
  route: { options: { beforeLoad?: unknown } },
  ctx: Context,
): Promise<unknown> =>
  (route.options.beforeLoad as (args: unknown) => Promise<unknown>)({
    params: {},
    location: { href: "/workspaces" },
    context: ctx,
    preload: false,
  });

beforeEach(() => signOutAndRedirect.mockClear());

describe("a session with no account id", () => {
  it("is ended when the API has no account for it", async () => {
    for (const route of [appRoute, homeRoute])
      await expect(
        open(route, context({ accountMissing: true })),
      ).rejects.toThrow("signed out");

    expect(signOutAndRedirect).toHaveBeenCalledTimes(2);
  });

  it("is kept, with an error to retry, when the account could not be looked up", async () => {
    await expect(open(appRoute, context())).rejects.toThrow(
      "We couldn't load your account",
    );
    expect(signOutAndRedirect).not.toHaveBeenCalled();
  });

  it("is kept on the home page when the account could not be looked up", async () => {
    await open(homeRoute, context());
    expect(signOutAndRedirect).not.toHaveBeenCalled();
  });

  it("goes on to the sign-in recovery when its token could not be refreshed", async () => {
    await open(appRoute, context({ authDegraded: true }));
    expect(signOutAndRedirect).not.toHaveBeenCalled();
  });
});

describe("the API's answer that there is no account", () => {
  it("is kept for the request that asked, and no other", () => {
    const asked = new Request("http://test/");
    markAccountMissing(asked);

    expect(isAccountMissing(asked)).toBe(true);
    expect(isAccountMissing(new Request("http://test/"))).toBe(false);
  });
});
