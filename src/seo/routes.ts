// Every indexable route with the head it should have. Used by the build-time
// prerender (scripts/prerender-head.mjs) to write dist/<path>/index.html and
// dist/sitemap.xml, so link previews and crawlers see the right title without JS.
//
// Static page strings must match what each page passes to <PageMeta>; detail
// pages are generated from the same data and formulas the pages use.

import { SERVICES, serviceLink } from "@/data/services";
import { BLOG_POSTS, blogLink } from "@/data/blog";
import { PORTFOLIO_ITEMS, categoryLabel, projectLink, projectName } from "@/data/portfolio";
import { CONTACT_EMAIL } from "@/data/site";
import { DEFAULT_OG_IMAGE } from "@/seo/site";

export type RouteMeta = {
    path: string;
    title: string;
    description: string;
    /** Site path of the link-preview image; defaults to DEFAULT_OG_IMAGE. */
    image?: string;
    /** og:type, "website" unless set. */
    type?: "website" | "article";
};

const STATIC_ROUTES: RouteMeta[] = [
    {
        path: "/",
        title: "Marketing Makhni - Creative Marketing Agency",
        description:
            "Marketing Makhni is a full-service marketing and PR agency in Noida. Your Brand, Our Flavours: brand identity, content, campaigns, PR and growth for founders and brands.",
    },
    {
        path: "/about",
        title: "About Us - Marketing Makhni",
        description:
            "Meet the chefs behind Marketing Makhni, the marketing and PR agency started in 2024 in Delhi NCR. Your Brand, Our Flavours.",
    },
    {
        path: "/services",
        title: "Services - Marketing Makhni",
        description:
            "Brand identity and packaging, creative production, websites and landing pages, social media and ads that bring leads, events, PR and founder LinkedIn, from Marketing Makhni, a full-service marketing and PR agency in Noida.",
    },
    {
        path: "/portfolio",
        title: "Portfolio - Marketing Makhni",
        description:
            "Fresh out of the Marketing Makhni kitchen: branding, packaging, a landing page, reels, posters and on-ground work for Silk Tea, Headshot, Trip Trip, Inclusif and more.",
    },
    {
        path: "/blogs",
        title: "Makhni Bites - Marketing Makhni",
        description:
            "Makhni Bites: marketing lessons from everyday India, brand breakdowns and founder notes from the Marketing Makhni kitchen.",
    },
    {
        path: "/contact",
        title: "Contact Us - Marketing Makhni",
        description: `Book a free consultation with Marketing Makhni, a marketing and PR agency in Noida. Email ${CONTACT_EMAIL} or DM "MAKHNI" on LinkedIn.`,
    },
    {
        path: "/careers",
        title: "Careers - Marketing Makhni",
        description:
            "Join the kitchen at Marketing Makhni. We hire for mindset, not paperwork. No open roles right now: follow us on LinkedIn and Internshala for the next opening.",
    },
];

const serviceRoutes: RouteMeta[] = SERVICES.map((service) => ({
    path: serviceLink(service),
    title: `${service.title} - Marketing Makhni`,
    description: service.short,
    image: service.image,
}));

const blogRoutes: RouteMeta[] = BLOG_POSTS.map((post) => ({
    path: blogLink(post),
    title: `${post.title} - Marketing Makhni`,
    description: post.excerpt,
    image: post.image,
    type: "article",
}));

const portfolioRoutes: RouteMeta[] = PORTFOLIO_ITEMS.map((project) => {
    const name = projectName(project);
    const services = project.categories.map(categoryLabel).join(", ");
    return {
        path: projectLink(project),
        title: `${name} - Marketing Makhni`,
        // Same fallback chain as PortfolioDetailPage.
        description:
            project.description ?? project.brief ?? `${name}: ${services || "selected work"} by Marketing Makhni.`,
        image: project.images[0],
    };
});

export const ROUTES: RouteMeta[] = [...STATIC_ROUTES, ...serviceRoutes, ...portfolioRoutes, ...blogRoutes].map(
    (route) => ({ ...route, image: route.image || DEFAULT_OG_IMAGE }),
);
