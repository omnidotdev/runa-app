/**
 * Requests whose sign-in the API answered it has no account for. Keyed by the
 * request, so the answer never outlives or leaves it
 */
const missing = new WeakSet<Request>();

/** Record that the API has no account for this request's sign-in */
export const markAccountMissing = (request: Request): void => {
  missing.add(request);
};

/**
 * Whether the API answered that this request's sign-in has no account. False
 * when it has one, and when it could not be asked
 */
export const isAccountMissing = (request: Request): boolean =>
  missing.has(request);
