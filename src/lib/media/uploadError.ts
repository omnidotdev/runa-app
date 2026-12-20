import { toContentCheckCode } from "@omnidotdev/providers/content-check";

/** A failed media request, carrying the API's content check code when it sent one */
export interface UploadError extends Error {
  code?: string;
}

/**
 * Build the error for a failed media response: the API's message, and its
 * `code` when the image didn't pass the content check (or couldn't be
 * checked), so callers can show the shared content check message
 * @param response - The failed media response.
 * @param fallback - Message prefix when the body carries none.
 */
export const uploadError = async (
  response: Response,
  fallback: string,
): Promise<UploadError> => {
  const body = (await response.json().catch(() => null)) as {
    code?: unknown;
    error?: string;
  } | null;

  const error: UploadError = new Error(
    body?.error ?? `${fallback} (${response.status})`,
  );
  const code = toContentCheckCode(body?.code);
  if (code) error.code = code;

  return error;
};
