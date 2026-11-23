import type { ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import PageMeta from "@/seo/PageMeta";
import NotFoundPage from "@/pages/NotFoundPage";
import { PORTFOLIO_ITEMS, categoryLabel, findProject, projectLink, projectName } from "@/data/portfolio";
import { BrandTile } from "@/shared/cards/PortfolioCard3";
import { findService, serviceLink, type Service } from "@/data/services";
import { blogLink, findPost } from "@/data/blog";
import ConsultationCta from "@/shared/components/ConsultationCta";

// One page for every project in src/data/portfolio.json, at /portfolio/:id

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path
            d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
            fill="currentColor"
        />
    </svg>
);

function InfoRow({ label, value }: { label: string; value: string | null | undefined }) {
    if (!value) return null;
    return (
        <div className="d-flex justify-content-between gap-4 border-bottom-100 py-4">
            <p className="fz-font-md neutral-900 mb-0">{label}</p>
            <p className="fz-font-lg fw-600 mb-0 neutral-900 text-end">{value}</p>
        </div>
    );
}

function ArrowLabel({ children }: { children: string }) {
    return (
        <span className="at-btn common-black text-uppercase bg-transparent mb-10 rounded-0 p-0">
            <span className="text-uppercase">
                <span className="text-1">{children}</span>
                <span aria-hidden="true" className="text-2">{children}</span>
            </span>
            <i>
                {ARROW_SVG}
                {ARROW_SVG}
            </i>
        </span>
    );
}

/** Left-hand label card used by every block in the project write-up. */
function BlockLabel({ children }: { children: string }) {
    return (
        <div className="sec-2-home-5__card sec-2-home-5__card--list d-flex align-items-center">
            <ul className="sec-2-home-5__list list-unstyled mb-0">
                <li className="sec-2-home-5__list-item">
                    <h2 className="h6 mb-0 fw-600">{children}</h2>
                </li>
            </ul>
        </div>
    );
}

function CaseBlock({ label, children }: { label: string; children: ReactNode }) {
    return (
        <div className="row mt-50">
            <div className="col-lg-5">
                <BlockLabel>{label}</BlockLabel>
            </div>
            <div className="col-lg-7">{children}</div>
        </div>
    );
}

export default function PortfolioDetailPage() {
    const { id } = useParams();
    const project = findProject(id);
    if (!project) return <NotFoundPage />;

    const index = PORTFOLIO_ITEMS.indexOf(project);
    const next = PORTFOLIO_ITEMS[(index + 1) % PORTFOLIO_ITEMS.length];
    const name = projectName(project);
    const services = project.categories.map(categoryLabel).join(", ");
    const hasAbout = Boolean(project.client || services || project.description || project.links.length);
    const metaDescription =
        project.description ?? project.brief ?? `${name}: ${services || "selected work"} by Marketing Makhni.`;
    const whatWeDid = project.whatWeDid ?? [];
    const servicesUsed = (project.services ?? [])
        .map((slug) => findService(slug))
        .filter((service): service is Service => Boolean(service));
    const relatedPost = findPost(project.relatedPost);
    const relatedService = project.relatedService ? findService(project.relatedService) : undefined;

    return (
        <>
            <PageMeta title={`${name} - Marketing Makhni`} description={metaDescription} />
            <section className="sec-1-portfolio-details-1 overflow-hidden pt-150 pb-100">
                <div className="container">
                    <div className="row g-3 align-items-end">
                        <div className="col-md-9">
                            <h1 className="fz-ds-2 lh-1 fw-500 mb-3">{project.client ?? project.title}</h1>
                            {project.client ? <p className="h5 fw-600 neutral-900 mb-0">{project.title}</p> : null}
                        </div>
                        <div className="col-md-3 ms-auto text-md-end">
                            <Link to="/portfolio" className="border-bottom-900 d-inline-block">
                                <ArrowLabel>All projects</ArrowLabel>
                            </Link>
                        </div>
                        <div className="col-12">
                            <div className="border-bottom-100 pb-30" />
                        </div>
                    </div>
                    {hasAbout ? (
                        <div className="row mt-50">
                            <div className="col-lg-5">
                                <BlockLabel>About the project</BlockLabel>
                            </div>
                            <div className="col-lg-7">
                                <InfoRow label="Client" value={project.client} />
                                <InfoRow label="Type of work" value={services} />
                                {project.description ? (
                                    <p className="fz-font-2xl fw-400 neutral-900 mt-40">{project.description}</p>
                                ) : null}
                                {project.links.length ? (
                                    <div className="d-flex flex-wrap gap-4 mt-40">
                                        {project.links.map((link) => (
                                            <a
                                                key={link.url}
                                                href={link.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="border-bottom-900 d-inline-block"
                                            >
                                                <ArrowLabel>{link.label}</ArrowLabel>
                                            </a>
                                        ))}
                                    </div>
                                ) : null}
                            </div>
                        </div>
                    ) : null}
                    {project.brief ? (
                        <CaseBlock label="The brief">
                            <p className="fz-font-2xl fw-400 neutral-900 mb-0">{project.brief}</p>
                        </CaseBlock>
                    ) : null}
                    {whatWeDid.length ? (
                        <CaseBlock label="What we cooked">
                            <ul className="list-unstyled mb-0">
                                {whatWeDid.map((point) => (
                                    <li key={point} className="border-bottom-100 py-3 fz-font-lg neutral-900">
                                        {point}
                                    </li>
                                ))}
                            </ul>
                        </CaseBlock>
                    ) : null}
                    {servicesUsed.length ? (
                        <CaseBlock label="Services used">
                            <div className="d-flex flex-wrap gap-4">
                                {servicesUsed.map((service) => (
                                    <Link
                                        key={service.slug}
                                        to={serviceLink(service)}
                                        className="border-bottom-900 d-inline-block"
                                    >
                                        <ArrowLabel>{service.title}</ArrowLabel>
                                    </Link>
                                ))}
                            </div>
                        </CaseBlock>
                    ) : null}
                    {relatedPost ? (
                        <CaseBlock label="Read the full story">
                            <Link to={blogLink(relatedPost)} className="border-bottom-900 d-inline-block">
                                <ArrowLabel>{relatedPost.title}</ArrowLabel>
                            </Link>
                        </CaseBlock>
                    ) : null}
                    {relatedService ? (
                        <CaseBlock label="Related service">
                            <Link to={serviceLink(relatedService)} className="border-bottom-900 d-inline-block">
                                <ArrowLabel>{relatedService.title}</ArrowLabel>
                            </Link>
                        </CaseBlock>
                    ) : null}
                </div>
                <div className="container pt-60">
                    <div className="row g-4">
                        {project.images.length ? (
                            project.images.map((src, i) => (
                                <div key={src} className="col-12">
                                    <img
                                        src={src}
                                        alt={`${name} — image ${i + 1}`}
                                        width={1600}
                                        height={900}
                                        className="w-100 h-auto rounded-4"
                                        loading={i === 0 ? "eager" : "lazy"}
                                    />
                                </div>
                            ))
                        ) : (
                            <div className="col-12">
                                <div className="rounded-4 overflow-hidden">
                                    <BrandTile
                                        size="page"
                                        client={project.client}
                                        title={project.title}
                                        projectId={project.id}
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                    <ConsultationCta
                        className="p-4 p-md-5 mt-80"
                        text="Hungry for something like this? Tell us about your brand and we'll start with a free taste: the first conversation."
                    />
                    <div className="row pt-60">
                        <div className="col-12">
                            <div className="border-bottom-100 mb-30" />
                        </div>
                        <div className="col-12 d-flex flex-wrap justify-content-between align-items-end gap-3">
                            <div>
                                <p className="fz-font-md neutral-500 mb-2">Next project</p>
                                <h2 className="h4 fw-500 mb-0">
                                    <Link to={projectLink(next)}>{projectName(next)}</Link>
                                </h2>
                            </div>
                            <Link to={projectLink(next)} className="border-bottom-900 d-inline-block">
                                <ArrowLabel>View next</ArrowLabel>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
