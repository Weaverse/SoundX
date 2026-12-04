import { execFileSync } from "node:child_process";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

test("Search matches literal Shopify titles and preserves the canonical Weaverse composition across states", () => {
  execFileSync(
    process.execPath,
    [fileURLToPath(new URL("./fixtures/search-results.mjs", import.meta.url))],
    { stdio: "inherit" },
  );
});
