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
};

export const PORTFOLIO_CATEGORIES = portfolioData.categories as PortfolioCategory[];
export const PORTFOLIO_ITEMS = portfolioData.items as PortfolioItem[];

export const categoryLabel = (id: string) => PORTFOLIO_CATEGORIES.find((c) => c.id === id)?.label ?? id;

/** "Client — Title" when the client is known, otherwise just the title. */
export const projectName = (item: PortfolioItem) => (item.client ? `${item.client} — ${item.title}` : item.title);

export const projectLink = (item: PortfolioItem) => `/portfolio/${item.id}`;

export const findProject = (id: string | undefined) => PORTFOLIO_ITEMS.find((item) => item.id === id);
