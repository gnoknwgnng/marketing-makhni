import RevealText from "@/shared/effects/RevealText";
import { SERVICES_FAQ } from "@/data/faq";
import { CONTACT_EMAIL } from "@/data/site";

// Services 2 Section 3 - FAQ + contact

export default function Section3() {
    return (
        <section className="sec-3-services pt-120">
            <div className="container pb-150">
                <div className="row">
                    <div className="col-lg-7 mx-lg-auto">
                        <h3 className="reveal-text mb-0 text-center">
                            <RevealText>Before you place your order</RevealText>
                        </h3>
                        <div className="accordion pt-40 p-relative z-index-3" id="servicesFaqAccordion">
                            {SERVICES_FAQ.map((item) => (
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
                                        data-bs-parent="#servicesFaqAccordion"
                                    >
                                        <div className="at-faq-body">
                                            <p>{item.answer}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="pt-80">
                            <p className="text-center neutral-500 mb-20">Question not on the menu? Write to the kitchen.</p>
                            <div className="d-flex justify-content-center align-items-center gap-4 flex-wrap">
                                <div>
                                    <img
                                        src="/assets/imgs/MM circle Full Logo.svg"
                                        alt="Marketing Makhni"
                                        style={{ height: "60px", width: "auto" }}
                                    />
                                </div>
                                <div>
                                    <h4
                                        className="mb-0 fw-medium text-decoration-underline text-break"
                                        style={{ fontSize: "clamp(18px, 5vw, 30px)" }}
                                    >
                                        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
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
