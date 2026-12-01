import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { WEAVERSE_COMPONENTS } from "../src/lib/weaverse/components";

test("The registered Weaverse main filters runtime props from the DOM", () => {
  let main = WEAVERSE_COMPONENTS.find((entry) => entry.schema.type === "main");
  assert.ok(main);

  let html = renderToStaticMarkup(
    createElement(
      main.default,
      {
        "data-wv-id": "root",
        "data-wv-type": "main",
        className: "page-root",
        dataContext: { internal: true },
        loaderData: { content: true },
      },
      "Page content",
    ),
  );

  assert.match(html, /data-wv-id="root"/);
  assert.match(html, /data-wv-type="main"/);
  assert.match(html, /class="page-root">Page content/);
  assert.doesNotMatch(html, /dataContext|loaderData|\[object Object\]/i);
});
