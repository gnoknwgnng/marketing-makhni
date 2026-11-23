import { Link } from "react-router-dom";
import RevealText from "@/shared/effects/RevealText";
import PortfolioCard1 from "@/shared/cards/PortfolioCard1";
import { PORTFOLIO_ITEMS, categoryLabel, projectLink, type PortfolioItem } from "@/data/portfolio";
import { findService, serviceLink } from "@/data/services";

const CUBE_SVG = (
    <img
        className="mb-10"
        src="/assets/imgs/MM square.png"
        alt="Marketing Makhni"
        width={48}
        height={48}
        style={{ objectFit: "contain" }}
    />
);

const ARROW_CIRCLE_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="15" viewBox="0 0 16 15" fill="none">
        <path d="M0.0001297 8.99993L0 3.00407e-05L2 0L2.0001 6.99993L12.1719 7.00003L8.22224 3.05027L9.63644 1.63606L16.0003 8.00003L9.63644 14.364L8.22224 12.9497L12.1719 9.00003L0.0001297 8.99993Z" fill="currentColor" />
    </svg>
);

// Projects shown on the home page, in this order (ids from src/data/portfolio.json)
const FEATURED_IDS = ["headshot-campaign", "silk-tea-brand", "trip-trip-landing", "oigs"];

// Portfolio category -> the service page that covers it
const CATEGORY_SERVICE: Record<string, string> = {
    brand: "brand-identity-communication",
    outdoor: "creative-direction-production",
    video: "creative-direction-production",
    motion: "creative-direction-production",
    product: "creative-direction-production",
    web: "digital-design-experiences",
    social: "demand-generation-growth",
    influencer: "culture-influence-pr",
};

const categoryTag = (category: string) => {
    const service = findService(CATEGORY_SERVICE[category]);
    return { label: categoryLabel(category), href: service ? serviceLink(service) : undefined };
};

const FEATURED_PROJECTS = FEATURED_IDS.map((id) => PORTFOLIO_ITEMS.find((item) => item.id === id)).filter(
    (item): item is PortfolioItem => Boolean(item && item.images.length),
);

export default function Section5({ classList = "" }: { classList?: string }) {
    return (
        <div className={`mg-portfolio-area pt-145 pb-65 ${classList}`.trim()}>
            <div className="container">
                <div className="row">
                    <div className="col-xxl-4 col-lg-4">
                        <div className="mg-portfolio-title-wrap mg-portfolio-pin mb-30">
                            {CUBE_SVG}
                            <h2 className="alt-section-title lh-1 mb-30 reveal-text">
                                <RevealText>
                                    Selected work built to make brands grow.
                                </RevealText>
                            </h2>
                            <div className="at_fade_anim" data-delay=".3">
                                <p className="mg-portfolio-dec mb-50">
                                    A curated collection of brands we've partnered with, challenges we've solved, and ideas we've brought to life. From brand strategy and digital experiences to marketing and growth, every project is driven by purpose and measurable impact.
                                </p>
                            </div>
                            <div className="at-btn-group at_fade_anim" data-delay=".4" data-fade-from="bottom" data-ease="bounce">
                                <Link className="at-btn-circle" to="/portfolio">
                                    {ARROW_CIRCLE_SVG}
                                </Link>
                                <Link className="at-btn z-index-1" to="/portfolio">
                                    View all projects
                                </Link>
                                <Link className="at-btn-circle" to="/portfolio">
                                    {ARROW_CIRCLE_SVG}
                                </Link>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-7 ms-auto">
                        <div className="mg-portfolio-item-wrap ml-130 mb-40">
                            {FEATURED_PROJECTS.map((item) => (
                                <PortfolioCard1
                                    key={item.id}
                                    link={projectLink(item)}
                                    img={item.images[0]}
                                    title={item.client ?? item.title}
                                    description={item.client ? item.title : ""}
                                    tags={item.categories.map(categoryTag)}
                                    classList="mb-55"
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
