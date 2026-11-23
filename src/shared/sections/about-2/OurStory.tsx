import { EXTERNAL_LINK } from "@/data/site";
import { TEAM } from "@/data/team";

// About page: where Marketing Makhni comes from, in the founders' own words.

const FOUNDER_NOTES: Record<string, string> = {
    "samir-passi":
        "The first entrepreneur in my family. I skipped college placements because a Plan B would have stopped me going all in on Plan A — and I started Marketing Makhni because good brands kept struggling, not because their product was bad, but because nobody knew they existed.",
    "kanan-gangwar":
        "A designer at heart who has led design teams and creative direction before co-founding Makhni. I care about how a colour sparks a memory and how a layout tells a story without saying a word — and about ideas bigger than a post or a deliverable.",
};

export default function OurStory() {
    const founders = TEAM.filter((member) => member.isFounder);
    return (
        <section className="pt-120 pb-60">
            <div className="container">
                <div className="row g-5 pb-80">
                    <div className="col-lg-5">
                        <p className="neutral-500 text-uppercase fw-600 fz-font-md mb-3">Our story</p>
                        <h2 className="fw-500 mb-0">Not Dal Makhani. But we like the confusion.</h2>
                    </div>
                    <div className="col-lg-6 ms-auto">
                        <p className="fz-font-xl neutral-900">
                            Marketing Makhni is a full-service marketing and PR agency, founded in 2024 in Noida. We help brands
                            figure out their flavour, make it sharper, and serve it to the people who will actually care.
                        </p>
                        <p className="fz-font-lg neutral-500">
                            We tell stories, run campaigns and make things work — ideally as satisfying as a bowl of dal makhni,
                            because both need patience to be perfect. In two years we have gone from small projects and uncertain
                            beginnings to D2C launches, festival title sponsorships, clients in the Middle East and a state-wide
                            youth campaign for the Government of Uttarakhand.
                        </p>
                        <p className="fz-font-lg neutral-500 mb-0">
                            We don&apos;t do boring, textbook marketing. We do Makhni marketing: simple, relatable and full of
                            tadka — because people don&apos;t share content, they share feelings.
                        </p>
                    </div>
                </div>
                <div className="row g-4">
                    {founders.map((founder) => (
                        <div key={founder.slug} className="col-lg-6">
                            <div
                                className="h-100 d-flex flex-column flex-sm-row gap-4 p-4 rounded-5"
                                style={{ border: "1px solid rgba(128,128,128,.25)" }}
                            >
                                {founder.photo ? (
                                    <img
                                        src={founder.photo}
                                        alt={founder.name}
                                        width={160}
                                        height={160}
                                        loading="lazy"
                                        className="rounded-4 flex-shrink-0"
                                        style={{ width: 160, height: 160, objectFit: "cover" }}
                                    />
                                ) : null}
                                <div>
                                    <h4 className="fw-600 mb-1">{founder.name}</h4>
                                    <p className="neutral-500 fz-font-md mb-3">{founder.role}</p>
                                    <p className="neutral-900 mb-3">{FOUNDER_NOTES[founder.slug] ?? ""}</p>
                                    <a href={founder.linkedin} {...EXTERNAL_LINK} className="border-bottom-900 neutral-900 fz-font-md">
                                        Follow on LinkedIn
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
