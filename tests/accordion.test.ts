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

test("Accordion renders the first Studio row open and preserves authored images, row identities, and links", () => {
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
              image: {
                url: "/sections/accordion/headphones.png",
                altText: "Merchant headphones",
              },
            },
            children: [{ id: "durable" }, { id: "controls" }],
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
              buttonUrl: "/collections/headphones",
            },
          },
        ],
      },
    },
  });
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
      page,
    ),
  );

  assert.equal(schema.presets?.children?.length, 4);
  assert.match(html, /alt="Merchant headphones"[^>]*headphones\.png/);
  assert.match(html, /<section[^>]*data-wv-id="features"/);
  assert.match(html, /data-wv-id="durable"[^>]*>.*?aria-expanded="true"/);
  assert.match(html, /data-wv-id="controls"[^>]*>.*?aria-expanded="false"/);
  assert.match(html, /aria-hidden="true" inert=""/);
  assert.match(html, /href="\/collections"/);
  assert.match(html, /href="\/collections\/headphones"/);
});
