// Build step that runs after `vite build`.
//
// The site is a single-page app, so every URL used to get the home page's <head>.
// Link previews (WhatsApp, LinkedIn, Facebook, X) and many crawlers never run JS,
// so for each route in src/seo/routes.ts this writes dist/<path>/index.html: a copy
// of dist/index.html whose <title>, description, canonical, Open Graph and Twitter
// tags belong to that page. Only the <head> is changed; the body stays the empty
// SPA shell. It also writes dist/sitemap.xml and adds the Sitemap line to
// dist/robots.txt.
//
// The site address comes from VITE_SITE_URL (default in src/seo/site.ts).

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

const root = fileURLToPath(new URL("..", import.meta.url));
// Same folder vite build wrote to: dist/, or the one given as --outDir <dir>.
const outDirFlag = process.argv.indexOf("--outDir");
const dist = outDirFlag > -1 ? resolve(process.argv[outDirFlag + 1]) : join(root, "dist");

/** Loads the TS route table through Vite so the "@/" alias, JSON imports and env vars work. */
async function loadRoutes() {
    const server = await createServer({
        root,
        mode: "production",
        logLevel: "error",
        appType: "custom",
        server: { middlewareMode: true, hmr: false, watch: null },
        optimizeDeps: { noDiscovery: true, include: [] },
    });
    try {
        const { ROUTES } = await server.ssrLoadModule("/src/seo/routes.ts");
        const site = await server.ssrLoadModule("/src/seo/site.ts");
        return { ROUTES, site };
    } finally {
        await server.close();
    }
}

const escapeAttr = (value) =>
    String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const escapeText = (value) => String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Replaces the <meta name|property="key"> tag (which may span lines), or adds it before </head>. */
function setMeta(html, attr, key, value) {
    const tag = `<meta ${attr}="${key}" content="${escapeAttr(value)}" />`;
    const pattern = new RegExp(`<meta\\b[^>]*\\b${attr}=["']${escapeRegExp(key)}["'][^>]*>`, "i");
    return pattern.test(html) ? html.replace(pattern, () => tag) : html.replace("</head>", () => `  ${tag}\n  </head>`);
}

function removeMeta(html, attr, key) {
    const pattern = new RegExp(`[ \\t]*<meta\\b[^>]*\\b${attr}=["']${escapeRegExp(key)}["'][^>]*>\\r?\\n?`, "gi");
    return html.replace(pattern, "");
}

function setCanonical(html, href) {
    const tag = `<link rel="canonical" href="${escapeAttr(href)}" />`;
    const pattern = /<link\b[^>]*\brel=["']canonical["'][^>]*>/i;
    return pattern.test(html) ? html.replace(pattern, () => tag) : html.replace("</head>", () => `  ${tag}\n  </head>`);
}

/** The hero image is only on the home page, so other pages should not preload it. */
function removeImagePreloads(html) {
    return html.replace(/[ \t]*<link\b[^>]*>\r?\n?/gi, (tag) =>
        /\brel=["']preload["']/i.test(tag) && /\bas=["']image["']/i.test(tag) ? "" : tag,
    );
}

function renderHead(template, route, site) {
    const url = site.absoluteUrl(route.path);
    const image = site.absoluteUrl(route.image || site.DEFAULT_OG_IMAGE);
    let html = template;

    if (!/<title>[\s\S]*?<\/title>/i.test(html)) throw new Error("dist/index.html has no <title>");
    html = html.replace(/<title>[\s\S]*?<\/title>/i, () => `<title>${escapeText(route.title)}</title>`);
    html = setMeta(html, "name", "description", route.description);
    html = setCanonical(html, url);
    html = setMeta(html, "property", "og:type", route.type || "website");
    html = setMeta(html, "property", "og:title", route.title);
    html = setMeta(html, "property", "og:description", route.description);
    html = setMeta(html, "property", "og:url", url);
    html = setMeta(html, "property", "og:image", image);
    if ((route.image || site.DEFAULT_OG_IMAGE) !== site.DEFAULT_OG_IMAGE) {
        // The width/height in index.html describe the default 1200x630 card only.
        html = removeMeta(html, "property", "og:image:width");
        html = removeMeta(html, "property", "og:image:height");
    }
    html = setMeta(html, "name", "twitter:card", "summary_large_image");
    html = setMeta(html, "name", "twitter:title", route.title);
    html = setMeta(html, "name", "twitter:description", route.description);
    html = setMeta(html, "name", "twitter:image", image);
    if (route.path !== "/") html = removeImagePreloads(html);
    return html;
}

function renderSitemap(routes, site) {
    const urls = routes
        .map((route) => `  <url>\n    <loc>${escapeText(site.absoluteUrl(route.path))}</loc>\n  </url>`)
        .join("\n");
    return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

async function main() {
    const { ROUTES, site } = await loadRoutes();
    const template = await readFile(join(dist, "index.html"), "utf8");

    const seen = new Set();
    for (const route of ROUTES) {
        if (seen.has(route.path)) throw new Error(`Duplicate route in src/seo/routes.ts: ${route.path}`);
        seen.add(route.path);
        const file = route.path === "/" ? join(dist, "index.html") : join(dist, ...route.path.split("/"), "index.html");
        await mkdir(dirname(file), { recursive: true });
        await writeFile(file, renderHead(template, route, site));
    }

    await writeFile(join(dist, "sitemap.xml"), renderSitemap(ROUTES, site));

    let robots = "User-agent: *\nAllow: /\n";
    try {
        robots = await readFile(join(dist, "robots.txt"), "utf8");
    } catch {
        // No public/robots.txt: use the default above.
    }
    robots = robots.replace(/^Sitemap:.*\r?\n?/gim, "").replace(/\s*$/, "\n");
    await writeFile(join(dist, "robots.txt"), `${robots}\nSitemap: ${site.SITE_URL}/sitemap.xml\n`);

    console.log(`prerender-head: SITE_URL=${site.SITE_URL}, wrote ${ROUTES.length} pages and sitemap.xml`);
}

main().catch((error) => {
    console.error(error);
    process.exit(1);
});
