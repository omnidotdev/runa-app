import { ManageTeamLink, workspacesUrl } from "@omnidotdev/providers/react";
import { Badge } from "@omnidotdev/thornberry/badge";
import { buttonVariants } from "@omnidotdev/thornberry/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@omnidotdev/thornberry/table";
import {
  WorkspaceAvatar,
  WorkspaceLabel,
  toWorkspaceOption,
} from "@omnidotdev/thornberry/workspace-switcher";

import { Link } from "@/components/core";
import useHubLoginHint from "@/lib/auth/useHubLoginHint";
import { ACCOUNT_URL } from "@/lib/config/env.config";
import { Role } from "@/lib/permissions";
import capitalizeFirstLetter from "@/lib/util/capitalizeFirstLetter";
import { cn } from "@/lib/utils";

import type { OrganizationClaim } from "@omnidotdev/providers/auth";

interface Props {
  organizations: OrganizationClaim[];
}

const WorkspacesTable = ({ organizations }: Props) => {
  const loginHint = useHubLoginHint();

  // Helper to get user's role for an organization from JWT claims
  const getUserRole = (org: OrganizationClaim): Role => {
    if (org.roles.includes("owner")) return Role.Owner;
    if (org.roles.includes("admin")) return Role.Admin;
    return Role.Member;
  };

  if (!organizations?.length) {
    return (
      <div className="flex flex-col gap-2">
        <p>
          No current workspaces.{" "}
          <a
            href={workspacesUrl(ACCOUNT_URL, { loginHint }) || undefined}
            className="text-md text-primary-600 p-0 underline"
          >
            Create a workspace
          </a>{" "}
          to get started.
        </p>
      </div>
    );
  }

  return (
    <Table containerProps="rounded-md border">
      <TableHeader>
        <TableRow className="bg-muted hover:bg-muted">
          <TableHead className="pl-3 font-semibold">Workspace</TableHead>
          <TableHead className="font-semibold">Role</TableHead>
          <TableHead className="pr-3 text-right font-semibold">
            Actions
          </TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        {organizations.map((org) => {
          const userRole = getUserRole(org);

          return (
            <TableRow key={org.id} className="hover:bg-background">
              <TableCell className="py-4 pl-3">
                <div className="flex items-center gap-3">
                  <WorkspaceAvatar workspace={org} size="md" />
                  <WorkspaceLabel
                    workspace={toWorkspaceOption(org)}
                    className="font-medium"
                  />
                </div>
              </TableCell>
              <TableCell className="py-4 pl-1">
                <Badge>{capitalizeFirstLetter(userRole)}</Badge>
              </TableCell>
              <TableCell className="py-4 pr-3 text-right">
                <div className="flex justify-end gap-2">
                  <Link
                    to="/@{$workspaceSlug}/~/settings"
                    params={{ workspaceSlug: org.slug! }}
                    variant="outline"
                    size="sm"
                    className="hover:border-green-200 hover:bg-green-50 hover:text-green-700 dark:hover:border-green-800 dark:hover:bg-green-950 dark:hover:text-green-300"
                  >
                    Settings
                  </Link>
                  {ACCOUNT_URL && org.slug && (
                    <ManageTeamLink
                      accountBaseUrl={ACCOUNT_URL}
                      orgSlug={org.slug}
                      className={cn(
                        buttonVariants({ variant: "outline", size: "sm" }),
                        "hover:border-red-200 hover:bg-red-50 hover:text-red-700 dark:hover:border-red-800 dark:hover:bg-red-950 dark:hover:text-red-300",
                      )}
                    >
                      {userRole === Role.Owner ? "Manage" : "Leave"}
                    </ManageTeamLink>
                  )}
                </div>
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
};

export default WorkspacesTable;
