import { Link } from "react-router-dom";
import { initials } from "@/data/team";

const isExternal = (href: string) => /^https?:\/\//.test(href);
const SOCIAL_ICONS = {
    linkedin: (
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
    ),
} as const;

const DEFAULT_SOCIAL_LINKS: { key: keyof typeof SOCIAL_ICONS; label: string }[] = [
    { key: "linkedin", label: "LinkedIn" },
];

export type TeamCard2Props = {
    /** Photo URL. When missing, the card shows the initials instead. */
    img?: string | null;
    name: string;
    /** Where the name links to. External URLs open in a new tab. */
    link: string;
    position: string;
    classList?: string;
    delay?: string;
    socialLinks?: { href: string; label: string; key: keyof typeof SOCIAL_ICONS }[];
};

export default function TeamCard2({
    img,
    name,
    link,
    position,
    classList = "",
    socialLinks,
}: TeamCard2Props) {
    const links = socialLinks ?? DEFAULT_SOCIAL_LINKS.map(({ key, label }) => ({ href: "#", label, key }));

    const nameHeading = (
        <h5
            className="fw-600 m-0 text-white"
            style={{
                fontSize: "clamp(16px, 1.3vw, 20px)",
                letterSpacing: "-0.02em",
                lineHeight: 1.2,
            }}
        >
            {name}
        </h5>
    );

    return (
        <div className={[classList].filter(Boolean).join(" ")}>
            <div className="team-card-2" style={{ position: "relative", borderRadius: "20px", overflow: "hidden" }}>
                <div
                    className="team-card-2__image"
                    style={{
                        position: "relative",
                        borderRadius: "20px",
                        overflow: "hidden",
                        border: "none",
                        background: "transparent",
                    }}
                >
                    <div className="anim-zoomin" style={{ width: "100%", height: "100%" }}>
                        {img ? (
                            <img
                                src={img}
                                alt={name}
                                className="img-cover"
                                width={400}
                                height={400}
                                loading="lazy"
                                style={{
                                    display: "block",
                                    width: "100%",
                                    height: "auto",
                                    aspectRatio: "1/1",
                                    objectFit: "cover",
                                }}
                            />
                        ) : (
                            <div
                                aria-hidden="true"
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    width: "100%",
                                    aspectRatio: "1/1",
                                    background: "linear-gradient(135deg, #2a2a2a 0%, #111111 100%)",
                                    color: "rgba(255, 255, 255, 0.85)",
                                    fontSize: "clamp(48px, 6vw, 84px)",
                                    fontWeight: 600,
                                    letterSpacing: "-0.02em",
                                }}
                            >
                                {initials(name)}
                            </div>
                        )}
                    </div>

                    {/* Bottom overlay with gradient, always visible */}
                    <div
                        className="team-card-2__inner-overlay"
                        style={{
                            position: "absolute",
                            inset: 0,
                            background:
                                "linear-gradient(180deg, rgba(0, 0, 0, 0) 45%, rgba(0, 0, 0, 0.7) 80%, rgba(0, 0, 0, 0.9) 100%)",
                            display: "flex",
                            alignItems: "flex-end",
                            justifyContent: "space-between",
                            gap: "12px",
                            padding: "24px 20px 20px 20px",
                            zIndex: 2,
                            pointerEvents: "none",
                        }}
                    >
                        {/* Left: Name and Designation on top of each other */}
                        <div
                            style={{
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "flex-start",
                                gap: "6px",
                                pointerEvents: "auto",
                                minWidth: 0,
                            }}
                        >
                            {isExternal(link) ? (
                                <a
                                    href={link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-white text-decoration-none"
                                >
                                    {nameHeading}
                                </a>
                            ) : (
                                <Link to={link} className="text-white text-decoration-none">
                                    {nameHeading}
                                </Link>
                            )}
                            <span
                                style={{
                                    display: "inline-block",
                                    padding: "3px 10px",
                                    fontSize: "11px",
                                    fontWeight: 600,
                                    textTransform: "uppercase",
                                    letterSpacing: "0.04em",
                                    color: "rgba(255, 255, 255, 0.9)",
                                    background: "rgba(255, 255, 255, 0.12)",
                                    backdropFilter: "blur(6px)",
                                    WebkitBackdropFilter: "blur(6px)",
                                    border: "1px solid rgba(255, 255, 255, 0.25)",
                                    borderRadius: "100px",
                                    lineHeight: 1.3,
                                }}
                            >
                                {position}
                            </span>
                        </div>

                        {/* Right: LinkedIn button */}
                        <div
                            style={{
                                display: "flex",
                                alignItems: "center",
                                pointerEvents: "auto",
                                flexShrink: 0,
                            }}
                        >
                            {links.map((item) => (
                                <a
                                    key={item.key}
                                    href={item.href}
                                    {...(isExternal(item.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                                    className="team-card-2__social-link"
                                    aria-label={`${name} on ${item.label}`}
                                    style={{
                                        display: "inline-flex",
                                        alignItems: "center",
                                        gap: "6px",
                                        padding: "9px",
                                        background: "rgba(255, 255, 255, 0.15)",
                                        backdropFilter: "blur(6px)",
                                        WebkitBackdropFilter: "blur(6px)",
                                        border: "1px solid rgba(255, 255, 255, 0.3)",
                                        borderRadius: "100px",
                                        color: "#FEFEFE",
                                        fontSize: "12px",
                                        fontWeight: 500,
                                        textDecoration: "none",
                                        whiteSpace: "nowrap",
                                        transition: "background 0.25s ease, color 0.25s ease",
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.background = "rgba(255, 255, 255, 0.95)";
                                        e.currentTarget.style.color = "#111111";
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.background = "rgba(255, 255, 255, 0.15)";
                                        e.currentTarget.style.color = "#FEFEFE";
                                    }}
                                >
                                    {SOCIAL_ICONS[item.key]}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
