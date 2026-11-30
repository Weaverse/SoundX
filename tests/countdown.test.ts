import assert from "node:assert/strict";
import { test } from "node:test";
import type { WeaverseNextLoaderData } from "@weaverse/hydrogen/next";
import { createWeaverseNextServerClient } from "@weaverse/hydrogen/next/server";
import { AppRouterContext } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { WeaversePage } from "../src/lib/weaverse/page";
import { SECTION_SCHEMAS } from "../src/lib/weaverse/section-schemas";
import Countdown from "../src/sections/countdown";
import {
  countdownUnits,
  resolveCountdownDeadline,
} from "../src/sections/countdown/schedule";

test("Countdown uses the Studio datepicker's calendar date and the campaign time zone", () => {
  let date = Date.parse("2026-11-30T01:00:00Z");
  assert.equal(
    resolveCountdownDeadline(date, "23:59", "Asia/Ho_Chi_Minh"),
    Date.parse("2026-11-30T16:59:00Z"),
  );
  assert.equal(
    resolveCountdownDeadline("2026-07-01", "23:59", "America/New_York"),
    Date.parse("2026-07-02T03:59:00Z"),
  );
  assert.equal(resolveCountdownDeadline("2026-02-30", "23:59", "UTC"), null);
  assert.equal(resolveCountdownDeadline("", "23:59", "UTC"), null);
  assert.equal(resolveCountdownDeadline(date, "24:00", "UTC"), null);
  assert.equal(resolveCountdownDeadline(date, "23:59", "invalid"), null);
});

test("Countdown rejects skipped campaign times and uses the first repeated time", () => {
  assert.equal(
    resolveCountdownDeadline("2026-03-08", "02:30", "America/New_York"),
    null,
  );
  assert.equal(
    resolveCountdownDeadline("2026-11-01", "01:30", "America/New_York"),
    Date.parse("2026-11-01T05:30:00Z"),
  );
});

test("Only the bar displays days separately from hours", () => {
  let duration = 36 * 3600 + 4 * 60 + 25;
  assert.deepEqual(countdownUnits(duration, false), {
    days: 1,
    hours: 36,
    minutes: 4,
    seconds: 25,
  });
  assert.equal(countdownUnits(duration, true).hours, 12);
});

test("Countdown uses layout-specific Figma images and honors a saved responsive image", () => {
  let html = renderToStaticMarkup(
    createElement(Countdown, {
      "data-wv-id": "sale",
      layout: "image-beside",
      buttonUrl: "/collections",
      mobileImage: { url: "/custom-mobile.png" },
    }),
  );
  assert.match(html, /<section data-wv-id="sale"/);
  assert.match(html, /<source[^>]*custom-mobile\.png/);
  assert.match(html, /<img[^>]*soundbar\.png/);
  assert.match(html, /href="\/collections"/);
  assert.doesNotMatch(html, /role="timer"/);
  let banner = renderToStaticMarkup(createElement(Countdown));
  assert.match(banner, /<img[^>]*headphones\.png/);
  assert.doesNotMatch(banner, /<source|soundbar\.png/);
  let bar = renderToStaticMarkup(
    createElement(Countdown, {
      layout: "bar",
      endDate: "2099-11-30",
    }),
  );
  assert.match(bar, /role="timer"/);
  assert.match(bar, />days</);
  assert.doesNotMatch(bar, /<picture|<a\s/);
});

test("Legacy Countdown preserves blank copy and explicit heading levels", () => {
  let html = renderToStaticMarkup(
    createElement(Countdown, {
      layout: "image-beside",
      useContentBlocks: false,
      heading: "Campaign",
      headingLevel: "h1",
      description: "",
      buttonLabel: "",
    }),
  );

  assert.match(html, /<h1[^>]*text-heading-h1[^>]*>Campaign<\/h1>/);
  assert.doesNotMatch(html, /data-content-blocks|Upto 50%|Shop Now/);
});

function renderCountdown(data: WeaverseNextLoaderData) {
  return renderToStaticMarkup(
    createElement(
      AppRouterContext.Provider,
      {
        value: {
          back() {},
          forward() {},
          refresh() {},
          push() {},
          replace() {},
          prefetch() {},
          bfcacheId: "test",
        },
      },
      createElement(WeaversePage, { data, projectId: "countdown-test" }),
    ),
  );
}

test("Countdown SDK preview creates editable blocks and moves the timer to the bar slot", async () => {
  let data = await createWeaverseNextServerClient({
    components: SECTION_SCHEMAS.map((schema) => ({
      schema,
      default: () => null,
    })),
    projectId: "countdown-test",
    requestContext: {
      searchParams: new URLSearchParams({
        isPreviewMode: "true",
        sectionType: "countdown",
      }),
    },
    fetch: async () => {
      throw new Error("The local preset needs no fetch");
    },
  }).loadPage();
  assert.ok(data);
  let section = data.page.items.find(({ type }) => type === "countdown");
  assert.ok(section?.children);
  let blocks = section.children.map(({ id }) =>
    data.page.items.find((item) => item.id === id),
  );
  assert.deepEqual(
    blocks.map((block) => block?.type),
    [
      "countdown--heading",
      "countdown--timer",
      "countdown--paragraph",
      "countdown--button",
    ],
  );

  let [heading, timer, paragraph] = blocks;
  assert.ok(heading && timer && paragraph);
  let preview = renderCountdown(data);
  assert.match(preview, /<h2[^>]*data-wv-type="countdown--heading"/);
  assert.match(preview, /data-wv-type="countdown--timer"[^>]*role="timer"/);
  assert.match(
    preview,
    /<button[^>]*data-wv-type="countdown--button"[^>]*disabled=""[^>]*>Shop Now/,
  );
  assert.equal(preview.match(/class="soundx-countdown-unit"/g)?.length, 3);
  assert.doesNotMatch(preview, /--countdown-custom-copy-color/);
  assert.doesNotMatch(
    renderCountdown({ ...data, configs: {} }),
    /role="timer"|Shop Now/,
  );

  let design = renderCountdown({ ...data, configs: { isDesignMode: true } });
  assert.match(design, /role="timer"/);
  assert.match(design, /aria-disabled="true"[^>]*>Shop Now/);

  let [headingLink, timerLink, paragraphLink, buttonLink] = section.children;
  assert.ok(headingLink && timerLink && paragraphLink && buttonLink);
  section.children = [buttonLink, paragraphLink, timerLink, headingLink];
  for (let layout of ["full-width", "image-beside"]) {
    section.data = { ...section.data, layout };
    let html = renderCountdown(data);
    let renderedOrder = Array.from(
      html.matchAll(/data-wv-type="countdown--([^"]+)"/g),
      (match) => match[1],
    );
    assert.deepEqual(renderedOrder, [
      "button",
      "paragraph",
      "timer",
      "heading",
    ]);
  }

  section.data = { ...section.data, layout: "bar" };
  heading.data = { ...heading.data, headingLevel: "h5", textColor: "#123456" };
  let bar = renderCountdown(data);
  assert.match(bar, /<h5[^>]*text-heading-h5[^>]*>Limited Sale Offers<\/h5>/);
  assert.equal(bar.match(/class="soundx-countdown-unit"/g)?.length, 4);
  assert.ok(
    bar.indexOf('data-wv-type="countdown--timer"') > bar.indexOf("Shop Now"),
  );

  section.data = { ...section.data, layout: "image-beside" };
  assert.match(renderCountdown(data), /--countdown-custom-copy-color:#123456/);

  section.data = { ...section.data, layout: "bar" };
  section.childIds = section.children.map(({ id }) => id);
  section.children = [{ id: heading.id }];
  assert.doesNotMatch(renderCountdown(data), /role="timer"|Shop Now|Upto 50%/);
  section.children = [];
  assert.doesNotMatch(renderCountdown(data), /data-wv-type="countdown--/);
});
