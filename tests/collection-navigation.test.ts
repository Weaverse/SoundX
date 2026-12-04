import { execFileSync } from "node:child_process";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

test("Collection Navigation loads when needed and renders through the real SDK", () => {
  execFileSync(
    process.execPath,
    [
      fileURLToPath(
        new URL("./fixtures/collection-navigation.mjs", import.meta.url),
      ),
    ],
    { stdio: "pipe" },
  );
});
