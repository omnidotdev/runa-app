import { Button } from "@omnidotdev/thornberry/button";
import { ConfirmDialog } from "@omnidotdev/thornberry/confirm-dialog";
import { useLoaderData } from "@tanstack/react-router";
import { PlugIcon } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import {
  useProjectProductGrantsQuery,
  useRevokeProductProjectGrantMutation,
} from "@/generated/graphql";
import { useCurrentUserRole } from "@/lib/hooks/useCurrentUserRole";
import { Role } from "@/lib/permissions";
import {
  connectedProductSummary,
  disconnectProductCopy,
} from "@/lib/util/connectedProduct";
import getQueryKeyPrefix from "@/lib/util/getQueryKeyPrefix";

/**
 * Omni products connected to this project (Halcyon files tasks for fixes that
 * need a person). A member connects a project from the product itself; here
 * the project's members see what is connected and an admin can disconnect
 * it. Disconnecting is admin-only, enforced server-side; the disabled button
 * and note are UX. Renders nothing while no product is connected
 */
const ProjectConnectedProducts = () => {
  const { projectId, organizationId } = useLoaderData({
    from: "/_app/@{$workspaceSlug}/$projectSlug/~/settings",
  });

  const role = useCurrentUserRole(organizationId);
  const isMember = role === Role.Member;

  // the target outlives the open state so the dialog keeps its copy while it
  // animates closed
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [revokeTarget, setRevokeTarget] = useState<{
    id: string;
    productName: string;
  } | null>(null);

  const { data } = useProjectProductGrantsQuery({ projectId });
  const grants = data?.projectProductGrants ?? [];

  const { mutate: revokeGrant, isPending: isRevoking } =
    useRevokeProductProjectGrantMutation({
      meta: {
        invalidates: [getQueryKeyPrefix(useProjectProductGrantsQuery)],
      },
      // never leak server-side detail; the log stays server-side
      onError: () => toast.error("Something went wrong. Please try again."),
      onSuccess: () => {
        const name = revokeTarget?.productName;
        setConfirmOpen(false);
        toast.success(name ? `${name} disconnected.` : "Disconnected.");
      },
    });

  if (grants.length === 0) return null;

  const copy = revokeTarget
    ? disconnectProductCopy(revokeTarget.productName)
    : null;

  return (
    <div className="flex flex-col">
      <div className="mb-1 flex h-10 items-center justify-between">
        <h2 className="text-base-700 dark:text-base-300 ml-2 text-sm font-medium lg:ml-0">
          Connected products
        </h2>
      </div>

      <p className="text-base-500 mb-3 ml-2 text-xs lg:ml-0">
        Omni products a workspace member connected to this project.
        {isMember && " Only admins can disconnect a product."}
      </p>

      <div className="flex flex-col divide-y border-y">
        {grants.map((grant) => {
          const name = grant.productName ?? grant.product ?? "Product";
          return (
            <div
              key={grant.id}
              className="flex w-full items-center justify-between gap-2 py-3"
            >
              <div className="flex min-w-0 items-center gap-3 pl-2 lg:pl-0">
                <PlugIcon className="text-base-500 size-4 shrink-0" />
                <div className="flex min-w-0 flex-col">
                  <span className="truncate text-sm">{name}</span>
                  <span className="text-base-500 text-xs">
                    {connectedProductSummary(grant.columnTitle ?? null)}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 pr-2">
                <Button
                  variant="outline"
                  disabled={isMember || !grant.id}
                  onClick={() => {
                    if (!grant.id) return;
                    setRevokeTarget({ id: grant.id, productName: name });
                    setConfirmOpen(true);
                  }}
                >
                  Disconnect
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title={copy?.title ?? ""}
        description={copy?.description}
        confirmLabel="Disconnect"
        isPending={isRevoking}
        pendingLabel="Disconnecting..."
        onConfirm={() => revokeTarget && revokeGrant({ id: revokeTarget.id })}
      />
    </div>
  );
};

export default ProjectConnectedProducts;
