import { describe, expect, it } from "bun:test";

import { ClientError } from "graphql-request";

import {
  getMutationErrorMessage,
  getMutationErrorToast,
} from "@/lib/graphql/getMutationErrorMessage";

const FALLBACK = "Failed to create task. Please try again.";

/** Build a ClientError whose response carries the given error extension codes. */
const clientError = (codes: (string | undefined)[]) =>
  new ClientError(
    {
      status: 200,
      errors: codes.map((code) => ({
        message: "rejected",
        extensions: code ? { code } : {},
      })),
      // biome-ignore lint/suspicious/noExplicitAny: minimal response for the test
    } as any,
    // biome-ignore lint/suspicious/noExplicitAny: request context is unused
    {} as any,
  );

describe("getMutationErrorMessage", () => {
  it("returns the moderation message for a CONTENT_MODERATED error", () => {
    const message = getMutationErrorMessage(
      clientError(["CONTENT_MODERATED"]),
      FALLBACK,
    );
    expect(message).toBe(
      "Your text was flagged as inappropriate language. Please edit it and try again.",
    );
  });

  it("detects CONTENT_MODERATED among multiple errors", () => {
    const message = getMutationErrorMessage(
      clientError(["SOMETHING_ELSE", "CONTENT_MODERATED"]),
      FALLBACK,
    );
    expect(message).toContain("inappropriate language");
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

describe("getMutationErrorToast", () => {
  const meta = {
    errorMessage: "Couldn't update the comment. Please try again.",
  };

  /** The API refuses a write it does not authorize with a bare message, no code */
  const refusal = () =>
    new ClientError(
      {
        status: 200,
        errors: [{ message: "Unauthorized" }],
        // biome-ignore lint/suspicious/noExplicitAny: minimal response for the test
      } as any,
      // biome-ignore lint/suspicious/noExplicitAny: request context is unused
      {} as any,
    );

  it("shows the generic message for a refusal, never the server's wording", () => {
    const toast = getMutationErrorToast(refusal(), meta);

    expect(toast).toBe(meta.errorMessage);
    expect(toast).not.toContain("Unauthorized");
  });

  it("shows the generic message for a network failure", () => {
    expect(getMutationErrorToast(new Error("network down"), meta)).toBe(
      meta.errorMessage,
    );
  });

  it("keeps the moderation message, which tells the user what to change", () => {
    expect(
      getMutationErrorToast(clientError(["CONTENT_MODERATED"]), meta),
    ).toContain("inappropriate language");
  });

  it("stays silent for a mutation that reports its own errors", () => {
    expect(getMutationErrorToast(refusal(), undefined)).toBeNull();
    expect(getMutationErrorToast(refusal(), {})).toBeNull();
  });
});
