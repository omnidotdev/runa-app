import { describe, expect, test } from "bun:test";

import { omniOAuthConfig } from "@/lib/auth/auth";

describe("Omni sign-in provider", () => {
  test("does not force the password screen when an Omni session is live", () => {
    const config = omniOAuthConfig({
      clientId: "client_1",
      clientSecret: "secret_1",
      authBaseUrl: "https://identity.example.test",
      authInternalUrl: "https://identity.example.test",
    });

    expect(config.providerId).toBe("omni");
    expect(config.prompt).toBeUndefined();
    expect(config.authorizationUrlParams).toBeUndefined();
  });
});
