import { Link } from "react-router-dom";
import RevealText from "@/shared/effects/RevealText";
import TeamCard1 from "@/shared/cards/TeamCard1";
import { TEAM } from "@/data/team";
import { CONTACT_EMAIL, CONTACT_MAILTO } from "@/data/site";

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z" fill="currentColor" />
    </svg>
);

const BTN_CIRCLE_ARROW_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="15" viewBox="0 0 16 15" fill="none">
        <path d="M0.0001297 8.99993L0 3.00407e-05L2 0L2.0001 6.99993L12.1719 7.00003L8.22224 3.05027L9.63644 1.63606L16.0003 8.00003L9.63644 14.364L8.22224 12.9497L12.1719 9.00003L0.0001297 8.99993Z" fill="currentColor" />
    </svg>
);

const LOCATION_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40" fill="none">
        <path d="M20 40V20H0L20 0L40 20V40H20Z" fill="currentColor" />
        <path d="M0 20L20 40H0V20Z" fill="currentColor" />
    </svg>
);

const REASONS = [
    {
        title: "Relatable over viral",
        text: "Content that brings DMs and leads, not just views. Viral is luck; relatable is strategy.",
    },
    {
        title: "One kitchen, many flavours",
        text: "Strategy, research, design and content from one team, with freelance editors for reels and films.",
    },
    {
        title: "From first-time founders to a state programme",
        text: "Social strategy and the campaign film for a state government programme.",
    },
    {
        title: "Picky, on purpose",
        text: "We filter clients so we can build brands, not just posts. We listen before we pitch.",
    },
];

// The two people shown here: founder and co-founder.
const LEADERS = [
    { slug: "samir-passi", title: "Founder" },
    { slug: "mayank-dhulia", title: "Co-Founder" },
].flatMap(({ slug, title }) => {
    const member = TEAM.find((m) => m.slug === slug);
    return member?.photo ? [{ member, title }] : [];
});

export default function Section9() {
    return (
        <div className="container-2200">
            <section
                className="at-sec9-area pt-130 pb-130 rounded-5 mx-lg-3 mx-2 border-100 mt-10 overflow-hidden"
                data-bs-theme="dark"
                style={{
                    backgroundImage:
                        "linear-gradient(90deg, rgba(12,4,4,.92) 0%, rgba(12,4,4,.7) 55%, rgba(12,4,4,.35) 100%), url(/assets/imgs/brand/red-backdrop.webp)",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    color: "#fff",
                }}
            >
                <div className="container">
                    <div className="row g-5">
                        <div className="col-xxl-7 col-lg-8">
                            <div className="at-about-title-wrap mb-30">
                                <span className="at-btn common-black bg-transparent mb-10 rounded-0 p-0">
                                    <span className="text-uppercase">
                                        <span className="text-1">Why choose us</span>
                                        <span aria-hidden="true" className="text-2">Why choose us</span>
                                    </span>
                                    <i>
                                        {ARROW_SVG}
                                        {ARROW_SVG}
                                    </i>
                                </span>
                                <h3 className="at-section-title reveal-text mb-lg-0 mb-4">
                                    <RevealText>
                                        A young, hungry team in Noida that treats your brand like our own dish — cooked with
                                        patience, served with flavour.
                                    </RevealText>
                                </h3>
                                <div
                                    className="at-btn-group at_fade_anim pt-30"
                                    data-delay=".4"
                                    data-fade-from="bottom"
                                    data-ease="bounce"
                                >
                                    <Link className="at-btn-circle" to="/about">
                                        {BTN_CIRCLE_ARROW_SVG}
                                    </Link>
                                    <Link className="at-btn z-index-1" to="/about">
                                        Meet the team
                                    </Link>
                                    <Link className="at-btn-circle" to="/about">
                                        {BTN_CIRCLE_ARROW_SVG}
                                    </Link>
                                </div>
                                <ul className="list-unstyled pt-40 mb-0 d-grid gap-3" style={{ maxWidth: 560 }}>
                                    {REASONS.map((reason) => (
                                        <li key={reason.title} className="d-flex gap-3">
                                            <span style={{ color: "#ff5a4f", fontWeight: 700 }}>✓</span>
                                            <span>
                                                <strong className="d-block" style={{ color: "#fff" }}>{reason.title}</strong>
                                                <span style={{ color: "rgba(255,255,255,.72)" }}>{reason.text}</span>
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                                <div className="at-about-content pt-60" style={{ maxWidth: 560 }}>
                                    <div className="d-flex gap-4 align-items-start">
                                        {LOCATION_SVG}
                                        <div>
                                            <h6 className="fw-600">We are here</h6>
                                            <div className="d-flex flex-md-row flex-column gap-md-5 gap-4">
                                                <span className="fz-font-md neutral-500">
                                                    SupremeWork Co-working Space,
                                                    <br className="d-block" />
                                                    Spring Meadows Business Park, Sector 63,
                                                    <br className="d-block" />
                                                    Noida, Uttar Pradesh, India
                                                    <br className="d-block" />
                                                    Email:{" "}
                                                    <span className="neutral-900">
                                                        <a href={CONTACT_MAILTO}>{CONTACT_EMAIL}</a>
                                                    </span>
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-xxl-4 ms-xxl-auto col-lg-4 col-md-8 align-self-center">
                            <div className="team-grid-wrap">
                                <div className="row g-2">
                                    {LEADERS.map(({ member, title }) => (
                                        <TeamCard1
                                            key={member.slug}
                                            classList="col-6"
                                            linkPost="/about"
                                            img={member.photo!}
                                            name={member.name}
                                            position={title}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
