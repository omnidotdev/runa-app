import { describe, expect, it } from "bun:test";

import { renderToStaticMarkup } from "react-dom/server";

import ContentCheckMessage from "@/components/core/ContentCheckMessage";

describe("ContentCheckMessage", () => {
  it("says the image didn't pass and links support by mail", () => {
    const html = renderToStaticMarkup(
      <ContentCheckMessage code="content_refused" kind="image" />,
    );

    expect(html).toContain(
      "This image didn&#x27;t pass Omni&#x27;s content check.",
    );
    expect(html).toContain("Try a different image.");
    expect(html).toContain("If you think this is a mistake, contact");
    expect(html).toContain('href="mailto:support@omni.dev"');
  });

  it("leaves the summary out when a toast title already says it", () => {
    const html = renderToStaticMarkup(
      <ContentCheckMessage
        code="content_refused"
        kind="text"
        withSummary={false}
      />,
    );

    expect(html).not.toContain("content check.");
    expect(html).toContain('href="mailto:support@omni.dev"');
  });

  it("asks to try again when the check is unavailable, with no support line", () => {
    const html = renderToStaticMarkup(
      <ContentCheckMessage code="screening_unavailable" kind="text" />,
    );

    expect(html).toContain("This text couldn&#x27;t be checked right now.");
    expect(html).not.toContain("mailto:");
  });
});
