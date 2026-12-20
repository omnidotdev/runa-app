import { describe, expect, it } from "bun:test";

import { contentCheckCodeOf } from "@omnidotdev/providers/content-check";

import { uploadError } from "@/lib/media/uploadError";

const response = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });

describe("uploadError", () => {
  it("carries the content check code of a refused image", async () => {
    const error = await uploadError(
      response(422, {
        code: "content_refused",
        error: "This image didn't pass Omni's content check.",
      }),
      "Upload failed",
    );

    expect(contentCheckCodeOf(error)).toBe("content_refused");
  });

  it("keeps the server message for other failures", async () => {
    const error = await uploadError(
      response(413, { error: "File too large" }),
      "Upload failed",
    );

    expect(error.message).toBe("File too large");
    expect(contentCheckCodeOf(error)).toBeNull();
  });

  it("falls back when the body is not JSON", async () => {
    const error = await uploadError(
      new Response("oops", { status: 500 }),
      "Upload failed",
    );

    expect(error.message).toBe("Upload failed (500)");
  });
});
