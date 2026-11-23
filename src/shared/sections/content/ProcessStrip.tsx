import { Link } from "react-router-dom";

// Home page: "How we cook". The five-step loop on a red panel, so it reads
// differently from the process list on each service page.

const STEPS = [
    { step: "Plan", text: "Research first, then one clear idea for everything we make." },
    { step: "Create", text: "Work people want to watch, save and share, built to show what the product does." },
    { step: "Analyse", text: "We look at what people do after they see it, not just the likes." },
    { step: "Improve", text: "More tadka where it lands, a fix where it doesn't." },
    { step: "Repeat", text: "Then we go round again, a little sharper each time." },
];

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path
            d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
            fill="currentColor"
        />
    </svg>
);

export default function ProcessStrip() {
    return (
        <section className="pt-120">
            <div className="container">
                <div
                    className="rounded-5 p-4 p-md-5"
                    style={{ background: "linear-gradient(120deg, #5a0805 0%, #a3130c 60%, #d4241a 100%)" }}
                >
                    <div className="row g-3 align-items-end mb-40">
                        <div className="col-lg-7">
                            <p className="text-white opacity-75 text-uppercase fw-600 fz-font-md mb-2">Our process</p>
                            <h3 className="text-white fw-500 mb-0">How we cook</h3>
                        </div>
                        <div className="col-lg-5">
                            <p className="text-white opacity-75 mb-0">
                                Plan. Create. Analyse. Improve. Repeat. Same recipe every time, a different flavour for
                                every brand.
                            </p>
                        </div>
                    </div>
                    <ol className="row row-cols-1 row-cols-sm-2 row-cols-lg-5 g-3 list-unstyled m-0 p-0">
                        {STEPS.map((item, i) => (
                            <li key={item.step} className="col">
                                <div
                                    className="h-100 p-4 rounded-4"
                                    style={{
                                        background: "rgba(255,255,255,.08)",
                                        border: "1px solid rgba(255,255,255,.2)",
                                    }}
                                >
                                    <span className="text-white opacity-75 fz-font-md">0{i + 1}</span>
                                    <h5 className="text-white fw-600 mt-2 mb-2">{item.step}</h5>
                                    <p className="text-white opacity-75 mb-0">{item.text}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                    <div className="mt-40">
                        <Link className="at-btn at-btn-border-white text-white rounded-0" to="/services">
                            <span>
                                <span className="text-1">See what we cook</span>
                                <span aria-hidden="true" className="text-2">See what we cook</span>
                            </span>
                            <i>
                                {ARROW_SVG}
                                {ARROW_SVG}
                            </i>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
