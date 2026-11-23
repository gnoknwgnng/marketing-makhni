import { Link } from "react-router-dom";
import PageMeta from "@/seo/PageMeta";
import { CONTACT_EMAIL, CONTACT_MAILTO, EXTERNAL_LINK, SOCIAL_URLS } from "@/data/site";

// Careers page at /careers: how the kitchen works and where to watch for openings.
// Every line here comes from docs/company-research.md (section 8, Culture).

const INTERNSHALA_URL = "https://internshala.com/company/marketing-makhni-1727197702/";

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path
            d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
            fill="currentColor"
        />
    </svg>
);

function Eyebrow({ children }: { children: string }) {
    return (
        <span className="at-btn common-black bg-transparent mb-10 rounded-0 p-0">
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

const KITCHEN_RULES = [
    {
        title: "A conversation comes first",
        text: "Hiring here starts with a chat, not a form. We want to know how you think before we look at what you've done.",
    },
    {
        title: "Mindset over CV",
        text: "Your marksheet is the garnish. How you think, learn and show up is the main dish.",
    },
    {
        title: "No hierarchy, real growth",
        text: "The tone is relaxed and nobody hides behind titles. Growth, though, we take very seriously.",
    },
];

const LIFE_IN_THE_KITCHEN = [
    {
        title: "Junior chefs run the table",
        text: "Juniors lead client meetings, with leadership right behind them. The spirit, in one line: “Tum kar lena, and I will be the one there to support.” (You take it, I've got your back.)",
    },
    {
        title: "Honest Mondays",
        text: "Our Monday stand-ups have one rule: say one honest line. “I'm stuck.” “I need help.” “I think this approach is wrong.”",
        link: { to: "/blogs/honest-monday-meetings", label: "Read the story" },
    },
    {
        title: "Star performers",
        text: "Every month and every quarter, we spotlight the people who don't wait to be told.",
    },
    {
        title: "Monthly meet-ups",
        text: "Once a month, the team steps out of the kitchen and meets up. We are, after all, a bunch of foodies.",
    },
];

const INTERNSHIP_TRACKS = ["Content writing", "Social media management", "Business development", "Graphic design"];

const INTERNSHIP_PERKS = ["Certificate", "Recommendation letter", "Flexible hours", "5-day week"];

export default function CareersPage() {
    return (
        <>
            <PageMeta
                title="Careers - Marketing Makhni"
                description="Join the kitchen at Marketing Makhni. We hire for mindset, not paperwork. No open roles right now: follow us on LinkedIn and Internshala for the next opening."
            />

            {/* Hero */}
            <section className="pt-150 pb-60">
                <div className="container">
                    <div className="row g-4 align-items-end">
                        <div className="col-lg-8">
                            <p className="neutral-500 text-uppercase fw-600 fz-font-md mb-3">Careers</p>
                            <h1 className="fz-ds-2 lh-1 fw-500 mb-4">Join the kitchen</h1>
                            <p className="fz-font-2xl neutral-900 mb-0">
                                “We’re not hiring interns. We’re building a team that gets excited about the ‘what ifs.’”
                            </p>
                        </div>
                    </div>
                    <div className="rounded-5 overflow-hidden mt-60">
                        <img
                            src="/assets/imgs/team/team-together.webp"
                            alt="The Marketing Makhni team together"
                            width={1280}
                            height={960}
                            className="w-100 h-auto d-block"
                            style={{ aspectRatio: "16 / 7", objectFit: "cover" }}
                        />
                    </div>
                </div>
            </section>

            {/* How we hire */}
            <section className="pb-100">
                <div className="container">
                    <div className="row g-5 pb-50">
                        <div className="col-lg-5">
                            <Eyebrow>How we hire</Eyebrow>
                            <h2 className="fw-500 mt-2 mb-0">Less interview, more tadka</h2>
                        </div>
                        <div className="col-lg-6 ms-auto">
                            <p className="fz-font-xl neutral-900 mb-0">
                                Every letter of Marketing Makhni stands for a different person, a different mindset and a
                                different spark. So we look for people, not paperwork.
                            </p>
                        </div>
                    </div>
                    <div className="row g-4">
                        {KITCHEN_RULES.map((rule, i) => (
                            <div key={rule.title} className="col-lg-4 col-md-6">
                                <div className="h-100 p-4 rounded-4" style={{ border: "1px solid rgba(128,128,128,.25)" }}>
                                    <span className="neutral-500 fz-font-md">[0{i + 1}]</span>
                                    <h4 className="fw-500 mt-3 mb-3">{rule.title}</h4>
                                    <p className="neutral-500 mb-0">{rule.text}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Life in the kitchen */}
            <section className="pb-100">
                <div className="container">
                    <Eyebrow>Life in the kitchen</Eyebrow>
                    <h2 className="fw-500 mt-2 mb-50">Fun when we can be, serious when we need to be</h2>
                    <div className="row g-4">
                        {LIFE_IN_THE_KITCHEN.map((item, i) => (
                            <div key={item.title} className="col-lg-3 col-md-6">
                                <div className="border-top pt-3 h-100 d-flex flex-column">
                                    <span className="neutral-500 fz-font-md">0{i + 1}</span>
                                    <h5 className="fw-600 mt-2">{item.title}</h5>
                                    <p className="neutral-500 mb-3">{item.text}</p>
                                    {item.link ? (
                                        <Link
                                            to={item.link.to}
                                            className="border-bottom-900 neutral-900 fz-font-md mt-auto align-self-start"
                                        >
                                            {item.link.label}
                                        </Link>
                                    ) : null}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Internships */}
            <section className="pb-100">
                <div className="container">
                    <div className="row g-5 align-items-center">
                        <div className="col-lg-5">
                            <div className="rounded-5 overflow-hidden">
                                <img
                                    src="/assets/imgs/team/marketing-chefs.webp"
                                    alt="The Marketing Makhni chefs"
                                    width={800}
                                    height={683}
                                    loading="lazy"
                                    className="w-100 h-auto d-block"
                                    style={{ objectFit: "cover" }}
                                />
                            </div>
                        </div>
                        <div className="col-lg-6 ms-auto">
                            <Eyebrow>Internships</Eyebrow>
                            <h2 className="fw-500 mt-2 mb-4">Internships: learn in a real kitchen</h2>
                            <p className="fz-font-lg neutral-500 mb-4">
                                We&apos;ve been taking on interns since 2024. Past internships, all remote, have run in:
                            </p>
                            <ul className="list-unstyled mb-4">
                                {INTERNSHIP_TRACKS.map((track) => (
                                    <li key={track} className="border-bottom-100 py-3 fz-font-lg neutral-900">
                                        {track}
                                    </li>
                                ))}
                            </ul>
                            <p className="fz-font-lg neutral-500 mb-3">What comes on the thali:</p>
                            <div className="d-flex flex-wrap gap-2">
                                {INTERNSHIP_PERKS.map((perk) => (
                                    <span
                                        key={perk}
                                        className="neutral-900 fz-font-md px-3 py-2 rounded-pill"
                                        style={{ border: "1px solid rgba(128,128,128,.35)" }}
                                    >
                                        {perk}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Openings */}
            <section className="pb-120">
                <div className="container">
                    <div className="rounded-5 p-4 p-md-5" style={{ background: "linear-gradient(120deg, #5a0805, #a3130c)" }}>
                        <div className="row g-4 align-items-center">
                            <div className="col-lg-7">
                                <h2 className="text-white fw-500 mb-3">No open roles right now</h2>
                                <p className="text-white opacity-75 fz-font-lg mb-0">
                                    We&apos;d rather say so honestly than leave a fake vacancy up. When a new opening is
                                    cooking, watch our LinkedIn page and Internshala. Want to say hello anyway? Send us a note at{" "}
                                    <a href={CONTACT_MAILTO} className="text-white text-decoration-underline">
                                        {CONTACT_EMAIL}
                                    </a>
                                    .
                                </p>
                            </div>
                            <div className="col-lg-4 ms-auto d-flex flex-column gap-3 align-items-lg-end">
                                {SOCIAL_URLS.linkedin ? (
                                    <a
                                        className="at-btn at-btn-border-white text-white rounded-0"
                                        href={SOCIAL_URLS.linkedin}
                                        {...EXTERNAL_LINK}
                                    >
                                        <span>
                                            <span className="text-1">Follow on LinkedIn</span>
                                            <span aria-hidden="true" className="text-2">Follow on LinkedIn</span>
                                        </span>
                                        <i>
                                            {ARROW_SVG}
                                            {ARROW_SVG}
                                        </i>
                                    </a>
                                ) : null}
                                <a
                                    className="at-btn at-btn-border-white text-white rounded-0"
                                    href={INTERNSHALA_URL}
                                    {...EXTERNAL_LINK}
                                >
                                    <span>
                                        <span className="text-1">Find us on Internshala</span>
                                        <span aria-hidden="true" className="text-2">Find us on Internshala</span>
                                    </span>
                                    <i>
                                        {ARROW_SVG}
                                        {ARROW_SVG}
                                    </i>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
