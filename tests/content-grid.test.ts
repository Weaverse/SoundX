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

test("Content Grid renders independent crops and overlays for the banner and responsive cards", () => {
  let html = renderToStaticMarkup(
    createElement(
      ContentGrid,
      {
        showBanner: true,
        bannerImage: { ...GRID_IMAGE, url: "/promotion.png" },
        bannerImagePosition: "top left",
        bannerOverlayOpacity: 37,
        bannerButtonLabel: "Shop",
        bannerButtonUrl: "/collections/promotion",
      },
      createElement(ContentGridItem, {
        image: GRID_IMAGE,
        mobileImage: { ...GRID_IMAGE, url: "/mobile.png" },
        imagePosition: "bottom right",
        overlayOpacity: 23,
        heading: "Audio",
        linkUrl: "/collections/audio",
      }),
      createElement(ContentGridItem, {
        mobileImage: { ...GRID_IMAGE, url: "/mobile-only.png" },
        imagePosition: "center left",
        overlayOpacity: 61,
        heading: "Speakers",
        linkUrl: "/collections/speakers",
      }),
      createElement(ContentGridItem, {
        heading: "No image",
        overlayOpacity: 80,
      }),
    ),
  );

  let audio = html.match(
    /<a(?=[^>]*href="\/collections\/audio")[^>]*>.*?<\/a>/,
  )?.[0];
  let speakers = html.match(
    /<a(?=[^>]*href="\/collections\/speakers")[^>]*>.*?<\/a>/,
  )?.[0];
  let banner = html.match(/<aside\b[^>]*>.*?<\/aside>/)?.[0];
  assert.ok(audio && speakers && banner);

  assert.match(audio, /aria-label="Audio"/);
  assert.match(
    audio,
    /<source[^>]*media="\(width &lt; 1024px\)"[^>]*srcSet="\/mobile.png"/,
  );
  assert.match(
    audio,
    /<img(?=[^>]*src="\/desktop.png")[^>]*object-position:bottom right/,
  );
  assert.match(audio, /aria-hidden="true"[^>]*opacity:0\.23/);

  assert.match(speakers, /aria-label="Speakers"/);
  assert.match(speakers, /<source[^>]*srcSet="\/mobile-only.png"/);
  assert.match(
    speakers,
    /<img(?=[^>]*src="\/mobile-only.png")[^>]*object-position:center left/,
  );
  assert.match(speakers, /aria-hidden="true"[^>]*opacity:0\.61/);

  assert.match(
    banner,
    /<img(?=[^>]*src="\/promotion.png")[^>]*object-position:top left/,
  );
  assert.match(banner, /aria-hidden="true"[^>]*opacity:0\.37/);
  assert.match(banner, /<a[^>]*href="\/collections\/promotion"[^>]*>Shop<\/a>/);
  assert.doesNotMatch(html, /opacity:0\.8/);
});
