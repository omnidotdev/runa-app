import { createGetAuth } from "@omnidotdev/providers/auth";
import { getRequest, setCookie } from "@tanstack/react-start/server";

import { getSdk as getGeneratedSdk } from "@/generated/graphql.sdk";
import { markAccountMissing } from "@/lib/auth/accountMissing";
import auth from "@/lib/auth/auth";
import { authCache, oidc } from "@/lib/auth/authCache";
import { getGraphQLClient } from "@/lib/graphql/graphqlClientFactory";

import type { ResolveRowIdFn } from "@omnidotdev/providers/auth";

/**
 * Resolve the runa-api `user.rowId` UUID for the authenticated caller. Better
 * Auth's `user.id` is a 32-char base64 string and fails the runa-api `UUID`
 * scalar; the canonical row UUID lives in runa-api and is exposed via the
 * `observer` query.
 *
 * A null observer is the API's answer that it has no account for this token. A
 * failed request throws instead, and `createGetAuth` leaves `rowId` unset for
 * both, so the first is recorded for `loadSession` to tell them apart
 */
const resolveRowId: ResolveRowIdFn = async ({ accessToken }) => {
  const sdk = getGeneratedSdk(getGraphQLClient(), async (action) =>
    action({ Authorization: `Bearer ${accessToken}` }),
  );

  const { observer } = await sdk.Observer();

  if (!observer) markAccountMissing(getRequest());

  return observer?.rowId ?? null;
};

const getAuth = createGetAuth({
  authApi: auth.api,
  oidc,
  authCache,
  setCookie,
  resolveRowId,
});

export { getAuth };
