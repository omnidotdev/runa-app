import { buildIdpLogoutUrl } from "@omnidotdev/providers/auth";
import { redirect } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { getRequest, setCookie } from "@tanstack/react-start/server";

import { isAccountMissing } from "@/lib/auth/accountMissing";
import auth from "@/lib/auth/auth";
import { authCache } from "@/lib/auth/authCache";
import { toClientSession } from "@/lib/auth/clientSession";
import { getAuth } from "@/lib/auth/getAuth";
import { isSessionDegraded } from "@/lib/auth/sessionState";
import {
  AUTH_BASE_URL,
  AUTH_CLIENT_ID,
  BASE_URL,
} from "@/lib/config/env.config";

import type { IdpLogoutConfig } from "@omnidotdev/providers/auth";

/**
 * Resolve the current session and its organizations.
 *
 * `forceRefreshOrgs` bypasses getAuth's in-memory org display cache and
 * re-hydrates the list live from userinfo, so a workspace created out-of-band
 * (in the account portal) is reflected immediately instead of after the cache
 * TTL. The fresh result is written back, so subsequent normal reads benefit too.
 */
const loadSession = async (forceRefreshOrgs = false) => {
  const request = getRequest();

  const session = await getAuth(request, { forceRefreshOrgs });

  // A degraded session is authenticated (getAuth returned it) but carries no
  // access token: the refresh-token grant failed, so getAuth served the session
  // without a fresh token and userinfo org hydration was skipped, leaving
  // organizations empty. This is distinct from a genuinely workspace-less user
  // (who has a valid access token), and the workspaces page uses it to prompt a
  // re-login instead of the silent "Create a workspace" empty state
  return {
    session: toClientSession(session),
    organizations: session?.organizations ?? [],
    authDegraded: isSessionDegraded(session),
    // The API answered that this sign-in has no account here. A session with no
    // `rowId` alone may only mean the API could not be reached
    accountMissing: isAccountMissing(request),
    // How the identity provider judged the sign-in, and the fingerprint of the
    // identity provider session it belongs to, so the browser can restore an
    // ended sign-in once across tabs (see `useIdentitySync`)
    authStatus: session?.authStatus,
    idpSessionHash: session?.idpSessionHash,
    // Identity provider base URL, so the browser can check its Omni session
    // (the client bundle carries no build-time auth config)
    authBaseUrl: AUTH_BASE_URL as string | undefined,
  };
};

/**
 * Fetch the current user session.
 * Returns session with user info if authenticated, null otherwise.
 */
export const fetchSession = createServerFn().handler(() => loadSession());

/**
 * Fetch the session with a live organization re-hydration (bypasses the org
 * display cache). Used by the workspaces list so a workspace just created in
 * the account portal appears without waiting out the cache TTL.
 */
export const fetchFreshSession = createServerFn().handler(() =>
  loadSession(true),
);

const clearRowIdCacheCookie = () => {
  setCookie(authCache.cookieName, "", { maxAge: 0, path: "/" });
};

/** @knipignore */
export const clearRowIdCache = createServerFn({ method: "POST" }).handler(
  async () => {
    clearRowIdCacheCookie();
  },
);

export const signOutAndRedirect = createServerFn({ method: "POST" }).handler(
  async () => {
    const request = getRequest();

    await auth.api.signOut({ headers: request.headers });
    clearRowIdCacheCookie();

    throw redirect({ to: "/" });
  },
);

/**
 * Build the IDP end_session URL for federated logout.
 * @param idTokenHint - The user's id token, required by the end-session endpoint
 * @param accounts - Which accounts on the browser to sign out of
 */
export function getIdpLogoutUrl(
  idTokenHint?: string,
  accounts?: IdpLogoutConfig["accounts"],
): string | null {
  // Returns null (falling back to a local-only sign-out) unless every part is
  // present, including the id token: Gatekeeper's end-session endpoint requires
  // id_token_hint, so redirecting without it 400s and breaks sign-out. The id
  // token may be absent after a token refresh, which does not re-issue one.
  return buildIdpLogoutUrl({
    authBaseUrl: AUTH_BASE_URL,
    clientId: AUTH_CLIENT_ID,
    redirectUri: BASE_URL,
    idTokenHint,
    accounts,
  });
}

/**
 * Sign out from the local session (server-side).
 * Returns the IDP logout URL for federated logout redirect. `accounts` picks
 * which accounts it signs out of (see `getIdpLogoutUrl`)
 */
export const signOutLocal = createServerFn({ method: "POST" })
  .validator(
    (data?: { accounts?: unknown }): Pick<IdpLogoutConfig, "accounts"> => ({
      accounts:
        data?.accounts === "current" || data?.accounts === "all"
          ? data.accounts
          : undefined,
    }),
  )
  .handler(async ({ data }) => {
    const request = getRequest();
    const headers = request.headers;

    // Grab the ID token before we destroy the local session
    let idToken: string | undefined;
    try {
      // better-auth 1.7 selects the OAuth account from its signed cookie rather
      // than by provider id (generic OAuth rebuilt on the social-provider path)
      const tokenResult = await auth.api.getAccessToken({
        body: { useAccountCookie: true },
        headers,
      });
      idToken = tokenResult?.idToken;
    } catch {
      // Token may already be expired — proceed with logout anyway
    }

    await auth.api.signOut({ headers });
    clearRowIdCacheCookie();

    return { idpLogoutUrl: getIdpLogoutUrl(idToken, data.accounts) };
  });
