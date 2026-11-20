// Site-wide contact details and social profiles, used by the footer, sidebar,
// About page and Contact page.

/**
 * Social profile links. A platform with an empty link is hidden everywhere on
 * the site, so paste the profile address here to make its button appear.
 */
export const SOCIAL_URLS: Record<string, string> = {
    instagram: "https://www.instagram.com/marketing_makhni/",
    linkedin: "",
    facebook: "",
    x: "",
    youtube: "",
};

/** Profile link for a platform label such as "Instagram" or "LinkedIn"; "" when not set. */
export const socialUrl = (label: string) => SOCIAL_URLS[label.toLowerCase()] ?? "";

/** Props for a link that opens in a new tab. */
export const EXTERNAL_LINK = { target: "_blank", rel: "noopener noreferrer" } as const;
