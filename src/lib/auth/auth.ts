import {
  createOmniOAuthConfig,
  redactSessionToken,
} from "@omnidotdev/providers/auth";
import { getCookie } from "@tanstack/react-start/server";
import { betterAuth } from "better-auth";
import { customSession, genericOAuth } from "better-auth/plugins";
import { tanstackStartCookies } from "better-auth/tanstack-start";

import { authCache } from "@/lib/auth/authCache";
import { betterAuthIpAddress } from "@/lib/auth/clientIp";
import {
  AUTH_BASE_URL,
  AUTH_CLIENT_ID,
  AUTH_CLIENT_SECRET,
  AUTH_INTERNAL_URL,
  BASE_URL,
} from "@/lib/config/env.config";

const { AUTH_SECRET } = process.env;

type OAuthConfig = Parameters<typeof genericOAuth>[0]["config"][number];

/**
 * Omni (Gatekeeper) sign-in provider. It forces no `prompt`, so a live Omni
 * session signs the user straight in. Switching accounts uses
 * `prompt=select_account`, and sign-out ends the Omni session too, so another
 * account can sign in afterwards
 */
export const omniOAuthConfig = (
  credentials: Parameters<typeof createOmniOAuthConfig>[0],
): OAuthConfig => ({
  ...createOmniOAuthConfig(credentials),
  // Replace the helper's function-valued params, which better-auth 1.7 no
  // longer accepts
  authorizationUrlParams: undefined,
  // better-auth 1.7 tightened the mapped-user return type; the IDP's custom
  // `email_verified`/`picture` claims arrive untyped, so coerce them
  mapProfileToUser: (profile) => ({
    name: profile.name,
    email: profile.email,
    emailVerified:
      typeof profile.email_verified === "boolean"
        ? profile.email_verified
        : undefined,
    image: typeof profile.picture === "string" ? profile.picture : undefined,
  }),
});

// Build genericOAuth config array based on available credentials
const oauthConfigs: OAuthConfig[] = [];

// Omni/Gatekeeper OAuth
if (AUTH_CLIENT_ID && AUTH_CLIENT_SECRET && AUTH_BASE_URL) {
  oauthConfigs.push(
    omniOAuthConfig({
      clientId: AUTH_CLIENT_ID,
      clientSecret: AUTH_CLIENT_SECRET,
      authBaseUrl: AUTH_BASE_URL,
      authInternalUrl: AUTH_INTERNAL_URL ?? AUTH_BASE_URL,
    }),
  );
}

// Build plugins array
const plugins = [];

if (oauthConfigs.length > 0) {
  plugins.push(genericOAuth({ config: oauthConfigs }));
}

plugins.push(
  customSession(async ({ user, session }) => {
    // Try to get cached auth data (rowId, identityProviderId)
    let rowId: string | null = null;
    let identityProviderId: string | null = null;

    const cachedValue = getCookie(authCache.cookieName);
    if (cachedValue) {
      const cached = await authCache.decrypt(cachedValue);
      if (cached) {
        rowId = cached.rowId ?? null;
        identityProviderId = cached.identityProviderId;
      }
    }

    // If cache miss, getAuth() will sync with the API and populate the cache

    return {
      user: {
        ...user,
        rowId,
        identityProviderId,
      },
      session,
    };
  }),
  // Keep the session token out of get-session, which page scripts can read
  redactSessionToken(),
  // NB: must be the last plugin in the array
  tanstackStartCookies(),
);

/**
 * Auth server client.
 */
const auth = betterAuth({
  baseURL: BASE_URL,
  basePath: "/api/auth",
  secret: AUTH_SECRET,
  // Trust the app's own origin for auth requests
  trustedOrigins: BASE_URL ? [BASE_URL] : [],
  session: {
    // Extend session expiration to 30 days
    expiresIn: 60 * 60 * 24 * 30,
    // Refresh session if older than 1 day
    updateAge: 60 * 60 * 24,
    // Enable cookie caching for stateless session validation
    cookieCache: {
      enabled: true,
      // Match session expiration so OAuth tokens (stored in account_data cookie
      // with the same maxAge) don't expire before the session itself
      maxAge: 60 * 60 * 24 * 30,
      // Use encrypted JWE for security
      strategy: "jwe",
      // Auto-refresh cookie before expiry
      refreshCache: true,
    },
  },
  account: {
    // Store OAuth tokens in a signed cookie for stateless mode
    storeAccountCookie: true,
  },
  emailAndPassword: {
    enabled: false,
  },
  advanced: {
    // Resolve the client IP for Better Auth's per-IP rate limits and session
    // IPs. Provider headers such as `cf-connecting-ip` are believed only when
    // TRUSTED_PROXY_HEADERS names them (by default only on Kubernetes, where
    // the Fractal edge overwrites them), so a self-hosted install never keys a
    // limit on an IP the client chose (see lib/auth/clientIp)
    ipAddress: betterAuthIpAddress(),
    // Use custom cookie prefix to avoid collision with IDP cookies
    cookiePrefix: "runa",
  },
  plugins,
});

export default auth;
