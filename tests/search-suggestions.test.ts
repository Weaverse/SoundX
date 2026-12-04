import { execFileSync } from "node:child_process";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

test("Search Suggestions uses the Shopify handler, native GET search and vetted links", () => {
  execFileSync(
    process.execPath,
    [
      fileURLToPath(
        new URL("./fixtures/search-suggestions.mjs", import.meta.url),
      ),
    ],
    { stdio: "pipe" },
  );
});
