import JsonLd from "@/seo/JsonLd";
import { organizationJsonLd } from "@/seo/structuredData";

const DATA = organizationJsonLd();

/** Organization / ProfessionalService structured data, rendered once in App. */
export default function OrganizationJsonLd() {
    return <JsonLd data={DATA} />;
}
