import { contentCheckCopy } from "@omnidotdev/providers/content-check";
import { toast } from "sonner";

import ContentCheckMessage from "@/components/core/ContentCheckMessage";
import { mutationContentCheckCode } from "@/lib/graphql/getMutationErrorMessage";

import type {
  ContentCheckCode,
  ContentKind,
} from "@omnidotdev/providers/content-check";
import type { ReactNode } from "react";

/** A toast's content, in the shape `toast.promise` accepts for an error */
interface ErrorToast {
  message: string;
  description?: ReactNode;
  duration?: number;
  closeButton?: boolean;
}

/**
 * The toast for a content check outcome: the summary as the title, the next
 * step and the support link below it, kept until it is dismissed so the link
 * can be read and used
 */
export const contentCheckToast = (
  code: ContentCheckCode,
  kind: ContentKind = "text",
): ErrorToast => ({
  message: contentCheckCopy(code, { kind }).summary,
  description: (
    <ContentCheckMessage code={code} kind={kind} withSummary={false} />
  ),
  duration: Number.POSITIVE_INFINITY,
  closeButton: true,
});

/** Show the toast for a content check outcome */
export const showContentCheckToast = (
  code: ContentCheckCode,
  kind: ContentKind = "text",
) => {
  const { message, ...options } = contentCheckToast(code, kind);

  toast.error(message, options);
};

/**
 * The error toast for a failed write: the content check toast when the text
 * didn't pass (or couldn't be checked), otherwise the caller's message. Use
 * it as a `toast.promise` error handler's result
 */
export const mutationErrorToast = (
  error: unknown,
  fallback: string,
): ErrorToast => {
  const code = mutationContentCheckCode(error);

  return code ? contentCheckToast(code, "text") : { message: fallback };
};

/** Show the error toast for a failed write */
export const toastMutationError = (error: unknown, fallback: string) => {
  const { message, ...options } = mutationErrorToast(error, fallback);

  toast.error(message, options);
};
