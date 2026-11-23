import { Link } from "react-router-dom";
import { SERVICES as SERVICES_DATA } from "@/data/services";
import OdometerCounter from "@/shared/elements/OdometerCounter";

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z" fill="currentColor" />
    </svg>
);

const SERVICE_IMAGES = [
    "/assets/imgs/pages/img-5.webp",
    "/assets/imgs/pages/img-6.webp",
    "/assets/imgs/pages/img-7.webp",
    "/assets/imgs/pages/img-8.webp",
    "/assets/imgs/pages/img-9.webp",
    "/assets/imgs/pages/img-10.webp",
];

const SERVICES = [
    { num: "01", title: "Brand Identity & Communication", text: "A strong brand is more than a name, a logo or a visual identity. It's the way people recognise you, understand what you stand for and connect with what you offer. We help businesses build distinctive brand identities through thoughtful strategy, meaningful positioning and compelling communication. From discovering your brand's personality and defining its voice to developing visual systems, messaging, storytelling and go-to-market strategies, we bring every element together to create a consistent and recognisable brand experience. Our goal is to give your business a clear identity, a compelling story and a distinctive place in the minds of your audience." },
    { num: "02", title: "Creative Direction & Production", text: "Great creative work doesn't happen by simply following trends. It comes from understanding the idea, finding an interesting perspective and bringing it to life in a way that captures attention. We develop creative concepts and translate them into compelling visual experiences across platforms and formats. From art direction, graphic design and campaign development to photography, video production, animation, motion graphics and 3D content, we bring imagination and execution together. Whether we're creating a brand campaign, developing social content or producing a complete visual experience, every piece of work is designed to communicate with purpose, express the brand's personality and leave a lasting impression." },
    { num: "03", title: "Digital Design & Experiences", text: "A brand's digital presence is often where its first impression is formed and its customer relationships begin. We design and develop digital experiences that bring together visual appeal, intuitive functionality and business objectives. From websites and e-commerce platforms to Shopify stores, landing pages and user interfaces, we focus on creating experiences that are easy to navigate, engaging to explore and built around the needs of the audience. Our approach connects thoughtful design with reliable development, ensuring that every digital touchpoint reflects the brand, communicates its value and makes it easier for customers to take the next step." },
    { num: "04", title: "Demand Generation & Growth", text: "Growth is not just about reaching more people; it's about reaching the right people, creating demand and turning interest into action. We develop marketing strategies that connect audience understanding, creative communication and performance-driven execution. From paid advertising across Meta and Google to social media, search engine optimisation, lead generation, audience development and conversion optimisation, we work across the customer journey to create meaningful opportunities for businesses. We continuously study campaign performance, identify opportunities and refine our approach to improve efficiency and outcomes. The focus is on building stronger brand visibility, attracting qualified audiences and creating sustainable momentum for business growth." },
    { num: "05", title: "Culture, Influence & PR", text: "Brands become more meaningful when they become part of conversations, communities and culture. We help businesses build those connections through relevant collaborations, creator partnerships and strategic communication. From influencer discovery and campaign management to creator-led content, brand collaborations, public relations and media outreach, we create opportunities for brands to connect with audiences through voices they already know and trust. Our approach goes beyond follower counts and visibility; we focus on finding the right people, developing authentic collaborations and creating stories that audiences want to engage with and share. The result is stronger brand credibility, deeper connections and a more meaningful presence in the cultural conversation." },
    { num: "06", title: "Commerce & Expansion", text: "Building a great product is only one part of building a successful business. The real opportunity lies in making that product discoverable, accessible and easy to buy wherever customers choose to shop. We help brands expand their commercial presence across e-commerce websites, online marketplaces and emerging commerce channels. From marketplace onboarding and catalogue management to product listings, advertising, pricing, promotions, inventory coordination and marketplace optimisation, we bring together the different elements required to grow online sales. Whether it's Amazon, Flipkart, Myntra, Ajio, Blinkit, Zepto or a brand's own D2C storefront, we focus on strengthening digital commerce operations, improving product visibility and creating new avenues for business expansion." },
];

export default function Section4() {
    return (
        <div className="at-service-area at-panel-pin-area pt-120">
            <div className="container">
                <div className="row">
                    <div className="col-12">
                        <div className="at-service-subtitle-wrap at-about-border d-flex justify-content-between gap-3 mb-50">
                            <span className="at-btn common-black text-uppercase bg-transparent mb-10 rounded-0 p-0">
                                <span className="text-uppercase">
                                    <span className="text-1">OUR SOLUTIONS</span>
                                    <span className="text-2">OUR SOLUTIONS</span>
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
                                <Link key={s.num} to={`/services/${SERVICES_DATA[Number(s.num) - 1].slug}`}>
                                    <div className="at-service-item service-item">
                                        <div className="count">
                                            <span className="number">[{s.num}]</span>
                                        </div>
                                        <div className="content">
                                            <h1 className="title">{s.title}</h1>
                                            <p className="">
                                              {s.text}   </p>
                                        </div>
                                       
                                    </div>
                                </Link>
                            ))}
                            <div className="at-service-btn pt-30">
                                <Link className="at-btn" to="/services">
                                    <span>
                                        <span className="text-1">All Services</span>
                                        <span className="text-2">All Services</span>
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
