import { Link } from "react-router-dom";
import { SERVICES, serviceLink } from "@/data/services";
import "./services-bar.css";

type ServiceRowProps = {
    /** Slug of the service being viewed, highlighted in the row. */
    activeSlug?: string;
    /** Called when a service is picked (the hover bar uses it to close itself). */
    onPick?: () => void;
    /** "bar" for the floating hover bar, "inline" for the row inside a page. */
    variant?: "bar" | "inline";
};

/** All six services side by side, each linking to its own page. */
export default function ServiceRow({ activeSlug, onPick, variant = "inline" }: ServiceRowProps) {
    return (
        <nav aria-label="Our services" className={`mm-service-row mm-service-row--${variant}`}>
            {SERVICES.map((service) => (
                <Link
                    key={service.slug}
                    to={serviceLink(service)}
                    onClick={onPick}
                    className={`mm-service-card${service.slug === activeSlug ? " is-active" : ""}`}
                    aria-current={service.slug === activeSlug ? "page" : undefined}
                >
                    <img className="mm-service-card__img" src={service.image} alt="" loading="lazy" width={320} height={180} />
                    <span className="mm-service-card__num">[{service.num}]</span>
                    <h3 className="mm-service-card__title">{service.title}</h3>
                    <p className="mm-service-card__short">{service.short}</p>
                </Link>
            ))}
        </nav>
    );
}
