import { serializeJsonLd } from "@/seo/structuredData";

/** Renders one schema.org JSON-LD block. */
export default function JsonLd({ data }: { data: unknown }) {
    return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}
