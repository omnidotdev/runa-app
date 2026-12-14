import { MutationCache, QueryClient, matchQuery } from "@tanstack/react-query";
import { createRouter as createTanStackRouter } from "@tanstack/react-router";
import { setupRouterSsrQueryIntegration } from "@tanstack/react-router-ssr-query";
import { toast } from "sonner";

import { DefaultCatchBoundary, NotFound } from "@/components/layout";
import { getMutationErrorToast } from "@/lib/graphql/getMutationErrorMessage";
import { routeTree } from "./routeTree.gen";

import type { QueryKey } from "@tanstack/react-query";

declare module "@tanstack/react-query" {
  interface Register {
    mutationMeta: {
      invalidates?: Array<QueryKey>;
      /**
       * Generic message toasted when the mutation fails, a refusal by the API
       * included. Leave unset when the mutation reports its own errors
       */
      errorMessage?: string;
    };
  }
}

export function getRouter() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        // NB: with SSR, it is recommended to set a default staleTime above 0 to avoid refetching immediately on the client. See: https://tanstack.com/query/latest/docs/framework/react/guides/advanced-ssr#initial-setup
        staleTime: 60 * 1000,
        gcTime: 5 * 60 * 1000,
        refetchOnWindowFocus: false,
        refetchOnReconnect: false,
      },
    },
    mutationCache: new MutationCache({
      onError: (error, _variables, _context, mutation) => {
        const message = getMutationErrorToast(error, mutation.meta);

        // keyed by the message, so a batch of failed writes shows one toast
        if (message) toast.error(message, { id: message });
      },
      onSettled: (_data, _error, _variables, _context, mutation) => {
        const invalidates = mutation.meta?.invalidates;

        queryClient.invalidateQueries({
          predicate: (query) => {
            // if `all` is included in the pattern, invalidate entire cache
            if (invalidates?.some((queryKey) => queryKey.includes("all")))
              return true;

            // Keep a task's Activity feed in lockstep with the task itself: any
            // mutation that invalidates the task detail (assign, comment, due
            // date, content edit) also refreshes its activity, so the new row
            // shows at once instead of waiting for the feed's stale refetch
            if (
              query.queryKey[0] === "TaskActivity" &&
              invalidates?.some((queryKey) => queryKey[0] === "Task")
            )
              return true;

            // invalidate all matching tags at once
            // or nothing if no meta is provided
            return (
              invalidates?.some((queryKey) =>
                matchQuery({ queryKey }, query),
              ) ?? false
            );
          },
        });
      },
    }),
  });

  const router = createTanStackRouter({
    routeTree,
    context: {
      queryClient,
      session: null,
      authDegraded: false,
    },
    defaultPreload: "intent",
    // delegate caching to React Query instead of router's built-in cache
    defaultPreloadStaleTime: 0,
    // Scroll restoration on navigation
    scrollRestoration: true,
    defaultErrorComponent: DefaultCatchBoundary,
    defaultNotFoundComponent: () => <NotFound />,
  });

  setupRouterSsrQueryIntegration({
    router,
    queryClient,
  });

  return router;
}
