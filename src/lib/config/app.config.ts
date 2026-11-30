/**
 * Application configuration.
 */
const app = {
  // Product id in the omni-api catalog SSOT (`catalog/products.ts` `id`).
  // `bun brand:sync` pulls this product's logo kit into `public/brand`
  productId: "runa",
  name: "Runa",
  // Catalog symbol (mirrors omni-api catalog SSOT)
  icon: "🌙",
  description: "🌙 Lunar plans, stellar execution",
  organization: {
    name: "Omni",
    url: "https://omni.dev",
    website: "https://omni.dev",
    discord: "https://discord.gg/omnidotdev",
    x: "https://x.com/omnidotdev",
    linkedin: "https://www.linkedin.com/company/omnidotdev",
    threads: "https://www.threads.com/@omnidotdev",
  },
  links: {
    docs: "https://docs.omni.dev/products/runa",
    github: "https://github.com/omnidotdev/runa-stack",
    feedback: "https://backfeed.omni.dev/workspaces/omni/projects/runa",
  },
  // Legal links mirror the omni-api catalog SSOT
  legal: {
    privacy: "https://omni.dev/legal/privacy",
    terms: "https://omni.dev/legal/terms",
    cookies: "https://omni.dev/legal/cookies",
  },
};

export default app;
