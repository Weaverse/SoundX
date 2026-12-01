import assert from "node:assert/strict";
import { mock } from "bun:test";

mock.module("server-only", () => ({}));

let { WEAVERSE_SERVER_COMPONENTS } = await import(
  "../../src/lib/weaverse/server-components.ts"
);
let { loadComparison, loadComparisonProduct } = await import(
  "../../src/sections/comparison/loader.ts"
);

for (let [type, loader] of [
  ["comparison", loadComparison],
  ["comparison--product", loadComparisonProduct],
  ["comparison-product", loadComparisonProduct],
]) {
  let entry = WEAVERSE_SERVER_COMPONENTS.find(
    ({ schema }) => schema.type === type,
  );
  assert.equal(entry?.loader, loader);
}
