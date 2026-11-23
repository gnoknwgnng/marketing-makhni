import { Link } from "react-router-dom";

// About page: "Kitchen rules". Principles the founders and the team have
// shared in their own posts, each with one plain line of context.

type Rule = { rule: string; context: string; link?: { to: string; label: string } };

const RULES: Rule[] = [
    {
        rule: "If we can't write it in one line, we don't design it.",
        context: "Before any design starts, the team writes the point of the post in one line. It saves everyone a lot of revisions.",
    },
    {
        rule: "Show, don't sell.",
        context: "The ads we admire show what a product does in real life instead of shouting about it. We hold our own work to the same rule.",
    },
    {
        rule: "Clients pay us, but respect keeps us.",
        context: "Honest conversations, inside the team and with clients, matter more than looking busy.",
        link: { to: "/blogs/honest-monday-meetings", label: "Read the story" },
    },
    {
        rule: "If we don't believe it will work, we don't post it.",
        context: "Our content team only ships what it actually believes in. No filler posts just to keep a calendar full.",
    },
    {
        rule: "We only work with founders who respect marketing as much as they respect their product.",
        context: "Enough calls with demanding, scattered briefs taught us this one. Good makhni needs a kitchen that trusts its chefs.",
    },
    {
        rule: "Viral is luck. Relatable is strategy.",
        context: "We would rather make you relatable to the right people than chase views. Relatable brings DMs, not just likes.",
        link: { to: "/blogs/viral-is-luck-relatable-is-strategy", label: "Read the story" },
    },
];

export default function HouseRules() {
    return (
        <section className="pt-60 pb-120">
            <div className="container">
                <div className="row g-3 pb-40 align-items-end">
                    <div className="col-lg-6">
                        <p className="neutral-500 text-uppercase fw-600 fz-font-md mb-3">What we stand for</p>
                        <h2 className="fw-500 mb-0">Kitchen rules</h2>
                    </div>
                    <div className="col-lg-5 ms-auto">
                        <p className="fz-font-lg neutral-500 mb-0">
                            Every good kitchen has a few rules nobody breaks. These are ours, straight from our own posts.
                        </p>
                    </div>
                </div>
                <ol className="row g-4 list-unstyled m-0 p-0">
                    {RULES.map((item, i) => (
                        <li key={item.rule} className="col-12 col-md-6 col-lg-4">
                            <div
                                className="h-100 d-flex flex-column p-4 rounded-5"
                                style={{ border: "1px solid rgba(128,128,128,.25)" }}
                            >
                                <span className="neutral-500 fz-font-md mb-3">0{i + 1}</span>
                                <h5 className="fw-500 mb-3">&ldquo;{item.rule}&rdquo;</h5>
                                <p className={`neutral-500 ${item.link ? "mb-3" : "mb-0"}`}>{item.context}</p>
                                {item.link ? (
                                    <Link
                                        to={item.link.to}
                                        className="border-bottom-900 neutral-900 fz-font-md mt-auto align-self-start"
                                    >
                                        {item.link.label}
                                    </Link>
                                ) : null}
                            </div>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
