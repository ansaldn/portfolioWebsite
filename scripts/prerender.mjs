// Writes a static HTML file for every page after `vite build`, so search
// engines and link previews (LinkedIn, Slack, email clients) see each page's
// own title, description and content without running JavaScript.
//
// Output, next to the client build in dist/:
//   index.html, clients/index.html, services/index.html, …  one per page
//   404.html      served by CloudFront for unknown paths (with a 404 status)
//   sitemap.xml, robots.txt
//   routes.txt    page paths, used by the deploy workflow (not uploaded)

import { readFile, writeFile, mkdir, rm } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const ssrDir = join(root, "dist-ssr");

const { render, pages, notFoundMeta, SITE_URL } = await import(
  pathToFileURL(join(ssrDir, "entry-server.js")).href
);

const template = await readFile(join(dist, "index.html"), "utf8");

const escapeAttr = (s) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const escapeText = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

function replaceOnce(html, pattern, replacement, label) {
  const found = typeof pattern === "string" ? html.includes(pattern) : pattern.test(html);
  if (!found) throw new Error(`prerender: ${label} not found in index.html`);
  // A function replacement, so "$" in page content is never treated as a
  // replacement pattern.
  return html.replace(pattern, () => replacement);
}

function pageHtml(meta, body) {
  const url = SITE_URL + (meta.path === "/" ? "/" : meta.path);
  let html = template;
  html = replaceOnce(html, /<title>[\s\S]*?<\/title>/, `<title>${escapeText(meta.title)}</title>`, "title");
  html = replaceOnce(
    html,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    `<meta name="description" content="${escapeAttr(meta.description)}" />`,
    "description",
  );
  html = replaceOnce(html, /<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${escapeAttr(meta.title)}" />`, "og:title");
  html = replaceOnce(html, /<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${escapeAttr(meta.description)}" />`, "og:description");
  html = replaceOnce(html, /<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`, "og:url");
  html = replaceOnce(html, /<link rel="canonical" href="[^"]*" \/>/, meta.noindex ? "" : `<link rel="canonical" href="${url}" />`, "canonical");
  if (meta.noindex) {
    html = html.replace("</title>", () => `</title>\n    <meta name="robots" content="noindex" />`);
  }
  html = replaceOnce(html, '<div id="root"></div>', `<div id="root">${body}</div>`, "root div");
  return html;
}

const routes = [];
for (const meta of pages) {
  const html = pageHtml(meta, render(meta.path));
  const file = meta.path === "/" ? join(dist, "index.html") : join(dist, meta.path.slice(1), "index.html");
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
  if (meta.path !== "/") routes.push(meta.path.slice(1));
  console.log(`prerendered ${meta.path}`);
}

await writeFile(join(dist, "404.html"), pageHtml(notFoundMeta, render("/this-page-does-not-exist")));
console.log("prerendered 404.html");

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .filter((p) => !p.noindex)
  .map((p) => `  <url><loc>${SITE_URL}${p.path === "/" ? "/" : p.path}</loc><lastmod>${today}</lastmod></url>`)
  .join("\n")}
</urlset>
`;
await writeFile(join(dist, "sitemap.xml"), sitemap);
await writeFile(
  join(dist, "robots.txt"),
  `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
);
await writeFile(join(dist, "routes.txt"), routes.join("\n") + "\n");

await rm(ssrDir, { recursive: true, force: true });
console.log(`wrote sitemap.xml, robots.txt and ${routes.length} routes`);
