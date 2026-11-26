import assert from "node:assert/strict";
import { test } from "node:test";
import { TranslationProvider } from "@weaverse/hydrogen/next";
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
  assert.doesNotMatch(fullWidth, /<button/);
  assert.match(fullWidth, /href="\/collections\/new-arrivals"/);
  assert.doesNotMatch(fullWidth, /dataContext/);

  let contained = renderToStaticMarkup(createElement(Video, props));
  assert.match(contained, /data-video-layout="contained"/);
  assert.doesNotMatch(contained, />New in</);
});

test("Video offers a translated native Play button alongside the CTA in manual mode", () => {
  let providerProps = {
    staticContent: { video: { play: "Lire la vidéo" } },
    children: createElement(Video, {
      "data-wv-id": "manual-video",
      autoplay: false,
      video: { url: " https://example.com/background.mp4 " },
      buttonLabel: "Shop now",
      buttonUrl: "/collections/all",
      contentWidth: "fixed",
      verticalPadding: "medium",
      height: "custom",
      heightOnDesktop: 700,
      contentPosition: "bottom right",
      overlayOpacity: 0,
    }),
  };
  let markup = renderToStaticMarkup(
    createElement(TranslationProvider, providerProps),
  );

  assert.match(
    markup,
    /<button[^>]*type="button"[^>]*>Lire la vidéo<\/button>/,
  );
  assert.match(markup, /href="\/collections\/all">Shop now<\/a>/);
  assert.match(
    markup,
    /<video[^>]*src="https:\/\/example\.com\/background\.mp4"/,
  );
  assert.match(markup, /data-wv-id="manual-video"/);
  assert.doesNotMatch(
    markup,
    /\s(?:autoplay|contentwidth|verticalpadding|heightondesktop|contentposition|overlayopacity)="/i,
  );
});

test("Video falls back to Play video and omits the control for a blank source", () => {
  let providerProps = {
    staticContent: {},
    children: createElement(Video, {
      autoplay: false,
      video: { url: "/video.mp4" },
    }),
  };
  let manual = renderToStaticMarkup(
    createElement(TranslationProvider, providerProps),
  );
  let posterOnly = renderToStaticMarkup(
    createElement(Video, { autoplay: false, video: { url: " " } }),
  );

  assert.match(manual, /<button[^>]*>Play video<\/button>/);
  assert.doesNotMatch(posterOnly, /<(?:video|button)\b/);
  assert.match(posterOnly, /<img[^>]*\/sections\/video\/contained\.png/);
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
