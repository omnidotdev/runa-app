import { createFileRoute } from "@tanstack/react-router";

import cardResponse from "@/lib/og/cardResponse";
import { loadTaskCardInput } from "@/lib/og/cardSource";

export const Route = createFileRoute(
  "/api/og/task/$workspaceSlug/$projectSlug/$number",
)({
  server: {
    handlers: {
      GET: async ({ params, request }) =>
        cardResponse(
          await loadTaskCardInput(
            params.workspaceSlug,
            params.projectSlug,
            params.number,
          ),
          request,
        ),
    },
  },
});
