import { Link } from "react-router-dom";
import RevealText from "@/shared/effects/RevealText";

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z" fill="currentColor" />
    </svg>
);

const DECO_SVG_1 = (
    <svg xmlns="http://www.w3.org/2000/svg" width="57" height="91" viewBox="0 0 57 91" fill="none">
        <path opacity="0.1" d="M0 0L56.4024 33.572V90.336L0 56.46V0Z" fill="#515151" />
    </svg>
);

const DECO_SVG_2 = (
    <svg xmlns="http://www.w3.org/2000/svg" width="113" height="68" viewBox="0 0 113 68" fill="none">
        <path opacity="0.3" d="M0 33.876L56.4024 0L112.805 33.876V34.1294L56.4024 68.0054L0 34.1294V33.876Z" fill="#515151" />
    </svg>
);

const DECO_SVG_3 = (
    <svg xmlns="http://www.w3.org/2000/svg" width="57" height="91" viewBox="0 0 57 91" fill="none">
        <path opacity="0.2" d="M56.4009 0L8.7738e-05 33.5367V90.2413L56.4009 56.4008V0Z" fill="#515151" />
    </svg>
);


export default function Section7() {
    return (
        <div className="container-2200">
            {/* at-sec7-area-start */}
            <section className="at-sec7-area pt-120 pb-120 bg-neutral-50 rounded-5 mx-lg-3 mx-2 mt-10">
                <div className="container">
                    <div className="row align-items-end">
                        <div className="col-xxl-8 col-xl-12">
                            <div className="at-about-title-wrap mb-30">
                                <span className="at-btn common-black bg-transparent mb-10 rounded-0 p-0">
                                    <span className="text-uppercase">
                                        <span className="text-1">Our approach</span>
                                        <span aria-hidden="true" className="text-2">Our approach</span>
                                    </span>
                                    <i>
                                        {ARROW_SVG}
                                        {ARROW_SVG}
                                    </i>
                                </span>
                                <h3 className="at-section-title reveal-text mb-80">
                                    <RevealText>
                                        We bring strategy, creativity and performance together to build brands that grow.
                                    </RevealText>
                                </h3>
                            </div>
                        </div>
                        <div className="col-lg-2 col-md-3 align-self-end ms-auto d-none d-md-block">
                            <div className="at-about-svg-wrap">
                                {DECO_SVG_1}
                                {DECO_SVG_2}
                                {DECO_SVG_3}
                            </div>
                        </div>
                    </div>
                    <div className="row align-items-end g-4">
                        <div className="col-lg-4 col-md-9 col-12">
                            <div className="d-flex flex-column gap-2">
                                <div className="at-image-hover p-relative rounded-4 overflow-hidden">
                                    <div className="anim-zoomin">
                                        <img
                                            className="zoom-blur-image img-cover"
                                            src="/assets/imgs/brand/red-backdrop.webp"
                                            alt=""
                                            width={600}
                                            height={400} loading="lazy" />
                                    </div>
                                    <img
                                        className="p-absolute bottom-0 start-0 m-4"
                                        src="/assets/imgs/MM Full Logo.svg"
                                        alt="Marketing Makhni"
                                        width={227}
                                        height={70}
                                        style={{ width: "auto", height: 44 }} loading="lazy" />
                                    <div className="content position-absolute top-0 end-0 m-4">
                                        <span className="bg-transparent text-uppercase border px-3 py-1 rounded-pill text-white fz-font-label">
                                            Creative
                                        </span>
                                    </div>
                                </div>
                                <Link
                                    to="/contact"
                                    className="at-image-hover p-relative rounded-4 overflow-hidden d-block"
                                >
                                    <div className="anim-zoomin">
                                        <img
                                            className="zoom-blur-image img-cover"
                                            src="/assets/imgs/team/marketing-chefs.webp"
                                            alt="The Marketing Makhni team"
                                            width={600}
                                            height={450} loading="lazy" />
                                    </div>
                                    {/* Always visible (no "content" class, which only shows on hover) so touch screens see the invite too */}
                                    <div
                                        className="position-absolute bottom-0 start-0 end-0"
                                        style={{ background: "linear-gradient(to top, rgba(0, 0, 0, 0.75), rgba(0, 0, 0, 0))" }}
                                    >
                                        <h6 className="common-white m-4 pt-40">
                                            Every good dish starts with a conversation. Pull up a chair.
                                        </h6>
                                    </div>
                                </Link>
                            </div>
                        </div>
                        <div className="col-xxl-6 col-lg-8 ms-auto">
                            <div className="row g-2">
                                <div className="col-lg-7 col-md-8 col-12">
                                    <h6 className="reveal-text neutral-800 mb-60">
                                        <RevealText>
                                            We go beyond marketing campaigns. From building your brand foundation to scaling across digital platforms, we bring the right strategy, creative thinking and execution together to turn business ambitions into measurable progress.
                                        </RevealText>
                                    </h6>
                                </div>
                                <div className="col-md-6 col-12">
                                    <div className="hover-unborder">
                                        <div className="bg-neutral-0 rounded-4 px-5 py-3">
                                            <h4 className="d-flex justify-content-between align-items-center mb-0">
                                                <span>360°</span>
                                            </h4>
                                        </div>
                                        <div className="bg-neutral-0 rounded-4 p-5 mt-2">
                                            <h6 className="text-end mb-0">
                                                Marketing Solutions
                                            </h6>
                                            <div className="pt-150">
                                                <p className="fz-font-lg mt-3 mb-0">
                                                    From brand positioning and digital presence to performance marketing and marketplace growth.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-6 col-12">
                                    <div className="hover-unborder">
                                        <div className="bg-neutral-0 rounded-4 p-5 mb-2">
                                            <h6 className="text-end mb-0">
                                                End-to-End Execution
                                            </h6>
                                            <div className="pt-150">
                                                <p className="fz-font-lg mt-3 mb-0">
                                                    Strategy, creativity and execution working together to move your business forward.
                                                </p>
                                            </div>
                                        </div>
                                        <div className="bg-neutral-0 rounded-4 px-5 py-3">
                                            <h4 className="d-flex justify-content-between align-items-center mb-0">
                                                <span>Your Growth Partner</span>
                                            </h4>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* at-sec7-area-end */}
        </div>
    );
}
