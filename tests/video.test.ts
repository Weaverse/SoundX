import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import Video from "../src/sections/video";

test("Video preserves Studio identity and renders the selected layout and media", () => {
  let props = {
    "data-wv-id": "video-section",
    "data-wv-type": "video",
    dataContext: { internal: true },
    video: { url: "https://example.com/background.mp4" },
    eyebrow: "New in",
    heading: "Your music tuned your way",
    buttonLabel: "Shop New Arrivals",
    buttonUrl: "/collections/new-arrivals",
  };
  let fullWidth = renderToStaticMarkup(
    createElement(Video, { ...props, layout: "full-width" }),
  );
  assert.match(fullWidth, /data-wv-id="video-section"/);
  assert.match(fullWidth, /data-video-layout="full-width"/);
  assert.match(fullWidth, />New in</);
  assert.match(fullWidth, /<video[^>]*background\.mp4/);
  assert.match(fullWidth, /href="\/collections\/new-arrivals"/);
  assert.doesNotMatch(fullWidth, /dataContext/);

  let contained = renderToStaticMarkup(createElement(Video, props));
  assert.match(contained, /data-video-layout="contained"/);
  assert.doesNotMatch(contained, />New in</);
});

test("Video applies a custom radius only when rounded corners are enabled", () => {
  let enabled = renderToStaticMarkup(
    createElement(Video, { enableRadius: true, cornerRadius: 24 }),
  );
  let disabled = renderToStaticMarkup(
    createElement(Video, { enableRadius: false, cornerRadius: 24 }),
  );

  assert.match(
    enabled,
    /class="soundx-video-frame[^"]*" style="border-radius:24px"/,
  );
  assert.doesNotMatch(disabled, /border-radius/);
});
