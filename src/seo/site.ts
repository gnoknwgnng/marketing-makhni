// Site-wide SEO settings shared by the pages (PageMeta, JSON-LD) and the
// build-time prerender step (scripts/prerender-head.mjs).

/**
 * Public address of the site, without a trailing slash. The final domain is not
 * decided yet, so set VITE_SITE_URL (in Vercel's project settings or a .env file)
 * once it is; canonicals, og:url, og:image, the sitemap and JSON-LD all follow it.
 */
export const SITE_URL = (
    (import.meta.env?.VITE_SITE_URL as string | undefined) || "https://marketing-makhni-ten.vercel.app"
).replace(/\/+$/, "");

export const SITE_NAME = "Marketing Makhni";

/** Description used when a page does not pass its own. */
export const DEFAULT_DESCRIPTION =
    "Marketing Makhni is a full-service marketing and PR agency in Noida, founded in 2024. Your Brand, Our Flavours. Campaigns, content and PR that don't just trend, they stay.";

/** Link-preview image used when a page has no image of its own (1200x630). */
export const DEFAULT_OG_IMAGE = "/og-image.jpg";

/** Square logo used in structured data. */
export const LOGO_PATH = "/assets/imgs/MM square.png";

/** Turns a site path ("/blogs/x", "/assets/a b.png") into an absolute, encoded URL. */
export const absoluteUrl = (path: string) => (/^https?:\/\//.test(path) ? path : `${SITE_URL}${encodeURI(path)}`);

/** Canonical path: no query, no hash, no trailing slash (except the home page). */
export const canonicalPath = (pathname: string) => {
    const clean = pathname.split(/[?#]/)[0].replace(/\/+$/, "");
    return clean === "" ? "/" : clean;
};
