import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import DiscoverBrands from "../src/sections/discover-brands";
import BrandLogo from "../src/sections/discover-brands/brand-logo";

test("Discover the Brands preserves Studio identities and renders the selected logo", () => {
  let html = renderToStaticMarkup(
    createElement(
      DiscoverBrands,
      { heading: "Discover the Brands", "data-wv-id": "brands" },
      createElement(BrandLogo, {
        "data-wv-id": "logo-1",
        altText: "Nexus",
        logo: {
          id: "logo",
          url: "/brand/soundx-mark.svg",
          altText: "Original alt",
          width: 84,
          height: 40,
          previewSrc: "/brand/soundx-mark.svg",
        },
      }),
    ),
  );

  assert.match(html, /<section[^>]*data-wv-id="brands"/);
  assert.match(html, /<ul[^>]*><li[^>]*data-wv-id="logo-1"/);
  assert.match(html, /<img[^>]*alt="Nexus"[^>]*src="\/brand\/soundx-mark.svg"/);
  assert.doesNotMatch(html, /Original alt|previewSrc/);
});
