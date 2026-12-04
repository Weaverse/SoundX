import { execFileSync } from "node:child_process";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

test("Main Collection renders authored SDK blocks on both catalog routes", () => {
  execFileSync(
    process.execPath,
    [fileURLToPath(new URL("./fixtures/main-collection.mjs", import.meta.url))],
    { stdio: "pipe" },
  );
});
