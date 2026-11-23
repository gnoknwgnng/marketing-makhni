import { EXTERNAL_LINK } from "@/data/site";
import { TEAM } from "@/data/team";

// About page: where Marketing Makhni comes from, and the three people who run the kitchen.

const LEADER_NOTES: Record<string, string> = {
    "samir-passi":
        "Samir founded Marketing Makhni in 2024 and keeps it cooking for founders who are just getting started. His promise: brand stories that stick like the smell of a good tadka.",
    "kanan-gangwar":
        "Kanan co-founded Marketing Makhni in 2024 and describes his job as “Cooking Hard”. From our own LinkedIn banner to the beer-fest standees, he wants work that doesn't just look good but sticks with you.",
    "mayank-dhulia":
        "“Helping businesses find clarity before they find growth.” Mayank brings an e-commerce and key-account background to the table, and a firm belief that most brands don’t have a marketing problem. They have a clarity problem.",
};

export default function OurStory() {
    const leaders = TEAM.filter((member) => member.isFounder || member.department === "Leadership");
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
                            Marketing Makhni is a full-service marketing and PR agency, started in 2024 in Delhi NCR. Our
                            motto has been the same since our very first post: Your Brand, Our Flavours.
                        </p>
                        <p className="fz-font-lg neutral-500">
                            From the early days, we knew who we wanted to cook for: entrepreneurs who were just starting
                            out.
                        </p>
                        <p className="fz-font-lg neutral-500">
                            Our first client came through a referral, on a tight budget. We charged less than we should
                            have, because trust had to come first. Bigger kitchens followed: brand identities and
                            packaging, on-ground work for Panthera (Alcoverse) at the Great Indian Beer Fest, Delhi, and
                            the social media strategy and campaign film for the Government of Uttarakhand&apos;s
                            Mukhyamantri Yuva Vidyarthi Manthan.
                        </p>
                        <p className="fz-font-lg neutral-500 mb-0">
                            The plan from here? To become India&apos;s most flavourful marketing agency. We don&apos;t just
                            run campaigns. We build flavours.
                        </p>
                    </div>
                </div>
                <div className="row pb-30">
                    <div className="col-12">
                        <h3 className="fw-500 mb-0">Who runs the kitchen</h3>
                    </div>
                </div>
                <div className="row g-4">
                    {leaders.map((leader) => (
                        <div key={leader.slug} className="col-lg-4 col-md-6">
                            <div
                                className="h-100 d-flex flex-column gap-4 p-4 rounded-5"
                                style={{ border: "1px solid rgba(128,128,128,.25)" }}
                            >
                                {leader.photo ? (
                                    <img
                                        src={leader.photo}
                                        alt={leader.name}
                                        width={140}
                                        height={140}
                                        loading="lazy"
                                        className="rounded-4 flex-shrink-0"
                                        style={{ width: 140, height: 140, objectFit: "cover" }}
                                    />
                                ) : null}
                                <div className="d-flex flex-column flex-grow-1">
                                    <h4 className="fw-600 mb-1">{leader.name}</h4>
                                    <p className="neutral-500 fz-font-md mb-3">{leader.role}</p>
                                    <p className="neutral-900 mb-3">{LEADER_NOTES[leader.slug] ?? ""}</p>
                                    {leader.linkedin ? (
                                        <a
                                            href={leader.linkedin}
                                            {...EXTERNAL_LINK}
                                            className="border-bottom-900 neutral-900 fz-font-md mt-auto align-self-start"
                                        >
                                            Follow on LinkedIn
                                        </a>
                                    ) : null}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
