import OdometerCounter from "@/shared/elements/OdometerCounter";

type Stat = {
    count: number;
    suffix?: string;
    label: string;
    /** Indian digit grouping (2,67,744) instead of a plain number. */
    grouped?: boolean;
};

// Only figures backed by docs/company-research.md. The Uttarakhand numbers are the
// programme's own totals, not results of our work, and are labelled that way.
const AGENCY_STATS: Stat[] = [
    { count: 2024, label: "The year our kitchen opened" },
    { count: 60, suffix: "+", label: "Brands served since 2024" },
];

// Kept in their own block so they don't read as agency results.
const PROGRAMME_STATS: Stat[] = [
    { count: 267744, grouped: true, label: "Student entries" },
    { count: 140, label: "Students selected" },
];

const formatIndian = (value: number) => value.toLocaleString("en-IN");

function StatList({ stats }: { stats: Stat[] }) {
    return (
        <div className="d-flex flex-wrap justify-content-lg-start justify-content-around align-items-center gap-5">
            {stats.map((stat) => (
                <div key={stat.label} style={{ maxWidth: 320 }}>
                    <h2 className="h1">
                        <OdometerCounter
                            count={stat.count}
                            suffix={stat.suffix}
                            className="text-nowrap"
                            renderValue={stat.grouped ? (value) => formatIndian(value) : undefined}
                        />
                    </h2>
                    <p className="mb-0">{stat.label}</p>
                </div>
            ))}
        </div>
    );
}

export default function Section8() {
    return (
        <div className="container-2200">
            <section className="at-sec8-area pt-90 pb-90 bg-neutral-50 rounded-5 mx-lg-3 mx-2 mt-10">
                <div className="container">
                    <div className="row g-5 align-items-start">
                        <div className="col-lg-5">
                            <p className="neutral-500 text-uppercase fw-600 fz-font-md mb-4">Our kitchen</p>
                            <StatList stats={AGENCY_STATS} />
                        </div>
                        <div className="col-lg-7">
                            <div className="ps-lg-5" style={{ borderLeft: "1px solid rgba(128, 128, 128, 0.25)" }}>
                                <p className="neutral-500 text-uppercase fw-600 fz-font-md mb-4">
                                    The programme we worked on
                                </p>
                                <StatList stats={PROGRAMME_STATS} />
                                <p className="fz-font-md neutral-500 mb-0 pt-40">
                                    For the Government of Uttarakhand&apos;s Mukhyamantri Yuva Vidyarthi Manthan, we led the
                                    social media strategy and produced the campaign film. The entry and selection figures
                                    are the programme&apos;s own.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
