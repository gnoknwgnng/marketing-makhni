import { Link } from "react-router-dom";
import OdometerCounter from "@/shared/elements/OdometerCounter";

const PLUS_ICON = (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
);

/**
 * One key fact per project that has no images yet, shown on its branded tile.
 * Keep these to facts backed by docs/company-research.md.
 */
const PROJECT_FACTS: Record<string, string> = {
    uttarakhand:
        "We led the social media strategy and produced the campaign film. The programme drew 2,67,744 student entries, and 140 students were selected.",
    panthera: "Standees, bar counters and interviews for the fest’s title sponsor.",
};

const TILE_GRADIENT = "linear-gradient(135deg, #c8201a 0%, #b01814 45%, #5a0805 100%)";

export type BrandTileProps = {
    client?: string | null;
    title: string;
    /** Project id from src/data/portfolio.json; picks the key fact shown under the title. */
    projectId?: string;
    /** "card" for the portfolio grid, "page" for the project page. */
    size?: "card" | "page";
    className?: string;
};

/** Typographic stand-in for projects that have no images: client, title and one fact on brand red. */
export function BrandTile({ client, title, projectId, size = "card", className = "" }: BrandTileProps) {
    const isPage = size === "page";
    const fact = projectId ? PROJECT_FACTS[projectId] : undefined;
    const logoSize = isPage ? 72 : 48;
    return (
        <span
            className={`d-flex flex-column justify-content-between w-100 h-100 text-white ${className}`.trim()}
            style={{
                background: TILE_GRADIENT,
                padding: isPage ? "clamp(24px, 5vw, 56px)" : "clamp(20px, 3vw, 32px)",
                minHeight: isPage ? "clamp(320px, 45vw, 620px)" : 300,
            }}
        >
            <span className="d-block" style={{ maxWidth: isPage ? 760 : "78%" }}>
                {client ? (
                    <span
                        className="d-block text-uppercase fw-600 fz-font-label mb-2"
                        style={{ letterSpacing: "0.08em", opacity: 0.8 }}
                    >
                        {client}
                    </span>
                ) : null}
                <span className={`d-block fw-600 lh-sm text-white ${isPage ? "fz-font-3xl" : "h4 mb-0"}`}>{title}</span>
                {fact ? (
                    <span className={`d-block mt-3 ${isPage ? "fz-font-xl" : "fz-font-md"}`} style={{ opacity: 0.9 }}>
                        {fact}
                    </span>
                ) : null}
            </span>
            <img
                src="/assets/imgs/MM square.png"
                alt=""
                width={logoSize}
                height={logoSize}
                loading="lazy"
                style={{
                    width: logoSize,
                    height: logoSize,
                    objectFit: "contain",
                    borderRadius: 8,
                    boxShadow: "0 0 0 1px rgba(255, 255, 255, 0.35)",
                }}
            />
        </span>
    );
}

export type PortfolioCard3Props = {
    classList?: string;
    category?: string;
    link: string;
    /** Cover image. When missing, a branded typographic tile is shown instead. */
    img?: string | null;
    title: string;
    /** Content of the branded tile shown when there is no image. */
    tile?: { client?: string | null; title: string; projectId?: string };
    /** Optional metric overlay (e.g. "+30% Operational Speed"). Hidden when no value is given. */
    metricPrefix?: string;
    metricValue?: string;
    metricLabel?: string;
    tags: string[];
};

export default function PortfolioCard3({
    classList = "",
    category = "",
    link,
    img,
    title,
    tile,
    metricPrefix = "",
    metricValue,
    metricLabel,
    tags,
}: PortfolioCard3Props) {
    return (
        <div
            className={`card_case__studies-list card_case__studies card_case__studies-list--row ${classList}`.trim()}
            data-category={category || undefined}
        >
            <div className="card_case__studies-card card_case__studies-card--overlay">
                <div className="card_case__studies-visual">
                    <Link to={link} aria-label={img ? undefined : title} className="d-block h-100">
                        {img ? (
                            <img
                                src={img}
                                alt={title}
                                width={1600}
                                height={900}
                                className="w-100 h-100 img-cover"
                                loading="lazy"
                                style={{ aspectRatio: "16/9" }}
                            />
                        ) : (
                            <BrandTile
                                client={tile?.client}
                                title={tile?.title ?? title}
                                projectId={tile?.projectId}
                            />
                        )}
                    </Link>
                    {metricValue ? (
                        <div className="card_case__studies-metric-overlay">
                            <h4 className="card_case__studies-metric-value mb-0">
                                <OdometerCounter count={Number(metricValue) || 0} prefix={metricPrefix} suffix="%" />
                            </h4>
                            <span className="card_case__studies-metric-label">{metricLabel}</span>
                        </div>
                    ) : null}
                    <div className="card_case__studies-tags-overlay">
                        {tags.map((tag) => (
                            <span key={tag} className="card_case__studies-tag">
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
                <div className="card_case__studies-footer mt-10">
                    <h3 className="h5 card_case__studies-footer-title">
                        <Link to={link}>{title}</Link>
                    </h3>
                    <Link to={link} className="card_case__studies-link text-white">
                        <span className="text-white text-nowrap">View case</span>
                        {PLUS_ICON}
                    </Link>
                </div>
            </div>
        </div>
    );
}
