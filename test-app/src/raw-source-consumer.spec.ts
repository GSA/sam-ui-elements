import { spawnSync } from "node:child_process";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

it("compiles representative public raw-source components with Angular AOT", () => {
  const workspace = resolve(dirname(fileURLToPath(import.meta.url)), "..");
  const result = spawnSync(
    process.execPath,
    [
      "node_modules/@angular/compiler-cli/bundles/src/bin/ngc.js",
      "-p",
      "compile-fixtures/tsconfig.json",
    ],
    { cwd: workspace, encoding: "utf8", timeout: 25_000 }
  );

  expect(result.error).toBeUndefined();
  expect(result.status, result.stdout + result.stderr).toBe(0);
}, 30_000);
