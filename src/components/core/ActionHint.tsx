import Tooltip from "./Tooltip";

import type { ComponentProps, ReactNode } from "react";

interface Props extends Omit<ComponentProps<typeof Tooltip>, "trigger"> {
  /** Whether the viewer may take the hinted action; otherwise the hint is left off */
  enabled: boolean;
  children: ReactNode;
}

/**
 * Tooltip naming the action (and its shortcut) a card element opens, shown only
 * to a viewer who may take that action, so nobody is pointed at a control the
 * API would refuse.
 */
const ActionHint = ({ enabled, children, ...rest }: Props) =>
  enabled ? <Tooltip trigger={children} {...rest} /> : children;

export default ActionHint;
