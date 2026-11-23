// The six service areas. Each one has its own page at /services/:slug, and the
// list also drives the services bar that slides up when "Services" is hovered.
//
// Every client claim here comes from docs/company-research.md. Keep it that way:
// no invented results, no clients that are not in the research.

export type ServiceUseCase = { title: string; text: string };

export type ServiceFaq = { q: string; a: string };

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
    /** Who the service is for: 2-4 short bullets. */
    forWho: string[];
    /** Concrete things the client gets, matching the offerings and the portfolio. */
    deliverables: string[];
    /** Two or three service-specific questions. No pricing or timelines. */
    faq: ServiceFaq[];
    /** Optional blog post slugs (src/data/blog.ts) shown as "From Makhni Bites". */
    relatedPosts?: string[];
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
        relatedPosts: ["brands-that-sell-identity"],
        forWho: [
            "Early-stage founders who need to find their flavour before they spend on ads",
            "Product brands that need a logo, identity and packaging that belong together",
            "Brands with a good product but no story or voice yet",
            "Founders building a personal brand next to the company one",
        ],
        deliverables: [
            "Positioning you can say in one line",
            "Logo and visual identity",
            "Packaging design",
            "Brand story, language and voice",
            "Research on your market, competitors and audience",
            "A campaign line and launch creatives, like “Dimaag Khol De” for Headshot",
        ],
        faq: [
            {
                q: "We're just starting out. Isn't branding a later problem?",
                a: "Not really. Helping founders who are just starting out is where we began. Most brands don't have a marketing problem, they have a clarity problem, and day one is the easiest time to sort it.",
            },
            {
                q: "Can we get only a logo, or is it the full thali?",
                a: "Either works. Pressely came to us only for its logo, identity and packaging. Inclusif got the whole system: identity, packaging, language and voice.",
            },
            {
                q: "Where do you start?",
                a: "By listening. Then we research your market, competitors and audience. Then we write your positioning in one line before anything is designed.",
            },
        ],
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
        relatedPosts: ["viral-is-luck-relatable-is-strategy", "good-design-is-understood-fast"],
        forWho: [
            "Brands launching a campaign that needs one clear idea behind every asset",
            "Brands that need a steady supply of posts and reels people actually save",
            "Event sponsors who need creatives that work on the ground",
            "Public programmes that need a campaign film",
        ],
        deliverables: [
            "A campaign idea and art direction",
            "Social media posts, carousels and reels",
            "Brand and campaign films",
            "Posters, standees and event branding",
            "Scene creation, motion design and parallax animation",
            "3D product models and renders",
        ],
        faq: [
            {
                q: "Do you make everything in-house?",
                a: "The idea, the hook, the script, the design and the motion come from our team. For video edits, we bring in trusted freelance editors when the job needs them.",
            },
            {
                q: "Will you just chase the latest trend?",
                a: "Only if it's worth joining. We plan around how people use each platform: the hook, the behaviour and what keeps them watching. Viral is luck. Relatable is strategy.",
            },
            {
                q: "Do you use AI?",
                a: "Yes, for speed, not shortcuts. It helps us deliver on time.",
            },
        ],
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
        forWho: [
            "D2C brands that want to sell from their own store",
            "Product brands whose website should make discovery easy",
            "Startups that need a landing page before the launch",
        ],
        deliverables: [
            "Website design, from layout to interactions",
            "A Shopify store with storytelling visuals",
            "Pre-launch and lead-capture landing pages",
            "UI/UX design",
            "Search engine optimisation",
        ],
        faq: [
            {
                q: "Do you only design, or build as well?",
                a: "Both. For Silk Tea we designed and developed the whole Shopify store. For Headshot Energy Drink we designed the website, from layout to interactions.",
            },
            {
                q: "We haven't launched yet. Is a page worth it?",
                a: "That's exactly what we made for Trip Trip: a pre-launch landing page, so the brand looked finished before the product was live.",
            },
            {
                q: "What makes a website good?",
                a: "Being understood fast. Good design is not what looks good; it's what makes the next step obvious for the right person.",
            },
        ],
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
                text: "We plan, create, analyse, improve and repeat until the numbers that matter move.",
            },
        ],
        examples: ["social-content", "trip-trip-creatives", "uttarakhand"],
        relatedPosts: ["uttarakhand-yuva-vidyarthi-manthan"],
        forWho: [
            "Brands whose posts get likes but not leads",
            "Founders who want LinkedIn content that starts real conversations",
            "Brands that want content tied to the moments their audience cares about",
            "Public programmes that need to reach people across a state and beyond",
        ],
        deliverables: [
            "A social media strategy built around how people use each platform",
            "Posts, carousels and reels planned for the platform, not just the calendar",
            "Ad campaigns aimed at leads, not likes",
            "Landing pages that turn interest into leads",
            "LinkedIn content for founders",
            "A regular look at what's landing and what isn't, with fixes",
        ],
        faq: [
            {
                q: "Can you make us go viral?",
                a: "We'd rather make you trusted. For one founder client, we skipped the viral trends: three posts from his real founder journey and one honest meme. That brought inbound leads from people who actually got him.",
            },
            {
                q: "What do you measure?",
                a: "The things that lead somewhere: people saving, sharing and talking to you, not just likes. Then we fix what isn't landing and go again.",
            },
            {
                q: "Storytelling or performance marketing?",
                a: "Both, for different jobs. Storytelling builds recall. Performance marketing gets today's sale.",
            },
        ],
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
        forWho: [
            "Event sponsors who want to be seen and talked about on the ground",
            "Brands ready to work with creators",
            "Founders building a personal brand on LinkedIn",
            "Startups with a story worth telling",
        ],
        deliverables: [
            "Event creatives: standees, bar counters and branding",
            "On-ground operations and interviews on the day",
            "Creator collaborations, from sourcing to content strategy and execution",
            "Founder LinkedIn ghostwriting and profile management",
            "Campaign and PR content that doesn't just trend, it stays",
        ],
        faq: [
            {
                q: "Will you write as me on LinkedIn?",
                a: "Yes, that's ghostwriting. We write your founder stories in your voice and manage your profile. If we don't believe a post will work, we don't post it.",
            },
            {
                q: "What do you handle at an event?",
                a: "For Panthera (Alcoverse) at the Great Indian Beer Fest, Delhi, we did the creatives and the on-ground operations: standees, bar counters and interviews.",
            },
            {
                q: "How do creator collabs work with you?",
                a: "We run the whole thing: sourcing the creators, the content strategy and the execution, as we did for Resellpur.",
            },
        ],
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
        forWho: [
            "D2C and product brands selling online",
            "Brands planning to sell on marketplaces as well as their own store",
            "Founders launching a physical product that needs a pack worth picking up",
        ],
        deliverables: [
            "A Shopify or D2C storefront",
            "Packaging design",
            "Product pages that tell the brand's story",
            "Logo and identity for the product",
            "Marketplace readiness: product pages and listings that carry the brand story",
        ],
        faq: [
            {
                q: "Who looks after the e-commerce side?",
                a: "Our partner Mayank Dhulia brings years of e-commerce and key account management experience, including Amazon Ads, to the commerce side of our work.",
            },
            {
                q: "Can you do the brand and the store together?",
                a: "Yes. For Silk Tea we wrote the brand story, built the visual identity and then designed and developed the Shopify store, so the story and the buying journey live in one place.",
            },
        ],
    },
];

export const serviceLink = (service: Service) => `/services/${service.slug}`;

export const findService = (slug: string | undefined) => SERVICES.find((service) => service.slug === slug);
