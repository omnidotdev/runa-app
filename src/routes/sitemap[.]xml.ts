import { createSitemapHandler } from "@omnidotdev/providers/seo";
import { createFileRoute } from "@tanstack/react-router";

import { BASE_URL } from "@/lib/config/env.config";

/**
 * `/sitemap.xml`: the public pages at their canonical URLs, named in
 * `robots.txt`. Add each new public page here
 */
const sitemap = createSitemapHandler({
  origin: BASE_URL,
  paths: ["/", "/pricing", "/demo"],
});

export const Route = createFileRoute("/sitemap.xml")({
  server: { handlers: { GET: ({ request }) => sitemap(request) } },
});
