import { describe, expect, test } from "bun:test";

import { ogCardVersion } from "./cardVersion";
import ogImageUrl from "./ogImageUrl";

import type { OgCardInput } from "./renderOgImage";

const input: OgCardInput = {
  title: "Ship v1",
  description: "Cut the release",
  workspaceSlug: "omni",
  eyebrow: "RUNA-12 · In progress",
};

describe("ogCardVersion", () => {
  test("is stable for the same inputs", () => {
    expect(ogCardVersion(input, "r1")).toBe(ogCardVersion({ ...input }, "r1"));
    expect(ogCardVersion(input, "r1")).toMatch(/^[0-9a-f]{12}$/);
  });

  test("changes when the card text changes", () => {
    expect(ogCardVersion({ ...input, title: "Light mode" }, "r1")).not.toBe(
      ogCardVersion(input, "r1"),
    );
    expect(
      ogCardVersion({ ...input, eyebrow: "RUNA-12 · Done" }, "r1"),
    ).not.toBe(ogCardVersion(input, "r1"));
    expect(ogCardVersion({ ...input, description: null }, "r1")).not.toBe(
      ogCardVersion(input, "r1"),
    );
  });

  test("changes when the accent color changes", () => {
    expect(ogCardVersion({ ...input, accent: "#10b981" }, "r1")).not.toBe(
      ogCardVersion(input, "r1"),
    );
  });

  test("changes when the renderer changes", () => {
    expect(ogCardVersion(input, "r2")).not.toBe(ogCardVersion(input, "r1"));
  });
});

describe("ogImageUrl", () => {
  test("adds the version when given", () => {
    expect(ogImageUrl(["project", "omni", "app"], "abc123")).toEndWith(
      "/api/og/project/omni/app?v=abc123",
    );
  });

  test("stays unversioned without one", () => {
    expect(ogImageUrl(["task", "omni", "app", "12"])).toEndWith(
      "/api/og/task/omni/app/12",
    );
    expect(ogImageUrl(["project", "omni", "app"], null)).toEndWith(
      "/api/og/project/omni/app",
    );
  });
});
