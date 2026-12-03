import { Link } from "react-router-dom";
import { SERVICES as SERVICES_DATA } from "@/data/services";

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z" fill="currentColor" />
    </svg>
);

/** Service page for a numbered service; falls back to the services overview. */
const serviceHref = (num: string) => {
    const service = SERVICES_DATA.find((item) => item.num === num);
    return service ? `/services/${service.slug}` : "/services";
};

const SERVICES = [
    { num: "01", title: "Brand Identity & Communication", text: "Your brand is how people recognise you and what they remember. We build identities, messaging and positioning that give your business a clear voice and a distinct place in your audience's mind." },
    { num: "02", title: "Creative Direction & Production", text: "Great creative starts with a fresh perspective, not trends. We turn ideas into campaigns and content that get noticed and stay with people." },
    { num: "03", title: "Digital Design & Experiences", text: "Your website is often the first impression. We design and build digital experiences that look sharp, work smoothly and make it easy for customers to take the next step." },
    { num: "04", title: "Demand Generation & Growth", text: "Growth means reaching the right people, not just more people. We run performance-led campaigns and keep refining them using what the data shows." },
    { num: "05", title: "Culture, Influence & PR", text: "Brands matter when they become part of the conversation. We connect you with creators and media your audience already trusts, through authentic collaborations rather than follower counts." },
    { num: "06", title: "Commerce & Expansion", text: "A great product also has to be easy to find and buy. We help brands grow across marketplaces, quick commerce and their own D2C stores." },
];

export default function Section4() {
    return (
        <div className="at-service-area at-panel-pin-area pt-120">
            <div className="container">
                <div className="row">
                    <div className="col-12">
                        <div className="at-service-subtitle-wrap at-about-border mb-50">
                            <span className="at-btn common-black text-uppercase bg-transparent mb-10 rounded-0 p-0">
                                <span className="text-uppercase">
                                    <span className="text-1">What we cook</span>
                                    <span aria-hidden="true" className="text-2">What we cook</span>
                                </span>
                                <i>
                                    {ARROW_SVG}
                                    {ARROW_SVG}
                                </i>
                            </span>
                        </div>
                    </div>

                    <div className="col-xxl-12 ms-auto col-lg-12 col-xl-12 mb-40">
                        <div className="at-service-list-wrap">
                            {SERVICES.map((s) => (
                                <Link key={s.num} to={serviceHref(s.num)}>
                                    <div className="at-service-item service-item">
                                        <div className="count">
                                            <span className="number">[{s.num}]</span>
                                        </div>
                                        <div className="content">
                                            <h2 className="title h1">{s.title}</h2>
                                            <p>{s.text}</p>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                            <div className="at-service-btn pt-30">
                                <Link className="at-btn" to="/services">
                                    <span>
                                        <span className="text-1">All Services</span>
                                        <span aria-hidden="true" className="text-2">All Services</span>
                                    </span>
                                    <i>
                                        {ARROW_SVG}
                                        {ARROW_SVG}
                                    </i>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
