import { mock } from "bun:test";
import assert from "node:assert/strict";

// Each case runs in its own process so SDK/Next mocks cannot leak into other tests.
let scenario = process.argv[2];
let routeCase = scenario.startsWith("route-");
let mode = routeCase ? scenario.slice("route-".length) : scenario;
let headerCalls = 0;
let clientCalls = 0;
let loadCalls = 0;
let connected = false;
let payload = { page: { id: "test-page", items: [] } };

for (let key of [
  "WEAVERSE_PROJECT_ID",
  "WEAVERSE_HOST",
  "WEAVERSE_PUBLIC_API_BASE",
  "PUBLIC_STORE_DOMAIN",
  "PUBLIC_STOREFRONT_API_TOKEN",
]) {
  process.env[key] = "";
}
process.env.WEAVERSE_PROJECT_ID =
  mode === "unconfigured" ? "   " : "test-project";
process.env.PRIVATE_STOREFRONT_API_TOKEN = "synthetic-private-token";

mock.module("server-only", () => ({}));
let navigation = await import("next/navigation");
mock.module("next/navigation", () => ({
  ...navigation,
  notFound: () => {
    throw new Error("TEST_NOT_FOUND");
  },
}));
mock.module("next/server", () => ({
  connection: async () => {
    connected = true;
  },
}));
mock.module("next/headers", () => ({
  headers: async () => {
    headerCalls++;
    if (mode === "headers-error") throw new Error("Synthetic headers failure");
    return new Headers({ host: "shop.example", "x-forwarded-proto": "https" });
  },
}));
mock.module("@weaverse/hydrogen/next/server", () => ({
  createWeaverseNextServerClient: (options) => {
    clientCalls++;
    assert.equal(options.projectId, "test-project");
    assert.equal(options.env.WEAVERSE_PROJECT_ID, "test-project");
    assert.equal(
      Object.hasOwn(options.env, "PRIVATE_STOREFRONT_API_TOKEN"),
      false,
    );
    assert.equal(
      options.requestContext.url,
      routeCase
        ? "https://shop.example/?color=black&color=white"
        : "https://shop.example/products/headphones?color=black&color=white",
    );
    assert.equal(
      options.requestContext.handle,
      routeCase ? undefined : "headphones",
    );
    assert.deepEqual(
      options.components.map((entry) => entry.schema.type),
      [
        "main",
        "text-block",
        "image-banner",
        "discover-brands",
        "brand-logo",
        "collection-list",
        "collection-list-item",
        "collection",
        "collection-tab",
        "video",
        "comparison",
        "comparison-product",
        "comparison-row",
        "content-grid",
        "content-grid-item",
        "image-hotspot",
        "image-hotspot-item",
        "image-with-text",
        "image-with-text-story",
        "accordion",
        "accordion-item",
        "articles",
        "article-item",
        "highlight",
        "highlight-technology",
        "highlight-benefit",
        "slideshow",
        "slideshow-slide",
        "featured-product",
        "featured-product-image",
        "featured-product-spec-group",
        "featured-product-spec-row",
      ],
    );
    for (let [type, loader] of [
      ["collection", loadCollection],
      ["collection-tab", loadCollectionTab],
      ["comparison", loadComparison],
      ["comparison-product", loadComparisonProduct],
      ["image-hotspot-item", loadImageHotspotItem],
      ["article-item", loadArticleItem],
      ["featured-product", loadFeaturedProduct],
    ]) {
      let entry = options.components.find(
        (component) => component.schema.type === type,
      );
      assert.equal(entry.loader, loader);
      assert.equal(entry.default(), null);
    }
    if (mode === "client-error") throw new Error("Synthetic client failure");
    return {
      loadPage: async (input) => {
        if (routeCase)
          assert.ok(
            connected,
            "Homepage must wait for a request before running loaders",
          );
        loadCalls++;
        assert.deepEqual(input, {
          type: routeCase ? "INDEX" : "PRODUCT",
          handle: routeCase ? undefined : "headphones",
          cache: {
            revalidate: 60,
            tags: ["weaverse:page"],
          },
        });
        if (mode === "load-error") throw new Error("Synthetic fetch failure");
        if (mode === "missing") return null;
        if (mode === "fallback-page") {
          return { page: { id: "fallback_page_test", items: [] } };
        }
        if (mode === "undefined") return undefined;
        return payload;
      },
    };
  },
}));

let { loadCollection, loadCollectionTab } = await import(
  "../../src/sections/collection/loader.ts"
);
let { loadComparison, loadComparisonProduct } = await import(
  "../../src/sections/comparison/loader.ts"
);
let { loadImageHotspotItem } = await import(
  "../../src/sections/image-hotspot/loader.ts"
);
let { loadArticleItem } = await import("../../src/sections/articles/loader.ts");
let { loadFeaturedProduct } = await import(
  "../../src/sections/featured-product/loader.ts"
);
let { loadWeaversePage } = await import("../../src/lib/weaverse/server.ts");
if (routeCase) {
  let { default: HomePage } = await import("../../src/app/page.tsx");
  let { WeaversePage } = await import("../../src/lib/weaverse/page.tsx");
  let element = HomePage({
    searchParams: Promise.resolve({ color: ["black", "white"] }),
  });
  let child = element.props.children;
  if (mode === "success") {
    let result = await child.type(child.props);
    assert.equal(result.type, WeaversePage);
    assert.equal(result.props.data, payload);
    assert.equal(result.props.projectId, "test-project");
    assert.equal(loadCalls, 1);
  } else {
    await assert.rejects(() => child.type(child.props), /TEST_NOT_FOUND/);
    assert.equal(loadCalls, mode === "unconfigured" ? 0 : 1);
  }
  process.exit(0);
}
let data = await loadWeaversePage({
  type: "PRODUCT",
  handle: "headphones",
  pathname: "/products/headphones",
  searchParams: { color: ["black", "white"] },
});

assert.equal(data, scenario === "success" ? payload : null);
assert.equal(headerCalls, scenario === "unconfigured" ? 0 : 1);
assert.equal(
  clientCalls,
  ["unconfigured", "headers-error"].includes(scenario) ? 0 : 1,
);
assert.equal(
  loadCalls,
  ["unconfigured", "headers-error", "client-error"].includes(scenario) ? 0 : 1,
);
