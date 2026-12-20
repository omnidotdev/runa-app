import { describe, expect, it } from "bun:test";

import { ClientError } from "graphql-request";

import {
  contentCheckToast,
  mutationErrorToast,
} from "@/lib/contentCheck/contentCheckToast";

const clientError = (code: string) =>
  new ClientError(
    {
      status: 200,
      errors: [{ message: "refused", extensions: { code } }],
      // biome-ignore lint/suspicious/noExplicitAny: minimal response for the test
    } as any,
    // biome-ignore lint/suspicious/noExplicitAny: request context is unused
    {} as any,
  );

describe("contentCheckToast", () => {
  it("keeps a refusal on screen until it is dismissed", () => {
    const toast = contentCheckToast("content_refused", "image");

    expect(toast.message).toBe("This image didn't pass Omni's content check.");
    expect(toast.duration).toBe(Number.POSITIVE_INFINITY);
    expect(toast.closeButton).toBe(true);
  });

  it("titles an unavailable check apart from a refusal", () => {
    expect(contentCheckToast("screening_unavailable", "text").message).toBe(
      "This text couldn't be checked right now.",
    );
  });
});

describe("mutationErrorToast", () => {
  it("gives a refused write the persistent content check toast", () => {
    const toast = mutationErrorToast(clientError("CONTENT_REFUSED"), "Failed");

    expect(toast.message).toBe("This text didn't pass Omni's content check.");
    expect(toast.duration).toBe(Number.POSITIVE_INFINITY);
  });

  it("gives any other failure the caller's message", () => {
    expect(mutationErrorToast(new Error("boom"), "Failed")).toEqual({
      message: "Failed",
    });
  });
});
