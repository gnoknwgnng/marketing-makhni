import RevealText from "@/shared/effects/RevealText";

// Services 2 Section 3 - FAQ + contact

const FAQ_ITEMS = [
    {
        id: "collapseOne",
        num: "1",
        question: "How does your design process work?",
        answer: "Our process includes discovery, strategy, design, feedback, and delivery — ensuring clarity, collaboration, and results at every stage.",
        open: true,
    },
    {
        id: "collapseTwo",
        num: "2",
        question: "How long does a typical project take?",
        answer: "Timelines vary by scope, but most projects take between 2–6 weeks — with clear milestones to keep everything on track.",
        open: false,
    },
    {
        id: "collapseThree",
        num: "3",
        question: "Do you work with startups or only established brands?",
        answer: "We work with both startups and established brands — tailoring our approach to fit each stage of growth.",
        open: false,
    },
    {
        id: "collapseFour",
        num: "4",
        question: "Can you handle custom or complex requests?",
        answer: "Yes — we specialize in custom and complex projects, creating flexible solutions to meet unique needs.",
        open: false,
    },
];

export default function Section3() {
    return (
        <section className="sec-3-services pt-120">
            <div className="container pb-150">
                <div className="row">
                    <div className="col-lg-7 mx-lg-auto">
                        <h3 className="reveal-text mb-0 text-center">
                            <RevealText>Frequently Asked Questions</RevealText>
                        </h3>
                        <div className="accordion pt-40 p-relative z-index-3" id="accordionExample">
                            {FAQ_ITEMS.map((item) => (
                                <div
                                    key={item.id}
                                    className="at-faq-item bg-neutral-0 border-100 rounded-4"
                                >
                                    <div className="at-faq-header d-flex gap-2">
                                        <div className="box-number">
                                            <span className="at-faq-number">{item.num}</span>
                                        </div>
                                        <button
                                            className={`at-faq-button${item.open ? "" : " collapsed"}`}
                                            type="button"
                                            data-bs-toggle="collapse"
                                            data-bs-target={`#${item.id}`}
                                            aria-expanded={item.open}
                                            aria-controls={item.id}
                                        >
                                            {item.question}
                                        </button>
                                    </div>
                                    <div
                                        id={item.id}
                                        className={`at-faq-collapse collapse${item.open ? " show" : ""}`}
                                        data-bs-parent="#accordionExample"
                                    >
                                        <div className="at-faq-body">
                                            <p>{item.answer}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="pt-80">
                            <div className="d-flex justify-content-center align-items-center gap-4 flex-wrap">
                                <div>
                                    <img
                                        src="/assets/imgs/MM circle Full Logo.svg"
                                        alt="Marketing Makhni"
                                        style={{ height: "60px", width: "auto" }}
                                    />
                                </div>
                                <div>
                                    <h4 className="mb-0 fw-medium text-decoration-underline">
                                        <a href="mailto:Contact@marketingmakhni.com">Contact@marketingmakhni.com</a>
                                    </h4>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
