// Structured data (schema.org JSON-LD) built only from verified facts
// (docs/company-research.md and src/data/site.ts). Deliberately left out: the
// registered office (a residential address that must not be published), the CIN,
// phone numbers, client/brand counts and ratings.

import { AUTHORS, SHOW_POST_DATES, type BlogPost, blogLink } from "@/data/blog";
import { CONTACT_EMAIL, FOUNDED_YEAR, MOTTO, SOCIAL_URLS } from "@/data/site";
import { DEFAULT_DESCRIPTION, DEFAULT_OG_IMAGE, LOGO_PATH, SITE_NAME, SITE_URL, absoluteUrl } from "@/seo/site";

const ORG_ID = `${SITE_URL}/#organization`;

/** Founders as listed in docs/company-research.md, with their LinkedIn profiles. */
const FOUNDERS = ["Samir Passi", "Kanan Gangwar"];

export function organizationJsonLd() {
    return {
        "@context": "https://schema.org",
        "@type": ["Organization", "ProfessionalService"],
        "@id": ORG_ID,
        name: SITE_NAME,
        url: SITE_URL,
        logo: absoluteUrl(LOGO_PATH),
        image: absoluteUrl(DEFAULT_OG_IMAGE),
        slogan: MOTTO,
        description: DEFAULT_DESCRIPTION,
        foundingDate: String(FOUNDED_YEAR),
        email: CONTACT_EMAIL,
        // The public co-working office used on the site, not the registered office.
        address: {
            "@type": "PostalAddress",
            streetAddress: "SupremeWork Co-working Space, Spring Meadows Business Park, Sector 63",
            addressLocality: "Noida",
            addressRegion: "Uttar Pradesh",
            addressCountry: "IN",
        },
        founder: FOUNDERS.map((name) => ({
            "@type": "Person",
            name,
            ...(AUTHORS[name]?.linkedin ? { sameAs: [AUTHORS[name].linkedin] } : {}),
        })),
        sameAs: Object.values(SOCIAL_URLS).filter(Boolean),
    };
}

export function blogPostingJsonLd(post: BlogPost) {
    const url = absoluteUrl(blogLink(post));
    const author = AUTHORS[post.author];
    const isPerson = Boolean(author) && post.author !== "Team Marketing Makhni";
    return {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: post.title,
        description: post.excerpt,
        image: absoluteUrl(post.image),
        url,
        mainEntityOfPage: url,
        // Post dates are placeholders until SHOW_POST_DATES is turned on in src/data/blog.ts.
        ...(SHOW_POST_DATES && post.date ? { datePublished: post.date } : {}),
        author: isPerson
            ? { "@type": "Person", name: post.author, ...(author?.linkedin ? { url: author.linkedin } : {}) }
            : { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
        publisher: { "@type": "Organization", "@id": ORG_ID, name: SITE_NAME, logo: absoluteUrl(LOGO_PATH) },
    };
}

/** Serialises JSON-LD for an inline <script>, escaping "<" so text can never close the tag. */
export const serializeJsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, "\u003c");
