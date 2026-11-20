import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ImageWithText, { schema } from "../src/sections/image-with-text";

test("Image with Text provides defaults for every Studio setting and renders the Figma preset", () => {
  for (let group of schema.settings ?? []) {
    for (let input of group.inputs) {
      assert.ok("defaultValue" in input);
    }
  }

  let html = renderToStaticMarkup(createElement(ImageWithText));
  assert.match(html, />FEATURE COLLECTION</);
  assert.match(html, />Tough and ready</);
  assert.match(html, /src="\/sections\/image-with-text\/speaker.png"/);
  assert.match(html, /href="\/collections\/new-arrivals"/);
  assert.match(html, /--image-with-text-desktop-radius:16px/);
  assert.match(html, /--image-with-text-mobile-radius:16px/);
});

test("Image with Text preserves Studio identity and applies independent responsive settings", () => {
  let html = renderToStaticMarkup(
    createElement(ImageWithText, {
      "data-wv-id": "speaker-story",
      "data-wv-type": "image-with-text",
      desktopImage: { url: "/desktop.png", altText: "Speaker" },
      mobileImage: { url: "/mobile.png" },
      enableDesktopRadius: false,
      desktopRadius: 32,
      mobileRadius: 24,
      buttonUrl: "",
    }),
  );

  assert.match(html, /<section data-wv-id="speaker-story"/);
  assert.match(html, /--image-with-text-desktop-radius:0px/);
  assert.match(html, /--image-with-text-mobile-radius:24px/);
  assert.match(html, /<source[^>]*srcSet="\/mobile.png"/i);
  assert.match(html, /<img[^>]*src="\/desktop.png"[^>]*alt="Speaker"/);
  assert.doesNotMatch(html, /<a\s/);
});
