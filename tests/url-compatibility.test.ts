import { execFileSync } from "node:child_process";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

test("Storefront URLs and client galleries work without the static URL parser", () => {
  execFileSync(process.execPath, [
    fileURLToPath(
      new URL("./fixtures/url-without-static-parse.mjs", import.meta.url),
    ),
  ]);
});
