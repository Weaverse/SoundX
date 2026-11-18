import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import Collection from "../src/sections/collection";

test("Collection preserves Studio identity and renders merchant-authored banner content", () => {
  let image = {
    id: "banner",
    altText: "",
    width: 698,
    height: 390,
    previewSrc: "",
  };

  let html = renderToStaticMarkup(
    createElement(Collection, {
      "data-wv-id": "collection-section",
      "data-wv-type": "collection",
      elementId: "featured",
      dataContext: { internal: true },
      bannerImage: { ...image, url: "https://example.com/desktop.jpg" },
      bannerMobileImage: { ...image, url: "https://example.com/mobile.jpg" },
      bannerHeading: "Featured audio",
      bannerButtonLabel: "Shop Collection",
      bannerButtonUrl: "/collections/audio",
    }),
  );

  assert.match(
    html,
    /<section[^>]*data-wv-id="collection-section"[^>]*id="featured"/,
  );
  assert.match(html, /<source[^>]*srcSet="https:\/\/example.com\/mobile.jpg"/);
  assert.match(html, /<img[^>]*src="https:\/\/example.com\/desktop.jpg"/);
  assert.match(html, /href="\/collections\/audio"[^>]*>Shop Collection/);
  assert.doesNotMatch(html, /dataContext|loaderData/);
});
