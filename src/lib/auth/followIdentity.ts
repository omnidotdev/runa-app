import signIn from "@/lib/auth/signIn";
import { signOutLocal } from "@/server/functions/auth";

/**
 * Responses to the browser's identity provider session changing under this
 * app (see `useIdentitySync`). Both end only this app's session, never the
 * identity provider's
 */

/** Signed out of Omni in another app: sign out here too */
export const followSignOut = async () => {
  await signOutLocal();
  window.location.href = "/";
};

/**
 * Another Omni account is now active, or the sign-in here ended: sign in again
 * (as the active account) and come back to the same page
 * @param redirectUrl - Where to come back to instead of the current page
 */
export const followSwitch = async (redirectUrl?: string) => {
  await signOutLocal();
  await signIn({
    redirectUrl:
      redirectUrl ?? `${window.location.pathname}${window.location.search}`,
    providerId: "omni",
  });
};
