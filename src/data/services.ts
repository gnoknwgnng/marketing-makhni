// The six service areas. Each one has its own page at /services/:slug, and the
// list also drives the services bar that slides up when "Services" is hovered.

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
    /** Portfolio project ids (src/data/portfolio.json) shown as example work. */
    examples: string[];
};

export const SERVICES: Service[] = [
    {
        slug: "brand-identity-communication",
        num: "01",
        title: "Brand Identity & Communication",
        short: "Find your flavour: positioning, identity, voice and story.",
        image: "/assets/imgs/portfolio/p07.webp",
        intro:
            "A strong brand is more than a name, a logo or a visual identity. It's the way people recognise you, understand what you stand for and connect with what you offer. We help businesses build distinctive brand identities through thoughtful strategy, meaningful positioning and compelling communication — so people say “yaar, ye brand toh sahi lag raha hai”.",
        offerings: [
            "Brand strategy and positioning",
            "Naming, logo and visual identity systems",
            "Brand voice, messaging and storytelling",
            "Brand guidelines and launch kits",
            "Go-to-market and launch communication",
            "Founder and personal branding",
        ],
        useCases: [
            {
                title: "Launching a new product",
                text: "A new D2C label needs a name, a look and a story that make it stand out on day one — not a template that blends into the feed.",
            },
            {
                title: "Repositioning an existing brand",
                text: "The product is good, but the brand sounds like everyone else. We sharpen what you stand for and rebuild the identity around it.",
            },
            {
                title: "Founder-led brands",
                text: "Founders who want their own voice to carry the brand get a clear point of view, content pillars and a tone people remember.",
            },
        ],
        examples: ["headshot-campaign", "silk-tea-brand", "oigs", "rotaract"],
    },
    {
        slug: "creative-direction-production",
        num: "02",
        title: "Creative Direction & Production",
        short: "Campaigns, shoots, films, motion and 3D — made in-house.",
        image: "/assets/imgs/portfolio/p25.webp",
        intro:
            "Great creative work doesn't happen by simply following trends. It comes from understanding the idea, finding an interesting perspective and bringing it to life in a way that captures attention. Every detail, every word and every shot is crafted by our own team — from art direction and graphic design to video production, animation, motion graphics and 3D.",
        offerings: [
            "Campaign concepts and art direction",
            "Photo and product shoots",
            "Video production and brand films",
            "Reels and short-form content",
            "Motion graphics and animation",
            "3D modelling and product rendering",
        ],
        useCases: [
            {
                title: "A campaign that needs a big idea",
                text: "From the “Dimaag Khol De” campaign for Headshot to festive pushes, we build the concept first and then every asset around it.",
            },
            {
                title: "Content that stops the scroll",
                text: "Reels, product films and motion pieces scripted, shot and edited in-house, so the brand looks the same everywhere.",
            },
            {
                title: "Products that don't exist yet",
                text: "3D modelling and rendering lets you sell, pitch and advertise a product before the first unit is manufactured.",
            },
        ],
        examples: ["video-production", "motion-design", "product-3d", "inclusif-posters"],
    },
    {
        slug: "digital-design-experiences",
        num: "03",
        title: "Digital Design & Experiences",
        short: "Websites, Shopify stores and landing pages that convert.",
        image: "/assets/imgs/portfolio/p08.webp",
        intro:
            "A brand's digital presence is often where its first impression is formed and its customer relationships begin. We design and develop websites, Shopify stores, landing pages and interfaces that bring together visual appeal, intuitive functionality and business goals — UI that meets identity, and UX that meets clarity.",
        offerings: [
            "Website design and development",
            "Shopify and e-commerce stores",
            "Landing pages and pre-launch pages",
            "UI/UX design and prototyping",
            "Product pages built for conversion",
            "Ongoing updates and optimisation",
        ],
        useCases: [
            {
                title: "A D2C store from scratch",
                text: "Silk Tea's Shopify store was designed and built end to end — storytelling visuals up front, a smooth shopping flow behind them.",
            },
            {
                title: "A launch that isn't ready yet",
                text: "A pre-launch landing page builds a waitlist and an identity before the product ships, like the one we made for Trip Trip.",
            },
            {
                title: "A website that finally sells",
                text: "For Headshot Energy Drink we designed the full site, from layout to interactions, around product discovery and conversion.",
            },
        ],
        examples: ["headshot-website", "silk-tea-store", "trip-trip-landing"],
    },
    {
        slug: "demand-generation-growth",
        num: "04",
        title: "Demand Generation & Growth",
        short: "Social, ads and SEO that bring leads, not just likes.",
        image: "/assets/imgs/portfolio/p23.webp",
        intro:
            "Your brand rarely has a product problem — it has a visibility problem. We plan, create, analyse, improve and repeat across social media, Meta and Google ads, SEO and lead generation, so the right people see you, remember you and reach out. Viral is luck; relatable is strategy.",
        offerings: [
            "Social media strategy and management",
            "Performance ads on Meta and Google",
            "Search engine optimisation",
            "Lead generation and funnels",
            "LinkedIn and founder-led content",
            "Reporting, analysis and optimisation",
        ],
        useCases: [
            {
                title: "Reach at state and national scale",
                text: "For the Government of Uttarakhand's Mukhyamantri Yuva Vidyarthi Manthan we ran the full social strategy — 2,67,744+ student entries came in.",
            },
            {
                title: "A feed that gets DMs",
                text: "Three honest founder-journey posts and one relatable meme brought a client two inbound leads — and one closed deal.",
            },
            {
                title: "Ads that pay for themselves",
                text: "Performance campaigns built around a clear offer and creative that people actually want to watch, measured every week.",
            },
        ],
        examples: ["uttarakhand", "social-content", "boxx-era", "genesis"],
    },
    {
        slug: "culture-influence-pr",
        num: "05",
        title: "Culture, Influence & PR",
        short: "Creators, events and press that put you in the conversation.",
        image: "/assets/imgs/portfolio/p29.webp",
        intro:
            "Brands become more meaningful when they become part of conversations, communities and culture. When creators talk, your audience listens. We find the right voices, run creator collaborations, plan on-ground brand experiences and handle PR and media outreach — focusing on fit and credibility, not follower counts.",
        offerings: [
            "Influencer discovery and management",
            "Creator-led content and collaborations",
            "Public relations and media outreach",
            "Event and on-ground brand experiences",
            "Sponsorship activation",
            "Community building",
        ],
        useCases: [
            {
                title: "Title sponsorship at a festival",
                text: "For Panthera at the Great Indian Beer Fest, Delhi, we handled creatives, operations, standees, bar counters and interviews.",
            },
            {
                title: "Creators who move product",
                text: "For Resellpur we managed a creator collaboration end to end — sourcing, content strategy and execution.",
            },
            {
                title: "Being talked about, not just seen",
                text: "PR and founder storytelling that turns a launch, a milestone or a point of view into coverage and conversation.",
            },
        ],
        examples: ["panthera", "resellpur-creators", "uttarakhand"],
    },
    {
        slug: "commerce-expansion",
        num: "06",
        title: "Commerce & Expansion",
        short: "Marketplaces, quick commerce and D2C growth.",
        image: "/assets/imgs/portfolio/p14.webp",
        intro:
            "Building a great product is only one part of building a business. The real opportunity lies in making it discoverable and easy to buy wherever customers shop. We help brands grow across their own D2C store and marketplaces like Amazon, Flipkart, Myntra, Ajio, Blinkit and Zepto — and we are expanding with clients beyond India, into the Middle East.",
        offerings: [
            "Marketplace onboarding and setup",
            "Catalogue and listing optimisation",
            "Marketplace and quick-commerce ads",
            "Pricing, promotions and offers",
            "D2C storefront growth",
            "International expansion support",
        ],
        useCases: [
            {
                title: "Going live on marketplaces",
                text: "Onboarding, catalogues and listings that rank, so a new brand shows up where its customers already search.",
            },
            {
                title: "Smarter offers, not bigger discounts",
                text: "Everyone shouts “50% off”. We build offers and pricing — like good-better-best bundles — that people choose without a fight.",
            },
            {
                title: "Taking a brand abroad",
                text: "Positioning, content and storefronts adapted for new markets, starting with our growing Middle East client base.",
            },
        ],
        examples: ["silk-tea-store", "oigs", "headshot-website"],
    },
];

export const serviceLink = (service: Service) => `/services/${service.slug}`;

export const findService = (slug: string | undefined) => SERVICES.find((service) => service.slug === slug);
