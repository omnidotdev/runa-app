import { describe, expect, it } from "bun:test";

import { Route } from "@/routes/_app/@{$workspaceSlug}";

/**
 * Handles are stored lowercase, so `/@Acme` moves permanently (301) to
 * `/@acme`. Project slugs and task keys keep their case
 */

type RedirectOptions = { href?: string; statusCode?: number };

/** A signed-in visitor who belongs to the `acme` workspace */
const context = {
  session: { organizations: [{ id: "org-1", slug: "acme" }] },
  isPublicAccess: false,
  authDegraded: false,
};

/** Where the workspace layout's `beforeLoad` sent `href`, or undefined */
const redirectFor = async (
  href: string,
): Promise<RedirectOptions | undefined> => {
  const beforeLoad = Route.options.beforeLoad as unknown as (ctx: {
    params: { workspaceSlug: string };
    location: { href: string };
    context: typeof context;
  }) => Promise<unknown>;

  try {
    await beforeLoad({
      params: { workspaceSlug: "acme" },
      location: { href },
      context,
    });
    return undefined;
  } catch (error) {
    return (error as { options: RedirectOptions }).options;
  }
};

describe("workspace handle addresses", () => {
  it("move a handle with capitals to its lowercase form for good", async () => {
    expect(await redirectFor("/@Acme?mode=public#Top")).toEqual(
      expect.objectContaining({
        href: "/@acme?mode=public#Top",
        statusCode: 301,
      }),
    );
  });

  it("keep the project slug and task key as sent", async () => {
    expect(await redirectFor("/@ACME/Web/API-42")).toEqual(
      expect.objectContaining({ href: "/@acme/Web/API-42", statusCode: 301 }),
    );
  });

  it("leave a lowercase handle alone", async () => {
    expect(await redirectFor("/@acme/web/API-42")).toBeUndefined();
  });
});
