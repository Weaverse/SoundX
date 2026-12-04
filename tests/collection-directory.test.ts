import { execFileSync } from "node:child_process";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

test("Collection directory SDK preview, route data, and authored composition", () => {
  execFileSync(
    process.execPath,
    [
      fileURLToPath(
        new URL("./fixtures/collection-directory.mjs", import.meta.url),
      ),
    ],
    { stdio: "pipe" },
  );
});
