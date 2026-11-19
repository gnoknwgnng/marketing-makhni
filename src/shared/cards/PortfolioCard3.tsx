import { Link } from "react-router-dom";
import OdometerCounter from "@/shared/elements/OdometerCounter";

const PLUS_ICON = (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
        <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
);

export type PortfolioCard3Props = {
    classList?: string;
    category?: string;
    link: string;
    /** Cover image. When missing, a branded "creative to follow" placeholder is shown. */
    img?: string | null;
    title: string;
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
                    <Link to={link}>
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
                            <span
                                className="d-flex flex-column align-items-center justify-content-center gap-3 w-100"
                                style={{ aspectRatio: "16/9", background: "#141414" }}
                            >
                                <img
                                    src="/assets/imgs/MM square.png"
                                    alt=""
                                    width={64}
                                    height={64}
                                    loading="lazy"
                                    style={{ objectFit: "contain", width: 64, height: 64 }}
                                />
                                <em className="fz-font-sm text-white opacity-50">Creative to follow</em>
                            </span>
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
                    <h5 className="card_case__studies-footer-title">
                        <Link to={link}>{title}</Link>
                    </h5>
                    <Link to={link} className="card_case__studies-link text-white">
                        <span className="text-white text-nowrap">View case</span>
                        {PLUS_ICON}
                    </Link>
                </div>
            </div>
        </div>
    );
}
