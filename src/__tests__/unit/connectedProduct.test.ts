import { describe, expect, it } from "bun:test";

import {
  connectedProductSummary,
  disconnectProductCopy,
} from "@/lib/util/connectedProduct";

describe("connectedProductSummary", () => {
  it("names the column tasks land in", () => {
    expect(connectedProductSummary("Inbox")).toBe(
      "Files tasks in Inbox for fixes that need a person, and comments on the tasks it filed.",
    );
  });

  it("reads plainly when the column is unknown", () => {
    expect(connectedProductSummary(null)).toBe(
      "Files tasks for fixes that need a person, and comments on the tasks it filed.",
    );
  });
});

describe("disconnectProductCopy", () => {
  it("names the product and what disconnecting does", () => {
    const copy = disconnectProductCopy("Halcyon");
    expect(copy.title).toBe("Disconnect Halcyon from this project?");
    expect(copy.description).toContain("Halcyon stops filing tasks here");
    expect(copy.description).toContain("Those tasks stay in the project");
  });

  it("never uses an em dash", () => {
    const copy = disconnectProductCopy("Halcyon");
    for (const text of [
      copy.title,
      copy.description,
      connectedProductSummary("Inbox"),
    ]) {
      expect(text).not.toContain("—");
    }
  });
});
