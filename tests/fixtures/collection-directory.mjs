import { mock } from "bun:test";
import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

// Keep the Next and Shopify mocks isolated from other suites.
mock.module("server-only", () => ({}));
mock.module("next/server", () => ({ connection: async () => {} }));
mock.module("next/headers", () => ({
  headers: async () => new Headers({ host: "shop.example" }),
}));
let navigation = await import("next/navigation");
mock.module("next/navigation", () => ({
  ...navigation,
  useRouter: () => ({}),
  notFound: () => {
    throw new Error("TEST_NOT_FOUND");
  },
}));

let longTitle = "ACollectionTitleWithoutWordBreaks".repeat(4);
let endCursor = "next+/=&";
let middleEndCursor = "middle-end";
let nodes = [
  {
    id: "gid://shopify/Collection/1",
    handle: "long-title",
    title: longTitle,
    image: null,
  },
  {
    id: "gid://shopify/Collection/2",
    handle: "with-image",
    title: "With image",
    image: {
      url: "https://cdn.shopify.com/image.jpg?v=1",
      altText: "  A collection photo  ",
    },
  },
  {
    id: "gid://shopify/Collection/3",
    handle: "all-speakers",
    title: "All speakers",
    image: null,
  },
  {
    id: "gid://shopify/Collection/4",
    handle: "headphones",
    title: "Headphones",
    image: null,
  },
];

function shopifyPage(nodes, hasNextPage, endCursor) {
  return {
    data: { collections: { nodes, pageInfo: { hasNextPage, endCursor } } },
  };
}

let changed = { ...nodes[0], handle: "changed", title: "Changed title" };
let pages = [
  shopifyPage([nodes[0], nodes[1], changed], true, endCursor),
  shopifyPage([changed, nodes[2]], true, middleEndCursor),
  shopifyPage([nodes[3], nodes[2]], false, "unused-final-cursor"),
];
let responses = pages;
let requests = [];
let clients = 0;
mock.module("../../src/lib/storefront/shopify/client.ts", () => ({
  createShopifyReadClient: () => {
    clients += 1;
    return {
      graphql: async (_query, { variables }) => {
        let response = responses[requests.length];
        requests.push(variables);
        if (response instanceof Error) {
          throw response;
        }
        return response;
      },
    };
  },
}));

let { createWeaverseNextServerClient } = await import(
  "@weaverse/hydrogen/next/server"
);
let { WeaverseNextRootProvider } = await import("@weaverse/hydrogen/next");
let { WEAVERSE_SERVER_COMPONENTS } = await import(
  "../../src/lib/weaverse/server-components.ts"
);
let { themeSchema } = await import("../../src/lib/weaverse/theme-schema.ts");
let { WeaversePage } = await import("../../src/lib/weaverse/page.tsx");
let { schema } = await import(
  "../../src/sections/collection-directory/schema.ts"
);

let page = { id: "list", type: "COLLECTION_LIST", handle: "", locale: "en-US" };
assert.equal(schema.enabled({ page, group: "body" }), true);
assert.equal(schema.enabled({ page, group: "header" }), false);
assert.equal(schema.enabled({ page, group: "footer" }), false);
for (let type of ["INDEX", "COLLECTION", "ALL_PRODUCTS"]) {
  assert.equal(
    schema.enabled({ page: { ...page, type }, group: "body" }),
    false,
  );
}
assert.equal(schema.limit, 1);
assert.equal(schema.childTypes, undefined);
assert.deepEqual(schema.presets, {
  contentWidth: "fixed",
  verticalPadding: "design-default",
});
assert.equal(schema.settings[0].inputs[0].defaultValue, "fixed");
assert.equal(schema.settings[0].inputs[1].defaultValue, "design-default");

let projectId = "test-project";
let previewQuery = { isPreviewMode: "true", sectionType: schema.type };
let previewClient = createWeaverseNextServerClient({
  projectId,
  components: WEAVERSE_SERVER_COMPONENTS,
  requestContext: {
    pathname: "/",
    pageType: "INDEX",
    searchParams: new URLSearchParams(previewQuery),
  },
});
let preview = await previewClient.loadPage({ type: "INDEX" });
let item = preview?.page?.items.find(({ type }) => type === schema.type);
assert.ok(item);
assert.deepEqual(item.data, schema.presets);
assert.deepEqual(item.children, []);

function render(element, merchantOverrides) {
  return renderToStaticMarkup(
    createElement(
      WeaverseNextRootProvider,
      { themeSchema, merchantOverrides },
      element,
    ),
  );
}

let html = render(createElement(WeaversePage, { data: preview, projectId }));
assert.ok(html.includes(`data-wv-id="${item.id}"`));
assert.match(html, /data-wv-type="collection-directory"/);
assert.match(html, /class="soundx-collection-directory"/);
assert.match(html, /Collection data is available on the collections page/);
assert.doesNotMatch(html, /<img|<button\b|soundx-collection-directory__grid/);

let authored = {
  page: {
    id: "list",
    rootId: "root",
    items: [
      {
        id: "root",
        type: "main",
        data: { dataContext: { route: "collections" } },
        children: [{ id: "directory" }],
      },
      {
        id: "directory",
        type: schema.type,
        data: { verticalPadding: "small" },
      },
    ],
  },
};
let composition = authored;
let weaverseQuery;
mock.module("../../src/lib/weaverse/server.ts", () => ({
  weaverseProjectId: () => projectId,
  loadWeaversePage: async ({ type, pathname, searchParams }) => {
    assert.equal(type, "COLLECTION_LIST");
    assert.equal(pathname, "/collections");
    weaverseQuery = searchParams;
    return composition;
  },
}));
let { default: CollectionsPage } = await import(
  "../../src/app/collections/page.tsx"
);

function route(query = {}) {
  requests.length = 0;
  clients = 0;
  let tree = CollectionsPage({
    searchParams: Promise.resolve(query),
  });
  let child = tree.props.children[1].props.children;
  return child.type(child.props);
}

let shell = CollectionsPage({ searchParams: Promise.resolve({}) });
assert.match(render(shell.props.children[0]), /class="sr-only">Collections/);
assert.match(
  render(shell.props.children[1].props.fallback, {
    collections: { loading: "Chargement des collections…" },
  }),
  /role="status">Chargement des collections/,
);

function assertRequests(expected) {
  assert.equal(clients, 1);
  assert.deepEqual(requests, expected);
}

let expectedRequests = [
  { first: 250 },
  { first: 250, after: endCursor },
  { first: 250, after: middleEndCursor },
];
let firstQuery = { after: ["ignored", "duplicate"] };
let first = await route(firstQuery);
assert.strictEqual(weaverseQuery, firstQuery);
assertRequests(expectedRequests);
assert.deepEqual(first.props.directory, {
  status: "ready",
  tiles: [
    nodes[0],
    {
      ...nodes[1],
      image: { url: nodes[1].image.url, altText: "A collection photo" },
    },
    nodes[2],
    nodes[3],
  ],
});
html = render(first);
assert.match(html, /data-wv-id="root" data-wv-type="main"/);
assert.doesNotMatch(html, /\bdatacontext=/i);
assert.ok(html.includes(longTitle));
assert.match(html, /soundx-collection-directory--small/);
assert.match(
  html,
  /soundx-collection-tile__media bg-surface-subtle" aria-hidden="true"/,
);
assert.equal([...html.matchAll(/<img\b/g)].length, 1);
assert.equal(
  [...html.matchAll(/<ul class="soundx-collection-directory__grid"/g)].length,
  1,
);
assert.deepEqual(
  [...html.matchAll(/href="\/collections\/([^"]+)"/g)].map(
    ([, handle]) => handle,
  ),
  nodes.map(({ handle }) => handle),
);
assert.doesNotMatch(html, /<button\b|href="\/collections\?/);

let publicParams = {
  filter: ["home audio", "TV & video"],
  utm_source: "demo+test",
  locale: "en-US",
};
let secondQuery = {
  ...publicParams,
  ...previewQuery,
  after: endCursor,
  cursor: "legacy",
  isDesignMode: "true",
  __revisionId: "private",
  __weaverseDraftItem: "private",
  isDraftMode: "true",
  weaverseHost: "private",
  weaverseProjectId: "private",
  weaverseVersion: "private",
  _rsc: "internal",
};
let second = await route(secondQuery);
assert.strictEqual(weaverseQuery, secondQuery);
assertRequests(expectedRequests);
assert.deepEqual(second.props.directory, first.props.directory);

for (let query of [{ before: "legacy-before" }, { cursor: endCursor }]) {
  let result = await route(query);
  assert.strictEqual(weaverseQuery, query);
  assertRequests(expectedRequests);
  assert.deepEqual(result.props.directory, first.props.directory);
}

responses = [shopifyPage([], false, null)];
html = render(await route());
assertRequests(expectedRequests.slice(0, 1));
assert.match(html, /No collections available/);
assert.doesNotMatch(html, /<button\b|soundx-collection-directory__grid/);

responses = [shopifyPage([nodes[0], changed], false, null)];
let single = await route();
assertRequests(expectedRequests.slice(0, 1));
assert.deepEqual(single.props.directory, {
  status: "ready",
  tiles: [nodes[0]],
});
html = render(single);
assert.match(html, /soundx-collection-directory__grid/);
assert.doesNotMatch(html, /<button\b|Changed title/);

for (let [failureResponses, expected] of [
  [
    [pages[0], new Error("private failure detail")],
    expectedRequests.slice(0, 2),
  ],
  [
    [
      pages[0],
      { ...pages[1], errors: [{ message: "private failure detail" }] },
    ],
    expectedRequests.slice(0, 2),
  ],
  [
    [pages[0], shopifyPage([nodes[2]], true, null)],
    expectedRequests.slice(0, 2),
  ],
  [
    [pages[0], shopifyPage([nodes[2]], true, "  ")],
    expectedRequests.slice(0, 2),
  ],
  [
    [pages[0], pages[1], shopifyPage([nodes[3]], true, endCursor)],
    expectedRequests,
  ],
]) {
  responses = failureResponses;
  let result = await route();
  assertRequests(expected);
  assert.deepEqual(result.props.directory, { status: "error" });
  html = render(result);
  assert.match(html, /role="alert">Could not load collections/);
  assert.doesNotMatch(
    html,
    /soundx-collection-directory__grid|href="\/collections\/|private failure detail/,
  );
}

responses = pages;
composition = {
  page: { ...authored.page, items: [{ id: "root", type: "main", data: {} }] },
};
assert.doesNotMatch(render(await route()), /soundx-collection-directory/);
composition = null;
await assert.rejects(route(), /TEST_NOT_FOUND/);
