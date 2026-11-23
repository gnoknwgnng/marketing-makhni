// The six service areas. Each one has its own page at /services/:slug, and the
// list also drives the services bar that slides up when "Services" is hovered.
//
// Every client claim here comes from docs/company-research.md. Keep it that way:
// no invented results, no clients that are not in the research.

export type ServiceUseCase = { title: string; text: string };

export type Service = {
    slug: string;
    num: string;
    title: string;
    /** One line for the hover bar and cards. */
    short: string;
    /** Cover image used on the hover bar and at the top of the service page. */
    image: string;
    intro: string;
    offerings: string[];
    useCases: ServiceUseCase[];
    /**
     * Portfolio project ids (src/data/portfolio.json) shown as example work.
     * Projects with images come first; ones without images show a text tile.
     */
    examples: string[];
};

export const SERVICES: Service[] = [
    {
        slug: "brand-identity-communication",
        num: "01",
        title: "Brand Identity & Communication",
        short: "Find your flavour: positioning, identity, packaging and voice.",
        image: "/assets/imgs/portfolio/p07.webp",
        intro:
            "A strong brand is more than a name, a logo or a visual identity. Most brands don't have a marketing problem. They have a clarity problem. So we start there: what you stand for and who should care. Then we build the look, the packaging and the language around it. The goal? People seeing your brand and saying “yaar, ye brand toh sahi lag raha hai” (roughly: “now this brand feels right”).",
        offerings: [
            "Brand strategy and positioning",
            "Logo and visual identity",
            "Packaging design",
            "Brand language, voice and storytelling",
            "Market, competitor and audience research",
            "Founder and personal branding",
        ],
        useCases: [
            {
                title: "A brand system from scratch",
                text: "For Inclusif we built the whole brand system: identity, packaging, and the language and voice the brand speaks in.",
            },
            {
                title: "A story worth telling",
                text: "Silk Tea got its brand story and visual identity from our kitchen. Headshot, an energy drink, came to us for its branding.",
            },
            {
                title: "One plate or the full thali",
                text: "Pressely, a cold-pressed oil brand, needed a logo, identity and packaging. Trip Trip went all the way, from logo to landing page to lead generation.",
            },
        ],
        examples: ["inclusif-posters", "silk-tea-brand", "headshot-campaign", "trip-trip-landing", "oigs"],
    },
    {
        slug: "creative-direction-production",
        num: "02",
        title: "Creative Direction & Production",
        short: "Campaigns, content, reels and brand films that stop the scroll.",
        image: "/assets/imgs/portfolio/p24.webp",
        intro:
            "Great creative work doesn't happen by simply following trends. It comes from understanding the idea, finding an interesting perspective and bringing it to life in a way that captures attention. We cook up the idea first, then every asset around it: art direction, design, posters, event creatives, reels and brand films. Content made to be saved and shared, not just liked.",
        offerings: [
            "Campaign concepts and art direction",
            "Social media creatives",
            "Reels and short-form content",
            "Brand and campaign films",
            "Event, outdoor and print creatives",
            "Motion design and animation",
            "3D modelling and product rendering",
        ],
        useCases: [
            {
                title: "A film for a state programme",
                text: "For the Government of Uttarakhand's Mukhyamantri Yuva Vidyarthi Manthan, we led the social media strategy and produced the campaign film.",
            },
            {
                title: "Creatives for a beer fest",
                text: "Creatives and on-ground operations (standees, bar counters, interviews) for Panthera (Alcoverse), title sponsor at the Great Indian Beer Fest, Delhi.",
            },
            {
                title: "Motion, imagined and built",
                text: "We didn't just film it: we imagined it, built it and moved it. Scene creation, motion design and parallax animation, crafted by our team.",
            },
            {
                title: "Reels with the right editors",
                text: "Our team plans the idea, the hook and the script, then shoots and edits with trusted freelance video editors where the job needs them.",
            },
        ],
        examples: ["motion-design", "video-production", "product-3d", "outdoor-print", "uttarakhand", "panthera"],
    },
    {
        slug: "digital-design-experiences",
        num: "03",
        title: "Digital Design & Experiences",
        short: "Websites and landing pages with your flavour in them.",
        image: "/assets/imgs/portfolio/p15.webp",
        intro:
            "A brand's digital presence is often where its first impression is formed and its customer relationships begin. We design and build websites and landing pages where UI meets identity and UX meets clarity. The job is simple: make it easy for the right person to take the next step.",
        offerings: [
            "Website design and development",
            "Shopify and e-commerce stores",
            "Landing pages",
            "UI/UX design",
            "Search engine optimisation",
        ],
        useCases: [
            {
                title: "A Shopify store with a story",
                text: "Tradition meets tech: we designed and developed Silk Tea's entire Shopify store, from storytelling visuals to a smooth shopping experience.",
            },
            {
                title: "A website built to convert",
                text: "For Headshot Energy Drink we designed the whole website, from layout to interactions, for easy product discovery and conversion.",
            },
            {
                title: "From logo to landing page",
                text: "For Trip Trip we went from logo to landing page to lead generation.",
            },
            {
                title: "On the menu from day one",
                text: "Web development and SEO were on our very first menu, next to social media, print and branding.",
            },
        ],
        examples: ["headshot-website", "silk-tea-store", "trip-trip-landing"],
    },
    {
        slug: "demand-generation-growth",
        num: "04",
        title: "Demand Generation & Growth",
        short: "Social media and ads that bring leads, not just likes.",
        image: "/assets/imgs/portfolio/p23.webp",
        intro:
            "Growth is not just about reaching more people; it's about reaching the right people, creating demand and turning interest into action. We plan social media that actually gets seen, run ads that bring leads, not just likes, and keep score with clicks, saves, shares and conversations. Plan. Create. Analyse. Improve. Repeat.",
        offerings: [
            "Social media strategy and management",
            "Ads that bring leads",
            "Search engine optimisation",
            "Lead generation",
            "LinkedIn content for founders",
            "Analysis and optimisation",
        ],
        useCases: [
            {
                title: "Social strategy for a state programme",
                text: "For the Government of Uttarakhand's Mukhyamantri Yuva Vidyarthi Manthan, we led the social media strategy and produced the campaign film. The programme drew 2,67,744 student entries, and 140 students were selected.",
            },
            {
                title: "Ads that bring leads, not just likes",
                text: "Ads that bring leads, not just likes: plan, create, analyse, improve and repeat until the numbers move.",
            },
        ],
        examples: ["social-content", "trip-trip-creatives", "uttarakhand"],
    },
    {
        slug: "culture-influence-pr",
        num: "05",
        title: "Culture, Influence & PR",
        short: "Events, collabs, PR and founder voices that get you talked about.",
        image: "/assets/imgs/brand/partnership-handshake.webp",
        intro:
            "Brands become more meaningful when they become part of conversations, communities and culture. We show up on-ground, run collabs and help founders tell their story on LinkedIn.",
        offerings: [
            "Campaigns, content and PR",
            "Influencer and creator collaborations",
            "Collabs and interviews",
            "Event creatives and on-ground operations",
            "Founder LinkedIn ghostwriting and profile management",
            "Startup storytelling",
        ],
        useCases: [
            {
                title: "On the ground at a beer fest",
                text: "Creatives and on-ground operations (standees, bar counters, interviews) for Panthera (Alcoverse), title sponsor at the Great Indian Beer Fest, Delhi.",
            },
            {
                title: "When creators talk, your audience listens",
                text: "We managed a creator collaboration for Resellpur, from influencer sourcing to content strategy and execution.",
            },
            {
                title: "Founders with a voice",
                text: "We ghostwrite founder stories, manage LinkedIn profiles and shape startup storytelling. Don't try to be viral. Try to be trusted.",
            },
        ],
        examples: ["resellpur-creators", "panthera"],
    },
    {
        slug: "commerce-expansion",
        num: "06",
        title: "Commerce & Expansion",
        short: "Storefronts, packaging and marketplace growth.",
        image: "/assets/imgs/portfolio/p12.webp",
        intro:
            "Building a great product is only one part of building a business. The real opportunity lies in making it discoverable and easy to buy wherever customers shop. Our partner Mayank Dhulia comes from e-commerce, key account management and Amazon Ads. We pair that with the things that make a product worth picking up: a clear identity, packaging and product pages that tell the brand's story.",
        offerings: [
            "Shopify and D2C storefronts",
            "Packaging design",
            "Product pages",
            "Logo and identity for product brands",
            "Marketplace onboarding and listings",
            "Amazon and marketplace ads",
        ],
        useCases: [
            {
                title: "A storefront that sells the story",
                text: "We designed and developed Silk Tea's Shopify store end to end, so the brand story and the buying journey live in one place.",
            },
            {
                title: "Packaging for a product brand",
                text: "For Pressely, a cold-pressed oil, we designed the logo, identity and packaging.",
            },
            {
                title: "A brand system on the pack",
                text: "For Inclusif we built the brand system: identity, packaging, language and voice.",
            },
        ],
        examples: ["silk-tea-store", "inclusif-posters", "silk-tea-brand"],
    },
];

export const serviceLink = (service: Service) => `/services/${service.slug}`;

export const findService = (slug: string | undefined) => SERVICES.find((service) => service.slug === slug);
