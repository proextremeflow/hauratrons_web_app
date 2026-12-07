// Copies the static assets next to the standalone server so that
// `node .next/standalone/server.js` serves a complete site. Runs after
// `next build` (postbuild). The Docker image does the same copy explicitly.
import { cpSync, existsSync } from "node:fs";
import { join } from "node:path";

const standalone = join(".next", "standalone");
if (!existsSync(standalone)) {
  console.error("prepare-standalone: .next/standalone not found, did `next build` run?");
  process.exit(1);
}

cpSync(join(".next", "static"), join(standalone, ".next", "static"), { recursive: true });
if (existsSync("public")) {
  cpSync("public", join(standalone, "public"), { recursive: true });
}
console.log("prepare-standalone: static assets copied to .next/standalone");
