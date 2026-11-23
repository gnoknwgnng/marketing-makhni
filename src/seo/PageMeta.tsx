import { useEffect } from "react";

type Props = {
  title: string;
  description?: string;
};

const DEFAULT_DESCRIPTION =
  "Marketing Makhni is a full-service marketing and PR agency in Noida, founded in 2024. Your Brand, Our Flavours. Campaigns, content and PR that don't just trend, they stay.";

/**
 * Sets the page title and keeps the description tags in index.html in sync,
 * so each page has its own summary instead of a second, duplicate tag.
 */
export default function PageMeta({ title, description = DEFAULT_DESCRIPTION }: Props) {
  useEffect(() => {
    const set = (selector: string, value: string) =>
      document.querySelector<HTMLMetaElement>(selector)?.setAttribute("content", value);
    set('meta[name="description"]', description);
    set('meta[property="og:description"]', description);
    set('meta[property="og:title"]', title);
  }, [title, description]);

  return <title>{title}</title>;
}
