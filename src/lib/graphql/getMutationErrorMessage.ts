import {
  CONTENT_REFUSED,
  contentCheckCodeOf,
  contentCheckMessage,
} from "@omnidotdev/providers/content-check";
import { ClientError } from "graphql-request";

import type { ContentCheckCode } from "@omnidotdev/providers/content-check";

/** A refusal code runa-api sent before the shared content check codes */
const LEGACY_REFUSED_CODE = "CONTENT_MODERATED";

/**
 * The content check outcome of a failed write, or null when it failed for
 * another reason. Reads the shared codes (and the older ones) wherever the
 * error carries them
 */
export const mutationContentCheckCode = (
  error: unknown,
): ContentCheckCode | null => {
  const code = contentCheckCodeOf(error);
  if (code) return code;

  const legacy =
    error instanceof ClientError &&
    error.response.errors?.some(
      (err) => err.extensions?.code === LEGACY_REFUSED_CODE,
    );

  return legacy ? CONTENT_REFUSED : null;
};

/**
 * Resolve a user-facing message for a failed mutation. Text that didn't pass
 * the content check, or couldn't be checked right now, gets the shared
 * content check message (a generic "try again" would misdescribe a refusal,
 * since retrying the same text always fails). Any other error falls back to
 * the caller's generic message so server detail never leaks
 */
export const getMutationErrorMessage = (
  error: unknown,
  fallback: string,
): string => {
  const code = mutationContentCheckCode(error);

  return code ? contentCheckMessage(code, { kind: "text" }) : fallback;
};
