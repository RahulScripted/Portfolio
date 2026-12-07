// Writes real HTML for every route into dist/, so crawlers get content without running JS.
import { readFile, writeFile, mkdir, rm } from "fs/promises";
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const serverDir = path.join(root, "dist-server");

const { render, caseStudies } = await import(pathToFileURL(path.join(serverDir, "entry-server.js")).href);

const routes = ["/", "/book-call", "/privacy", "/terms", ...caseStudies.map((c) => `/case-study/${c.id}`)];
const template = await readFile(path.join(dist, "index.html"), "utf8");
const EMPTY_ROOT = '<div id="root"></div>';
if (!template.includes(EMPTY_ROOT)) throw new Error("dist/index.html has no empty #root to fill");

for (const url of routes) {
  const html = await render(url);
  if (!html.trim()) throw new Error(`Empty render for ${url}`);
  const file = url === "/" ? path.join(dist, "index.html") : path.join(dist, url.slice(1), "index.html");
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, template.replace(EMPTY_ROOT, `<div id="root">${html}</div>`));
  console.log(`prerendered ${url} (${Math.round(html.length / 1024)} KB)`);
}

await rm(serverDir, { recursive: true, force: true });
