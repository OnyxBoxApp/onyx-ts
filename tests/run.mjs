// Converts tests/src and compares every byte with tests/want. Then runs one of the results.
import { execFileSync } from "node:child_process"; import fs from "node:fs"; import path from "node:path"; import os from "node:os"; import { fileURLToPath } from "node:url";
const T = path.dirname(fileURLToPath(import.meta.url)), out = fs.mkdtempSync(path.join(os.tmpdir(), "onyx-"));
const run = (...a) => execFileSync(process.execPath, a, { encoding: "utf8" });
console.log(run(path.join(T, "../onyx-ts.mjs"), path.join(T, "src"), "--outDir", out).trim());
const list = (d) => fs.readdirSync(d, { recursive: true }).map(String).filter((f) => fs.statSync(path.join(d, f)).isFile()).sort();
const want = list(path.join(T, "want")); let bad = 0;
if (String(want) !== String(list(out))) { bad++; console.log("WRONG: other files", list(out)); }
for (const f of want) { const ok = fs.readFileSync(path.join(T, "want", f)).equals(fs.readFileSync(path.join(out, f))); if (!ok) bad++; console.log(ok ? "ok" : "WRONG", f); }
const said = run(path.join(out, "basics.js")).trim(), ok = said === "snake 1 6 Green 🖤"; if (!ok) bad++; console.log(ok ? "ok" : "WRONG", "it runs:", said);
process.exitCode = bad ? 1 : 0;
