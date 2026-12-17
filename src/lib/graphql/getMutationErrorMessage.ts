import { ClientError } from "graphql-request";

/**
 * Message shown when a mutation is rejected by content moderation with the
 * `CONTENT_MODERATED` code, which runa-api sends today. Kept client-side so the
 * copy is consistent across every create/update surface
 */
const CONTENT_MODERATED_MESSAGE =
  "Your text was flagged as inappropriate language. Please edit it and try again.";

/**
 * Resolve a user-facing message for a failed mutation, special-casing content
 * moderation rejections (which a generic "try again" would misdescribe, since
 * retrying the same text always fails). The fleet-standard `CONTENT_REFUSED`
 * code carries a safe server message, shown as is; `CONTENT_MODERATED` gets the
 * client copy above. Any other error falls back to the caller's generic message
 * so we never leak server detail
 */
export const getMutationErrorMessage = (
  error: unknown,
  fallback: string,
): string => {
  if (!(error instanceof ClientError)) return fallback;

  for (const err of error.response.errors ?? []) {
    const code = err.extensions?.code;

    if (code === "CONTENT_REFUSED" && err.message) return err.message;
    if (code === "CONTENT_REFUSED" || code === "CONTENT_MODERATED")
      return CONTENT_MODERATED_MESSAGE;
  }

  return fallback;
};
