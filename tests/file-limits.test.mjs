// AI Liber — încărcarea fișierelor text: tăiere la 200 000 de caractere, refuz peste 25 MB, text normal neschimbat.
// Rulare: PW_ROOT=<dir cu playwright> node tests/file-limits.test.mjs
import {createRequire} from "module"; import {fileURLToPath} from "url"; import path from "path";
const require = createRequire(process.env.PW_ROOT || import.meta.url); const {chromium} = require("playwright");
const URL_ = "file://" + path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../index.html");
let pass = 0, fail = 0; const ok = (c, m, x) => { if (c) { pass++; console.log("  ok  " + m); } else { fail++; console.log("FAIL  " + m + (x !== undefined ? "  -> " + JSON.stringify(x) : "")); } };
const browser = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined});
const ctx = await browser.newContext({bypassCSP: true}); await ctx.route(/^https?:/, r => r.abort());
const p = await ctx.newPage(); const errs = []; p.on("pageerror", e => errs.push(String(e)));
await p.goto(URL_); await p.waitForSelector("#file-inp", {state: "attached"});
const up = async (name, buf) => { await p.evaluate(() => { document.getElementById("cta").value = ""; }); await p.setInputFiles("#file-inp", {name, mimeType: "text/plain", buffer: buf}); await p.waitForTimeout(500); return p.evaluate(() => document.getElementById("cta").value); };
let v = await up("small.txt", Buffer.from("hello world"));
ok(v.includes("small.txt") && v.endsWith("hello world"), "fișier mic inserat întreg", v.slice(0, 60));
v = await up("big.txt", Buffer.from("a".repeat(300000)));
ok(v.length < 200100 && v.endsWith("[…]"), "text lung tăiat", v.length);
v = await up("huge.txt", Buffer.alloc(26 * 1024 * 1024, 97));
ok(v === "", "fișier > 25 MB refuzat");
ok(errs.length === 0, "fără erori JS", errs);
await browser.close(); console.log(`\n${pass} reușite, ${fail} eșuate`); process.exit(fail ? 1 : 0);
