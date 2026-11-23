import RevealText from "@/shared/effects/RevealText";
import OdometerCounter from "@/shared/elements/OdometerCounter";
import TeamCard2 from "@/shared/cards/TeamCard2";
import { TEAM } from "@/data/team";

// About 2 Section 2 - Our Team

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
            fill="currentColor"
        />
    </svg>
);

export default function Section2() {
    return (
        <section className="sec-2-about pt-120 pb-120">
            <div className="container">
                <div className="row pb-60">
                    <div className="col-xxl-1 col-lg-2">
                        <span className="at-btn common-black bg-transparent mb-10 rounded-0 p-0 mt-10">
                            <span className="text-uppercase">
                                <span className="text-1">Our Team</span>
                                <span className="text-2">Our Team</span>
                            </span>
                            <i>
                                {ARROW_SVG}
                                {ARROW_SVG}
                            </i>
                        </span>
                    </div>
                    <div className="col-lg-7 col-md-7">
                        <h3 className="reveal-text">
                            <RevealText>
                                Meet our dedicated <br /> and skilled team
                            </RevealText>
                        </h3>
                    </div>
                    <div className="col-lg-3 col-md-5 ms-auto text-center">
                        <h1 className="fz-ds-1 fw-500 mb-0 lh-1">
                            <OdometerCounter count={100} suffix="+" />
                        </h1>
                        <h6 className="fw-500 mb-0">
                            Projects and <br /> collaborations.
                        </h6>
                    </div>
                </div>
                <figure className="mb-60">
                    <div className="rounded-5 overflow-hidden">
                        <img
                            src="/assets/imgs/team/team-together.webp"
                            alt="The Marketing Makhni team at their monthly meet-up at Hard Rock Cafe, Delhi"
                            width={1280}
                            height={960}
                            loading="lazy"
                            className="w-100 h-auto d-block"
                            style={{ aspectRatio: "16 / 8", objectFit: "cover", objectPosition: "center 40%" }}
                        />
                    </div>
                    <figcaption className="neutral-500 fz-font-md mt-3">
                        Our monthly meet-up at Hard Rock Cafe, Delhi. The one rule: talk about work and you pay everyone&apos;s bill.
                    </figcaption>
                </figure>
                <div className="row g-4">
                    {TEAM.map((member) => (
                        <TeamCard2
                            key={member.slug}
                            classList="col-xl-3 col-lg-4 col-sm-6 col-12"
                            link={member.linkedin}
                            img={member.photo}
                            name={member.name}
                            position={member.role}
                            socialLinks={[{ key: "linkedin", label: "LinkedIn", href: member.linkedin }]}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
