#!/usr/bin/env node
/**
 * Bundle an ideas board into one HTML file, with its sketches and screenshots inside.
 * A preview pane or a sent file cannot load the files next to it, so an unbundled board shows blank frames there.
 *
 *   node bundle-board.mjs <board.html> [out.html]   (default out: <board>-single.html)
 *
 * Exits 1 and writes nothing when a local file is missing.
 */
import { existsSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, extname, resolve } from "node:path";

const MIME = { ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".gif": "image/gif", ".avif": "image/avif", ".svg": "image/svg+xml", ".woff": "font/woff", ".woff2": "font/woff2", ".ttf": "font/ttf", ".otf": "font/otf" };
// The template also names this tag inside its header comment, so match only a tag that starts a line.
const BOARD = /^(<script id="board" type="application\/json">)([\s\S]*?)(<\/script>)/m;

const [input, output = input?.replace(/\.html?$/i, "") + "-single.html"] = process.argv.slice(2);
if (!input || !existsSync(input)) {
  console.error("Usage: node bundle-board.mjs <board.html> [out.html]");
  process.exit(1);
}

const problems = new Set();
const remote = new Set();

/** Absolute path of a local reference, or null when it is remote, inline or missing. */
function local(ref, dir) {
  if (/^(data:|blob:|#|about:)/i.test(ref)) return null;
  if (/^([a-z][a-z0-9+.-]*:|\/\/)/i.test(ref)) { remote.add(ref); return null; }
  const file = resolve(dir, decodeURI(ref.replace(/[?#].*$/, "")));
  if (existsSync(file) && statSync(file).isFile()) return file;
  problems.add(`missing file: ${ref} (looked in ${dir})`);
  return null;
}
function dataUri(ref, dir) {
  const file = local(ref, dir);
  if (!file) return ref;
  const mime = MIME[extname(file).toLowerCase()];
  if (!mime) { problems.add(`unsupported file type: ${ref}`); return ref; }
  return `data:${mime};base64,${readFileSync(file).toString("base64")}`;
}
const attr = (tag, name) => tag.match(new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, "i"))?.slice(1).find((v) => v !== undefined);
const inlineCss = (css, dir) => css.replace(/url\(\s*(["']?)([^"')]+)\1\s*\)/g, (_, _q, ref) => `url("${dataUri(ref, dir)}")`);

function inlineSketch(file) {
  const dir = dirname(file);
  return readFileSync(file, "utf8")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, (block) => inlineCss(block, dir))
    .replace(/<link\b[^>]*>/gi, (tag) => {
      const css = attr(tag, "rel") === "stylesheet" && attr(tag, "href") && local(attr(tag, "href"), dir);
      return css ? `<style>\n${inlineCss(readFileSync(css, "utf8"), dirname(css))}\n</style>` : tag;
    })
    .replace(/<script\b[^>]*><\/script>/gi, (tag) => {
      const js = attr(tag, "src") && local(attr(tag, "src"), dir);
      if (!js) return tag;
      const open = tag.replace(/<\/script>$/i, "").replace(/\ssrc\s*=\s*("[^"]*"|'[^']*')/i, "");
      return `${open}\n${readFileSync(js, "utf8").replace(/<\/script/gi, "<\\/script")}\n</script>`;
    })
    .replace(/<img\b[^>]*>/gi, (tag) => tag.replace(/(\ssrc\s*=\s*)("([^"]*)"|'([^']*)')/i, (all, head, _v, a, b) => {
      const ref = a ?? b;
      return ref.includes("${") ? all : `${head}"${dataUri(ref, dir)}"`;
    }));
}

const html = readFileSync(input, "utf8");
const found = html.match(BOARD);
if (!found) {
  console.error(`No <script id="board"> block in ${input}`);
  process.exit(1);
}
const board = JSON.parse(found[2]);
const base = dirname(resolve(input));
for (const s of board.sketches || []) {
  const file = local(s.src, base);
  if (file) s.html = inlineSketch(file);
}
for (const r of board.refs || []) if (r.img) r.img = dataUri(r.img, base);

if (problems.size) {
  console.error([...problems].join("\n"));
  process.exit(1);
}
for (const ref of remote) console.warn(`still loads from the network: ${ref}`);
// Escape every "<" so markup inside the JSON can never end or confuse the script block.
const json = JSON.stringify(board).replace(/</g, "\\u003c");
writeFileSync(output, html.replace(BOARD, (_, open, _old, close) => `${open}\n${json}\n${close}`));
console.log(`${output} (${Math.round(statSync(output).size / 1024)} KB)`);
