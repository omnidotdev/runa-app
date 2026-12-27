import {
  SessionRecoveryNotice,
  useIdentitySync,
} from "@omnidotdev/providers/react";
import { Button, buttonVariants } from "@omnidotdev/thornberry/button";
import { SidebarInset } from "@omnidotdev/thornberry/sidebar";
import {
  Outlet,
  createFileRoute,
  redirect,
  useRouter,
  useSearch,
} from "@tanstack/react-router";
import { useEffect, useMemo } from "react";

import { AppSidebar, Link, Logo, ThemeToggle } from "@/components/core";
import { NotFound } from "@/components/layout";
import { CreateProjectDialog } from "@/components/workspaces";
import { followSignOut, followSwitch } from "@/lib/auth/followIdentity";
import { clearReauthAttempt } from "@/lib/auth/reauthGuard";
import signIn from "@/lib/auth/signIn";
import app from "@/lib/config/app.config";
import { BASE_URL } from "@/lib/config/env.config";
import { EventsProvider } from "@/providers/EventsProvider";
import SidebarProvider from "@/providers/SidebarProvider";
import WorkspaceProvider from "@/providers/WorkspaceProvider";

// Noop provider for client-side (main @omnidotdev/providers entry requires Node.js)
const eventsProvider = {
  async emit() {
    return {
      eventId: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
    };
  },
};

/**
 * Same-origin path to come back to after a sign-in is restored (a degraded
 * workspace page sends its path to /workspaces as `from`). The value comes
 * from the query string, so anything but an absolute path is ignored
 */
const restorePath = (from: string | undefined) =>
  from?.startsWith("/") && !from.startsWith("//") ? from : undefined;

export const Route = createFileRoute("/_app")({
  beforeLoad: async ({
    params,
    context: { session, authDegraded, accountMissing },
    location,
  }) => {
    const { workspaceSlug, projectSlug } = params as {
      workspaceSlug?: string;
      projectSlug?: string;
    };

    if (!session?.user?.rowId) {
      // Public project URLs (workspace + project segments present) are
      // handled downstream by `$workspaceSlug.tsx`, which fetches the org
      // without auth and short-circuits on `isPublicAccess`.
      if (workspaceSlug && projectSlug) {
        return { isPublicAccess: true };
      }

      // keep the page asked for (an email link, say) through sign-in
      if (!session?.user) {
        throw redirect({ to: "/signin", search: { redirect: location.href } });
      }

      // The API has no account for this session: clear it
      if (accountMissing) {
        const { signOutAndRedirect } = await import("@/server/functions/auth");
        await signOutAndRedirect();
      }

      // The account could not be looked up, so the session is kept. A degraded
      // one goes on to the sign-in recovery below
      if (!authDegraded)
        throw new Error(
          "We couldn't load your account. Try again in a moment.",
        );
    }

    // A degraded session (refresh-token grant failed, so no fresh access token)
    // still carries a cached rowId, so it passes the gate above, but its
    // authenticated workspace data fetches 401 and the suspense loaders rethrow
    // into the error boundary ("Something went wrong"). Route workspace-scoped
    // degraded sessions to /workspaces, which surfaces a graceful "Sign in
    // again" prompt (useReAuth) to mint fresh tokens. /workspaces has no
    // workspaceSlug, so it is exempt and there is no redirect loop.
    if (authDegraded && workspaceSlug) {
      throw redirect({ to: "/workspaces" });
    }

    return {};
  },
  notFoundComponent: () => <NotFound>Workspace Not Found</NotFound>,
  component: AppLayout,
});

function AppLayout() {
  const router = useRouter();
  const { session, authDegraded, authStatus, idpSessionHash, authBaseUrl } =
    Route.useRouteContext();
  const search = useSearch({ strict: false }) as {
    mode?: string;
    from?: string;
  };

  // Stay signed in as the same account as Omni (follow a switch or sign-out
  // made in another app), and restore a sign-in Omni ended, once across every
  // tab so tabs never race each other's sign-in
  const { recovery, signInAgain } = useIdentitySync({
    authBaseUrl,
    subject: session?.user?.identityProviderId,
    authStatus,
    idpSessionHash,
    onSignedOut: followSignOut,
    onSwitched: followSwitch,
    onRestore: () => followSwitch(restorePath(search.from)),
    recheck: () => router.invalidate(),
  });

  const isAuthenticated = !!session?.user?.rowId;

  // A healthy authenticated render means any prior degraded-session recovery
  // succeeded, so drop the one-shot guard to re-arm automatic recovery for a
  // future degrade.
  useEffect(() => {
    if (isAuthenticated && !authDegraded) clearReauthAttempt();
  }, [isAuthenticated, authDegraded]);
  const isPublicPreview = search.mode === "public";

  const organizations = useMemo(
    () => session?.organizations ?? [],
    [session?.organizations],
  );

  // The app shell is a fixed-viewport layout with its own inner scroll areas, so
  // the global `html { overflow-y: scroll }` (kept for the scrolling marketing
  // pages) would add a second, redundant body scrollbar. Suppress it while the
  // app layout is mounted and restore it on unmount (e.g. navigating to landing).
  useEffect(() => {
    const { style } = document.documentElement;
    const previous = style.overflowY;
    style.overflowY = "hidden";
    return () => {
      style.overflowY = previous;
    };
  }, []);

  const handleSignIn = async () => {
    try {
      await signIn({ redirectUrl: BASE_URL, providerId: "omni" });
    } catch (error) {
      console.error("[handleSignIn] OAuth sign-in failed:", error);
    }
  };

  // A sign-in that ended shows a short wait while it is restored, or a "Sign in
  // again" prompt, never empty workspace pages
  if (isAuthenticated && recovery !== "idle") {
    return (
      <div className="bg-background flex h-dvh flex-col items-center justify-center gap-4 p-6 text-center">
        <Logo className="size-10" />
        <SessionRecoveryNotice
          recovery={recovery}
          onSignIn={signInAgain}
          className="flex flex-col items-center gap-3"
          titleClassName="text-base-900 dark:text-base-100 text-xl font-semibold"
          textClassName="text-base-600 dark:text-base-400 max-w-sm text-sm"
          buttonClassName={buttonVariants({
            className:
              "bg-primary-500 text-base-950 hover:bg-primary-400 dark:bg-primary-500 dark:hover:bg-primary-400",
          })}
        />
      </div>
    );
  }

  if (!isAuthenticated || isPublicPreview) {
    // Minimal header for unauthenticated or public preview access
    return (
      <div className="bg-background flex h-dvh flex-col">
        <header className="bg-background/95 sticky top-0 z-50 w-full border-b backdrop-blur-sm">
          <div className="flex h-14 items-center justify-between px-6">
            <Link
              to="/"
              variant="ghost"
              className="-ml-4 gap-2 hover:bg-transparent dark:hover:bg-transparent"
            >
              <Logo className="size-6" />
              <span className="text-lg font-bold tracking-tight">
                {app.name}
              </span>
            </Link>

            <div className="-mr-2 flex items-center gap-2">
              <ThemeToggle />
              <Button
                size="sm"
                onClick={handleSignIn}
                className="bg-primary-500 text-base-950 hover:bg-primary-400 dark:bg-primary-500 dark:hover:bg-primary-400"
              >
                Sign In
              </Button>
            </div>
          </div>
        </header>

        <main className="bg-background flex min-h-0 flex-1 flex-col overflow-hidden">
          <Outlet />
        </main>
      </div>
    );
  }

  return (
    <EventsProvider provider={eventsProvider}>
      <WorkspaceProvider workspaces={organizations}>
        <SidebarProvider>
          <div className="flex h-dvh w-full">
            <AppSidebar variant="inset" />

            <SidebarInset className="flex-1 overflow-hidden">
              <Outlet />
            </SidebarInset>
          </div>

          <CreateProjectDialog />
        </SidebarProvider>
      </WorkspaceProvider>
    </EventsProvider>
  );
}
