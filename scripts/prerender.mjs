import fs from "node:fs";
import path from "node:path";
import { render } from "../dist-ssr/entry-server.js";

const indexPath = path.resolve("dist/index.html");
const template = fs.readFileSync(indexPath, "utf8");
const marker = '<div id="root"></div>';

if (!template.includes(marker)) {
  throw new Error(`prerender: could not find ${marker} in dist/index.html`);
}

const html = render();
fs.writeFileSync(indexPath, template.replace(marker, `<div id="root">${html}</div>`));

const kb = (Buffer.byteLength(html) / 1024).toFixed(1);
console.log(`prerendered ${kb} kB of markup into dist/index.html`);
