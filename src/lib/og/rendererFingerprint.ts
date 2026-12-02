/**
 * Fingerprint of the share-card renderer: its layout code plus the product
 * logo and the font it embeds, inlined at build time. A design or font change
 * therefore changes every card's version, and so its URL, with nothing to bump
 * by hand
 */

import { createHash } from "node:crypto";

import logoPng from "../../../public/logo.png?inline";
import { OG_FONT_DATA_URI } from "./ogFont";
import renderOgImageSource from "./renderOgImage.ts?raw";

export const OG_RENDERER_FINGERPRINT = createHash("sha256")
  .update(renderOgImageSource)
  .update(logoPng)
  .update(OG_FONT_DATA_URI)
  .digest("hex")
  .slice(0, 12);
