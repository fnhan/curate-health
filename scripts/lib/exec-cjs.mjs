/**
 * Runs one of the CommonJS scripts in this directory under `sanity exec`, so
 * it can use the Sanity CLI's own login when .env.local is not on the machine.
 *
 *   npx sanity exec scripts/lib/exec-cjs.mjs --with-user-token -- <script> [args]
 *
 * `sanity exec` loads its script as an ES module and refuses a file that
 * calls require(), so it cannot run the scripts directly. This wrapper is an
 * ES module that require()s the script instead. Only a script that supports
 * `--cli`, and so asks `sanity/cli` for its client, gets the CLI login; the
 * rest still read .env.local through lib/sanity-cli.js.
 */
import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(import.meta.url);
const [script, ...rest] = process.argv.slice(2);
if (!script) {
  console.error("Usage: npx sanity exec scripts/lib/exec-cjs.mjs --with-user-token -- <script> [args]");
  process.exit(1);
}
process.argv = [process.argv[0], path.resolve(script), ...rest, "--cli"];
require(path.resolve(script));
