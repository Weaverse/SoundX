import { mock } from "bun:test";
import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

mock.module("server-only", () => ({}));
let navigation = await import("next/navigation");
mock.module("next/navigation", () => ({
  ...navigation,
  useRouter: () => ({}),
}));

let collectionIds = [];
mock.module("../../src/lib/storefront/shopify/client.ts", () => ({
  createShopifyReadClient: () => ({
    graphql: async (query, { variables: { id } }) => {
      assert.match(query, /node\(id: \$id\)/);
      collectionIds.push(id);
      if (id.endsWith("/1")) {
        return { data: { node: { handle: "current-handle" } } };
      }
      if (id.endsWith("/2")) {
        return {
          data: { node: { handle: "partial-result" } },
          errors: [{ message: "Access denied" }],
        };
      }
      if (id.endsWith("/3")) {
        throw new Error("Unavailable");
      }
      return { data: { node: null } };
    },
  }),
}));

let { WeaverseNextRootProvider } = await import("@weaverse/hydrogen/next");
let { createWeaverseNextServerClient } = await import(
  "@weaverse/hydrogen/next/server"
);
let { WEAVERSE_SERVER_COMPONENTS } = await import(
  "../../src/lib/weaverse/server-components.ts"
);
let { WEAVERSE_COMPONENTS } = await import(
  "../../src/lib/weaverse/components.ts"
);
let { WeaversePage } = await import("../../src/lib/weaverse/page.tsx");
let { themeSchema } = await import("../../src/lib/weaverse/theme-schema.ts");
let { schema, bannerSchema } = await import("../../src/sections/ads/schema.ts");

let projectId = "ads-test";
let pageIdentity = { type: "COLLECTION_LIST" };
assert.equal(schema.enabled({ group: "body", page: pageIdentity }), true);
assert.equal(schema.enabled({ group: "header", page: pageIdentity }), false);
assert.equal(schema.enabled({ group: "body", page: { type: "INDEX" } }), false);
assert.deepEqual(schema.childTypes, [bannerSchema.type]);

for (let expectedSchema of [schema, bannerSchema]) {
  let server = WEAVERSE_SERVER_COMPONENTS.find(
    ({ schema }) => schema === expectedSchema,
  );
  let client = WEAVERSE_COMPONENTS.find(
    ({ schema }) => schema === expectedSchema,
  );
  assert.ok(server && client);
  assert.equal(server.default(), null);
  assert.equal(client.loader, undefined);
  assert.equal(
    typeof server.loader,
    expectedSchema === bannerSchema ? "function" : "undefined",
  );
}
let picker = bannerSchema.settings
  .flatMap(({ inputs }) => inputs)
  .find(({ name }) => name === "collection");
assert.equal(picker.defaultValue, null);
assert.equal(picker.shouldRevalidate, true);

function makeClient(searchParams, fetch) {
  return createWeaverseNextServerClient({
    projectId,
    requestContext: {
      pathname: "/collections",
      pageType: pageIdentity.type,
      searchParams: new URLSearchParams(searchParams),
    },
    components: WEAVERSE_SERVER_COMPONENTS,
    fetch,
  });
}

function render(data) {
  return renderToStaticMarkup(
    createElement(
      WeaverseNextRootProvider,
      { themeSchema },
      createElement(WeaversePage, { data, projectId }),
    ),
  );
}

let preview = await makeClient({
  isPreviewMode: "true",
  sectionType: "ads",
}).loadPage(pageIdentity);
let ads = preview.page.items.find(({ type }) => type === "ads");
assert.equal(ads.data.contentWidth, "fixed");
assert.equal(ads.data.verticalPadding, "design-default");
assert.equal(ads.data.roundedCorners, true);
assert.equal(ads.data.hoverZoom, false);
let banners = ads.children.map(({ id }) =>
  preview.page.items.find((item) => item.id === id),
);
assert.deepEqual(
  banners.map(({ type }) => type),
  Array(3).fill("ads--banner"),
);
assert.deepEqual(
  banners.map(({ data }) => data.background),
  ["image", "blue-diamond", "beige-diamond"],
);
assert.deepEqual(
  banners.map(({ data }) => data.title),
  [
    "Save up to 30% on your favourite school supplies.",
    "Autumn season sale upto 50%",
    "Your favorite electronics",
  ],
);
assert.ok(
  banners.every(
    ({ data, children }) => data.collection === null && !children.length,
  ),
);
let html = render(preview);
assert.match(html, /data-wv-type="ads"/);
assert.match(html, /data-content-width="fixed"/);
assert.match(html, /data-rounded-corners="true"/);
assert.match(html, /data-hover-zoom="false"/);
assert.equal([...html.matchAll(/data-wv-type="ads--banner"/g)].length, 3);
assert.equal([...html.matchAll(/<button disabled=""/g)].length, 3);
assert.match(html, /<h2 class="font-heading text-heading-h5">/);
assert.match(html, /speaker\.png/);
assert.doesNotMatch(html, /<a\b/);
assert.deepEqual(collectionIds, []);

let customizedPreview = structuredClone(preview);
let customizedAds = customizedPreview.page.items.find(
  ({ id }) => id === ads.id,
);
Object.assign(customizedAds.data, {
  contentWidth: "full-width",
  roundedCorners: false,
  hoverZoom: true,
});
html = render(customizedPreview);
assert.match(html, /data-content-width="full-width"/);
assert.match(html, /data-rounded-corners="false"/);
assert.match(html, /data-hover-zoom="true"/);

let root = preview.page.items.find(({ type }) => type === "main");
let [first, second, third] = structuredClone(banners);
first.data.image = null;
first.data.headingLevel = "h4";
first.data.collection = { id: 1, handle: "stale" };
second.data.collection = { id: "gid://shopify/Collection/2" };
third.data.collection = { handle: "without-id" };
let page = {
  ...preview.page,
  id: "authored-ads",
  items: [
    root,
    {
      ...ads,
      data: { verticalPadding: "design-default" },
      children: [third, first, second].map(({ id }) => ({ id })),
    },
    first,
    second,
    third,
  ],
};
let client = makeClient({}, async () => Response.json({ page }));
let storefront = await client.loadPage(pageIdentity);
html = render(storefront);
assert.match(html, /data-content-width="fixed"/);
assert.match(html, /data-rounded-corners="true"/);
assert.match(html, /data-hover-zoom="false"/);
assert.deepEqual(collectionIds, [
  "gid://shopify/Collection/1",
  "gid://shopify/Collection/2",
]);
assert.deepEqual(
  storefront.page.items.find(({ id }) => id === first.id).loaderData,
  { handle: "current-handle" },
);
assert.match(html, /<h4 class="font-heading text-heading-h4"/);
assert.match(html, /href="\/collections\/current-handle"/);
assert.equal([...html.matchAll(/<a\b/g)].length, 1);
assert.doesNotMatch(
  html,
  /<button\b|speaker\.png|soundx-ads__overlay|\b(?:loaderData|collection|headingLevel)=/i,
);
assert.ok(html.indexOf(third.data.title) < html.indexOf(first.data.title));
assert.ok(html.indexOf(first.data.title) < html.indexOf(second.data.title));

page.items = [root, { ...ads, children: [] }];
html = render(await client.loadPage(pageIdentity));
assert.ok(html.includes(`data-wv-id="${ads.id}"`));
assert.doesNotMatch(html, /data-wv-type="ads--banner"|soundx-ads__grid/);

process.env.WEAVERSE_PROJECT_ID = projectId;
let { POST } = await import("../../src/app/api/weaverse/revalidate/route.ts");
function revalidate(collection, type = bannerSchema.type) {
  return POST(
    new Request("https://shop.example/api/weaverse/revalidate", {
      method: "POST",
      body: JSON.stringify({
        draftItem: { id: first.id, type, data: { collection } },
        routeContext: {
          pathname: "/collections",
          search: "?isDesignMode=true",
          pageType: pageIdentity.type,
        },
      }),
    }),
  );
}
let response = await revalidate({ id: "1", handle: "stale" });
assert.equal(response.status, 200);
assert.equal(response.headers.get("cache-control"), "no-store");
assert.deepEqual(await response.json(), {
  loaderData: { handle: "current-handle" },
});
for (let collection of [{ id: 3 }, { id: 4 }, null]) {
  response = await revalidate(collection);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { loaderData: null });
}
response = await revalidate(null, "ads");
assert.equal(response.status, 422);
assert.deepEqual(await response.json(), { error: "missing-loader" });
assert.equal((await revalidate(null, "unknown-section")).status, 404);
