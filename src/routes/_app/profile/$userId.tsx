import { Button } from "@omnidotdev/thornberry/button";
import {
  TabsContent,
  TabsList,
  TabsRoot,
  TabsTrigger,
} from "@omnidotdev/thornberry/tabs";
import { createFileRoute } from "@tanstack/react-router";
import { LogOut } from "lucide-react";

import {
  CustomizationTab,
  ProfileHeader,
  WorkspacesTable,
} from "@/components/profile";
import signOut from "@/lib/auth/signOut";
import { BASE_URL } from "@/lib/config/env.config";
import createMetaTags from "@/lib/util/createMetaTags";
import { useWorkspace } from "@/providers/WorkspaceProvider";

export const Route = createFileRoute("/_app/profile/$userId")({
  head: (context) => ({
    meta: [
      ...createMetaTags({
        title: "Profile",
        description: "User profile page.",
        url: `${BASE_URL}/profile/${context.params.userId}`,
      }),
    ],
  }),
  component: ProfilePage,
});

function ProfilePage() {
  const { session } = Route.useRouteContext();
  const orgContext = useWorkspace();

  const isOmniMember =
    session?.organizations?.some((org) => org.slug === "omni") ?? false;

  // Get user's organizations from JWT claims
  const organizations = orgContext?.workspaces ?? [];

  return (
    <div className="no-scrollbar from-background via-background to-muted/20 min-h-dvh overflow-y-auto bg-linear-to-br p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-6 lg:gap-8 xl:grid-cols-12">
          <div className="xl:col-span-4">
            <ProfileHeader session={session} isOmniTeamMember={isOmniMember} />
          </div>

          <div className="xl:col-span-8">
            <div className="mb-4 flex justify-end xl:mb-0">
              <Button
                variant="outline"
                size="sm"
                className="hover:border-red-200 hover:bg-red-50 hover:text-red-700 dark:hover:border-red-800 dark:hover:bg-red-950 dark:hover:text-red-300"
                onClick={() => void signOut()}
                aria-label="Sign out"
              >
                <LogOut className="size-4" />
                Sign Out
              </Button>
            </div>

            <TabsRoot defaultValue="account">
              <TabsList>
                <TabsTrigger value="account">Account</TabsTrigger>
                <TabsTrigger value="customization">Customization</TabsTrigger>
              </TabsList>

              <TabsContent value="account">
                <div className="mt-4 space-y-8">
                  <div className="space-y-4">
                    <h2 className="text-lg font-bold">Workspaces</h2>
                    <WorkspacesTable organizations={organizations} />
                  </div>

                  {/* Invitations are now managed via Gatekeeper (IDP) */}
                  {/* Users accept/reject invitations through the IDP UI or email links */}
                </div>
              </TabsContent>

              <TabsContent value="customization">
                <CustomizationTab />
              </TabsContent>
            </TabsRoot>
          </div>
        </div>
      </div>
    </div>
  );
}
