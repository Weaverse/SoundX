import { execFileSync } from "node:child_process";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

test("Collection Hero renders authored content, Shopify data, and SDK preview", () => {
  execFileSync(
    process.execPath,
    [fileURLToPath(new URL("./fixtures/collection-hero.mjs", import.meta.url))],
    { stdio: "pipe" },
  );
});
