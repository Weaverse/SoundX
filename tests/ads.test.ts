import { execFileSync } from "node:child_process";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

test("Ads SDK presets, collection links, and revalidation", () => {
  execFileSync(
    process.execPath,
    [fileURLToPath(new URL("./fixtures/ads.mjs", import.meta.url))],
    { stdio: "pipe" },
  );
});
