// Site-wide contact details and social profiles, used by the footer, sidebar,
// About page and Contact page.

/**
 * Social profile links. A platform with an empty link is hidden everywhere on
 * the site, so paste the profile address here to make its button appear.
 */
export const SOCIAL_URLS: Record<string, string> = {
    instagram: "https://www.instagram.com/marketing_makhni/",
    linkedin: "https://www.linkedin.com/company/marketing-makhni/",
    facebook: "https://www.facebook.com/marketing.makhni",
    // No profile yet, so these stay hidden until a real one is added.
    x: "",
    youtube: "",
};

/** The company motto, used since its earliest posts. */
export const MOTTO = "Your Brand, Our Flavours.";

/** The year the agency started, as shown in the footer and copyright line. */
export const FOUNDED_YEAR = 2024;

/** Profile link for a platform label such as "Instagram" or "LinkedIn"; "" when not set. */
export const socialUrl = (label: string) => SOCIAL_URLS[label.toLowerCase()] ?? "";

/** Props for a link that opens in a new tab. */
export const EXTERNAL_LINK = { target: "_blank", rel: "noopener noreferrer" } as const;

export const CONTACT_EMAIL = "contact@marketingmakhni.com";

/** Ready-made mailto link for CONTACT_EMAIL. */
export const CONTACT_MAILTO = `mailto:${CONTACT_EMAIL}`;

/** Opens the office address in Google Maps. */
export const OFFICE_MAP_URL =
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("SupremeWork Co-working Space, Spring Meadows Business Park, Sector 63, Noida, Uttar Pradesh");
