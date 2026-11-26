import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ImageWithText, {
  ImageWithTextStory,
  schema,
} from "../src/sections/image-with-text";
import { imageWithTextStorySchema } from "../src/sections/image-with-text/schema";

test("Image with Text provides defaults for every Studio setting and renders the Figma preset", () => {
  for (let group of schema.settings ?? []) {
    for (let input of group.inputs) {
      assert.ok("defaultValue" in input);
    }
  }

  let html = renderToStaticMarkup(createElement(ImageWithText));
  assert.match(html, />FEATURED</);
  assert.match(
    html,
    />Transforms any room with the finely tuned stereo sound and rich bass\.</,
  );
  assert.match(html, /src="\/sections\/image-with-text\/terrace-speaker.png"/);
  assert.match(html, />Discover More</);
  assert.match(html, /href="\/collections\/new-arrivals"/);
  assert.match(html, /--image-with-text-desktop-radius:16px/);
  assert.match(html, /--image-with-text-mobile-radius:0px/);
});

test("Image with Text renders independently authored desktop story headings and Studio identities", () => {
  assert.deepEqual(schema.childTypes, [imageWithTextStorySchema.type]);
  assert.equal(imageWithTextStorySchema.limit, 2);
  let html = renderToStaticMarkup(
    createElement(
      ImageWithText,
      { heading: "Primary heading" },
      createElement(ImageWithTextStory, {
        "data-wv-id": "story-2",
        heading: "Edited second heading",
      }),
      createElement(ImageWithTextStory, {
        "data-wv-id": "story-3",
        heading: "Edited third heading",
      }),
    ),
  );

  assert.match(html, />Primary heading</);
  assert.match(html, /data-wv-id="story-2".*>Edited second heading</);
  assert.match(html, /data-wv-id="story-3".*>Edited third heading</);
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
      enableMobileRadius: true,
      mobileRadius: 24,
      buttonUrl: "",
    }),
  );

  assert.match(html, /<section data-wv-id="speaker-story"/);
  assert.match(html, /--image-with-text-desktop-radius:0px/);
  assert.match(html, /--image-with-text-mobile-radius:24px/);
  assert.match(
    html,
    /<source media="\(width &lt; 768px\)" srcSet="\/mobile.png"/i,
  );
  assert.match(html, /<img[^>]*src="\/desktop.png"[^>]*alt="Speaker"/);
  assert.doesNotMatch(html, /<a\s/);
});
