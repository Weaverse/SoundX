import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ContentGrid from "../src/sections/content-grid";
import ContentGridItem from "../src/sections/content-grid/content-grid-item";

const GRID_IMAGE = {
  id: "image",
  url: "/desktop.png",
  altText: "Desktop image",
  width: 900,
  height: 320,
  previewSrc: "/desktop.png",
};

test("Content Grid preserves Studio roots, authored links and mobile image fallback", () => {
  let html = renderToStaticMarkup(
    createElement(
      ContentGrid,
      {
        "data-wv-id": "grid",
        heading: "Explore",
        linkLabel: "View all",
        linkUrl: "/collections/all",
        enableZoom: true,
        animationDuration: 650,
        showBanner: true,
        bannerHeading: "Promotion",
        bannerButtonLabel: "Shop",
        bannerButtonUrl: "/collections/audio",
      },
      createElement(ContentGridItem, {
        "data-wv-id": "tile",
        image: GRID_IMAGE,
        heading: "Audio",
        linkUrl: "/collections/audio",
        altText: "Audio collection",
        loaderData: { private: "filtered" },
      }),
    ),
  );
  assert.match(html, /<section[^>]*data-wv-id="grid"/);
  assert.match(html, /data-zoom="true"/);
  assert.match(html, /--content-grid-duration:650ms/);
  assert.match(html, /<a[^>]*href="\/collections\/all"[^>]*>View all<\/a>/);
  assert.match(
    html,
    /<a[^>]*data-wv-id="tile"[^>]*href="\/collections\/audio"/,
  );
  assert.match(html, /src="\/desktop.png"/);
  assert.match(
    html,
    /<picture style="position:absolute;inset:0;display:block"/,
  );
  assert.match(html, /alt="Audio collection"/);
  assert.doesNotMatch(html, /<source|loaderData=|previewSrc=|filtered/);
  assert.match(html, /rounded-button[^>]*>Shop<\/a>/);
});

test("Content Grid allows missing links and hides the authored banner when disabled", () => {
  let html = renderToStaticMarkup(
    createElement(
      ContentGrid,
      {
        showBanner: false,
        bannerHeading: "Hidden promotion",
      },
      createElement(ContentGridItem, {
        "data-wv-id": "tile",
        image: GRID_IMAGE,
        mobileImage: { ...GRID_IMAGE, url: "/mobile.png" },
        heading: "Audio",
      }),
    ),
  );
  assert.match(html, /<div[^>]*data-wv-id="tile"/);
  assert.match(html, /<source[^>]*srcSet="\/mobile.png"/);
  assert.doesNotMatch(html, /Hidden promotion|<a /);
});

test("Content Grid preserves the storefront state for blank preset CTA URLs", () => {
  let html = renderToStaticMarkup(
    createElement(ContentGrid, {
      showBanner: true,
      linkLabel: "View all products",
      linkUrl: "",
      bannerButtonLabel: "Shop Collection",
      bannerButtonUrl: "",
    }),
  );

  assert.doesNotMatch(html, /View all products|<a /);
  assert.match(html, /<button[^>]*disabled=""[^>]*>Shop Collection<\/button>/);
});
