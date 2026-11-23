import portfolioData from "./portfolio.json";

export type PortfolioCategory = { id: string; label: string };

export type PortfolioItem = {
    id: string;
    client: string | null;
    title: string;
    categories: string[];
    description: string | null;
    links: { label: string; url: string }[];
    /** Project images, first one is the cover. Empty when creatives are still to come. */
    images: string[];
    /**
     * Case-study fields. All optional; the project page hides any block without data.
     * Only facts from docs/company-research.md or the company's portfolio PDF: no invented results.
     */
    /** One or two sentences: who the client is and what they needed. */
    brief?: string;
    /** Short bullets of what we delivered, shown as "What we cooked". */
    whatWeDid?: string[];
    /** Service slugs from src/data/services.ts that this project shows. */
    services?: string[];
    /** Optional service slug (src/data/services.ts) linked as "Related service". */
    relatedService?: string;
    /** Optional blog post slug (src/data/blog.ts) linked as "Read the full story". */
    relatedPost?: string;
};

export const PORTFOLIO_CATEGORIES = portfolioData.categories as PortfolioCategory[];
export const PORTFOLIO_ITEMS = portfolioData.items as PortfolioItem[];

export const categoryLabel = (id: string) => PORTFOLIO_CATEGORIES.find((c) => c.id === id)?.label ?? id;

/** "Client — Title" when the client is known, otherwise just the title. */
export const projectName = (item: PortfolioItem) => (item.client ? `${item.client} — ${item.title}` : item.title);

export const projectLink = (item: PortfolioItem) => `/portfolio/${item.id}`;

export const findProject = (id: string | undefined) => PORTFOLIO_ITEMS.find((item) => item.id === id);

export type PortfolioClient = {
    name: string;
    logo: string;
    /** Logo is light-coloured and needs a dark tile behind it. */
    dark?: boolean;
};

export const PORTFOLIO_CLIENTS = portfolioData.clients as PortfolioClient[];
