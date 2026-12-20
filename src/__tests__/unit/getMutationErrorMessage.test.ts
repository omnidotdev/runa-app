import { describe, expect, it } from "bun:test";

import { ClientError } from "graphql-request";

import { getMutationErrorMessage } from "@/lib/graphql/getMutationErrorMessage";

const FALLBACK = "Failed to create task. Please try again.";

/** Build a ClientError whose response carries the given error extension codes. */
const clientError = (codes: (string | undefined)[], message = "rejected") =>
  new ClientError(
    {
      status: 200,
      errors: codes.map((code) => ({
        message,
        extensions: code ? { code } : {},
      })),
      // biome-ignore lint/suspicious/noExplicitAny: minimal response for the test
    } as any,
    // biome-ignore lint/suspicious/noExplicitAny: request context is unused
    {} as any,
  );

const REFUSED =
  "This text didn't pass Omni's content check. Try different wording. If you think this is a mistake, contact support@omni.dev.";

describe("getMutationErrorMessage", () => {
  it("returns the shared content check message for a CONTENT_REFUSED error", () => {
    expect(
      getMutationErrorMessage(
        clientError(["CONTENT_REFUSED"], "older server copy"),
        FALLBACK,
      ),
    ).toBe(REFUSED);
  });

  it("detects a refusal among multiple errors", () => {
    expect(
      getMutationErrorMessage(
        clientError(["SOMETHING_ELSE", "CONTENT_REFUSED"]),
        FALLBACK,
      ),
    ).toBe(REFUSED);
  });

  it("reads the older CONTENT_MODERATED code as a refusal, naming no reason", () => {
    const message = getMutationErrorMessage(
      clientError(["CONTENT_MODERATED"]),
      FALLBACK,
    );

    expect(message).toBe(REFUSED);
    expect(message).not.toContain("inappropriate");
  });

  it("tells an unavailable check apart from a refusal", () => {
    expect(
      getMutationErrorMessage(clientError(["SCREENING_UNAVAILABLE"]), FALLBACK),
    ).toBe("This text couldn't be checked right now. Try again in a moment.");
  });

  it("returns the fallback for a different error code", () => {
    expect(
      getMutationErrorMessage(clientError(["UNAUTHENTICATED"]), FALLBACK),
    ).toBe(FALLBACK);
  });

  it("returns the fallback when there are no error extensions", () => {
    expect(getMutationErrorMessage(clientError([undefined]), FALLBACK)).toBe(
      FALLBACK,
    );
  });

  it("returns the fallback for a non-ClientError", () => {
    expect(getMutationErrorMessage(new Error("network down"), FALLBACK)).toBe(
      FALLBACK,
    );
    expect(getMutationErrorMessage(undefined, FALLBACK)).toBe(FALLBACK);
  });
});
