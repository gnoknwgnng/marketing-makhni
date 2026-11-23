import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { DEFAULT_DESCRIPTION, DEFAULT_OG_IMAGE, absoluteUrl, canonicalPath } from "@/seo/site";
import { ROUTES } from "@/seo/routes";

const ROUTE_IMAGES = new Map(ROUTES.map((route) => [route.path, route.image]));

type Props = {
  title: string;
  description?: string;
  /**
   * Site path of the link-preview image. Defaults to the image src/seo/routes.ts
   * gives this path (service, project or post cover), then /og-image.jpg.
   */
  image?: string;
};

/** Updates the tag when it exists (index.html or the prerendered page has it), creates it otherwise. */
function upsertMeta(attr: "name" | "property", key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", value);
}

function upsertCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.rel = "canonical";
    document.head.appendChild(el);
  }
  el.href = href;
}

/**
 * Sets the page title and keeps the description, canonical, Open Graph and
 * Twitter tags in sync with the current page. The same values are written into
 * each route's HTML at build time (scripts/prerender-head.mjs), so crawlers and
 * link previews see them without running JS; this keeps them right during
 * client-side navigation. Tags are updated in place rather than rendered as
 * React 19 hoisted tags, so the prerendered ones are never duplicated.
 */
export default function PageMeta({ title, description = DEFAULT_DESCRIPTION, image }: Props) {
  const { pathname } = useLocation();
  const path = canonicalPath(pathname);
  const url = absoluteUrl(path);
  const imageUrl = absoluteUrl(image ?? ROUTE_IMAGES.get(path) ?? DEFAULT_OG_IMAGE);

  useEffect(() => {
    upsertMeta("name", "description", description);
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:url", url);
    upsertMeta("property", "og:image", imageUrl);
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);
    upsertMeta("name", "twitter:image", imageUrl);
    upsertCanonical(url);
  }, [title, description, url, imageUrl]);

  return <title>{title}</title>;
}
