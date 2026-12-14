import { useLoaderData, useRouteContext } from "@tanstack/react-router";

import { useCurrentUserRole } from "@/lib/hooks/useCurrentUserRole";

import type { Viewer } from "@/lib/permissions";

/**
 * The signed-in viewer of the current workspace: their runa-api user row id
 * from the session, and their workspace role from the token claims. Feeds the
 * UI permission checks in `@/lib/permissions`; the API stays the authority.
 */
const useViewer = (): Viewer => {
  const { session } = useRouteContext({ from: "/_app" });
  const { organizationId } = useLoaderData({
    from: "/_app/@{$workspaceSlug}",
  });
  const role = useCurrentUserRole(organizationId);

  return { userId: session?.user?.rowId, role };
};

export default useViewer;
