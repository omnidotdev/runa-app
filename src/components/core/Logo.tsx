import app from "@/lib/config/app.config";
import { cn } from "@/lib/utils";

import type { ComponentProps } from "react";

/**
 * Runa logomark (crescent, sparkle, and orbit).
 *
 * Renders the product's synced catalog logo at `/brand/mark.svg`
 * (`bun brand:sync`), so every surface shows the same, current mark. Size it
 * with size utilities (e.g. `size-6`).
 */
const Logo = ({ className, ...props }: ComponentProps<"img">) => (
  <img
    src="/brand/mark.svg"
    alt={app.name}
    className={cn("size-5 shrink-0", className)}
    {...props}
  />
);

export default Logo;
