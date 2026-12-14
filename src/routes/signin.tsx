import { validateReturnSearch } from "@omnidotdev/providers/react";
import { createFileRoute, redirect } from "@tanstack/react-router";

import { AuthRequired } from "@/components/layout";
import { BASE_URL } from "@/lib/config/env.config";

/**
 * Sign-in handoff. A signed-in page reached while signed out (an email link,
 * say), and loaders for surfaces that are not viewable while logged out
 * (private or nonexistent projects/tasks), redirect here with the requested
 * path in `redirect`; this kicks off the OAuth flow and returns the visitor
 * there afterward, rather than surfacing a 404. Only a same-origin path is
 * honored (the value is user-controlled); anything else falls back to home
 */
export const Route = createFileRoute("/signin")({
  validateSearch: validateReturnSearch,
  beforeLoad: ({ context: { session }, search }) => {
    if (session?.user?.rowId) {
      throw redirect({ href: search.redirect ?? "/workspaces" });
    }
  },
  component: SignInPage,
});

function SignInPage() {
  const { redirect: returnTo } = Route.useSearch();

  return (
    <div className="bg-background flex h-dvh flex-col">
      <AuthRequired
        redirectTo={returnTo ? `${BASE_URL}${returnTo}` : BASE_URL}
      />
    </div>
  );
}
