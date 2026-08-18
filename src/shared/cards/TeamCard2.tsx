import { Link } from "react-router-dom";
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
    img: string;
    name: string;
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
    delay = "0",
    socialLinks,
}: TeamCard2Props) {
    const links = socialLinks ?? DEFAULT_SOCIAL_LINKS.map(({ key, label }) => ({ href: "#", label, key }));

    return (
        <div className={[classList].filter(Boolean).join(" ")}>
            <div className="team-card-2">
                <div className="team-card-2__image">
                    <div className="anim-zoomin">
                        <img src={img} alt={name} className="img-cover" width={450} height={550} loading="lazy" />
                    </div>
                    <div className="team-card-2__social">
                        {links.map((item) => (
                            <a
                                key={item.key}
                                href={item.href}
                                className="team-card-2__social-link"
                                aria-label={item.label}
                            >
                                {SOCIAL_ICONS[item.key]}
                                <span>{item.label}</span>
                            </a>
                        ))}
                    </div>
                </div>
                <div className="team-card-2__content at_fade_anim" data-delay={delay}>
                    <Link to={link} className="team-card-2__name">
                        <h6 className="fz-font-2xl fw-600 m-0">{name}</h6>
                    </Link>
                    <span className="team-card-2__position">{position}</span>
                </div>
            </div>
        </div>
    );
}
