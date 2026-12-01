import assert from "node:assert/strict";
import { test } from "node:test";
import { AppRouterContext } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { WeaversePage } from "../src/lib/weaverse/page";
import {
  ACCORDION_ITEM_DEFAULTS,
  schema,
} from "../src/sections/accordion/schema";

function renderAccordion({
  openFirst,
  imagePosition,
  hideFirst,
  imageUrl = "/sections/accordion/headphones.png",
}: {
  openFirst?: boolean;
  imagePosition?: string;
  hideFirst?: boolean;
  imageUrl?: string;
} = {}) {
  let page = createElement(WeaversePage, {
    projectId: "accordion-test",
    data: {
      page: {
        id: "page",
        rootId: "features",
        items: [
          {
            id: "features",
            type: "accordion",
            data: {
              openFirst,
              imagePosition,
              image: {
                url: imageUrl,
                altText: "Merchant headphones",
              },
            },
            children: [{ id: "controls" }, { id: "durable" }],
          },
          {
            id: "durable",
            type: "accordion-item",
            data: ACCORDION_ITEM_DEFAULTS,
          },
          {
            id: "controls",
            type: "accordion-item",
            data: {
              heading: "Keeps you in control",
              __hidden: hideFirst,
              buttonUrl: "/collections/headphones",
            },
          },
        ],
      },
    },
  });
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
      page,
    ),
  );
}

test("Accordion opens the first Studio-ordered row and preserves authored images, row identities, and links", () => {
  let html = renderAccordion();
  assert.equal(schema.presets?.children?.length, 4);
  assert.match(html, /<img[^>]*object-position:center center/);
  assert.match(html, /alt="Merchant headphones"[^>]*headphones\.png/);
  assert.match(html, /<section[^>]*data-wv-id="features"/);
  assert.match(html, /data-wv-id="controls"[^>]*>.*?aria-expanded="true"/);
  assert.match(html, /data-wv-id="durable"[^>]*>.*?aria-expanded="false"/);
  assert.match(html, /aria-hidden="true" inert=""/);
  assert.match(html, /href="\/collections"/);
  assert.match(html, /href="\/collections\/headphones"/);
});

test("Accordion renders Studio-ordered rows closed with openFirst disabled and omits empty media", () => {
  let html = renderAccordion({ openFirst: false, imageUrl: "" });

  assert.match(html, /data-has-image="false"/);
  assert.doesNotMatch(html, /<img\b/);
  assert.match(
    html,
    /data-wv-id="controls"[^>]*>.*?aria-expanded="false".*?data-wv-id="durable"[^>]*>.*?aria-expanded="false"/,
  );
  assert.doesNotMatch(html, /aria-expanded="true"/);
});

test("Accordion applies the authored position to the image", () => {
  let html = renderAccordion({ imagePosition: "bottom right" });

  assert.match(html, /<img[^>]*object-position:bottom right/);
});

test("Accordion opens the next visible row when the first reference is hidden", () => {
  let html = renderAccordion({ hideFirst: true });
  assert.doesNotMatch(html, /data-wv-id="controls"/);
  assert.match(html, /data-wv-id="durable"[^>]*>.*?aria-expanded="true"/);
});
