import assert from "node:assert/strict";
import { test } from "node:test";
import { AppRouterContext } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

test("Slideshow renders the first valid authored slide and excludes empty slides from navigation", async () => {
  let { WeaversePage } = await import("../src/lib/weaverse/page");
  let html = renderToStaticMarkup(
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
      createElement(WeaversePage, {
        projectId: "slideshow-test",
        data: {
          page: {
            id: "page",
            rootId: "hero",
            items: [
              {
                id: "hero",
                type: "slideshow",
                children: [{ id: "empty" }, { id: "first" }, { id: "second" }],
                data: { layout: "centered-dots" },
              },
              { id: "empty", type: "slideshow-slide", data: {} },
              {
                id: "first",
                type: "slideshow-slide",
                data: {
                  heading: "First",
                  desktopImage: { url: "/first.jpg" },
                  mobileImage: { url: "/first-mobile.jpg" },
                  buttonLabel: "Shop",
                  buttonUrl: "/shop",
                },
              },
              {
                id: "second",
                type: "slideshow-slide",
                data: {
                  heading: "Second",
                  desktopImage: { url: "/second.jpg" },
                },
              },
            ],
          },
        },
      }),
    ),
  );
  assert.match(html, /data-wv-id="first"[^>]*data-active="true"/);
  assert.match(html, /data-wv-id="second"[^>]*inert/);
  assert.match(html, /srcSet="\/first-mobile.jpg"/i);
  assert.match(html, /href="\/shop"/);
  assert.equal((html.match(/<button/g) ?? []).length, 2);
  assert.match(html, /aria-label="Slide 1: First" aria-current="true"/);
});
