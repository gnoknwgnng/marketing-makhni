import OdometerCounter from "@/shared/elements/OdometerCounter";

const STATS = [
    { count: 100, suffix: "+", label: "Projects and collaborations" },
    { count: 267, suffix: "K+", label: "Entries for the Uttarakhand Yuva Manthan" },
    { count: 13, suffix: "+", label: "Brands on our client wall" },
    { count: 10, suffix: "K+", label: "Followers on LinkedIn" },
    { count: 6, suffix: "", label: "Service areas, one team" },
];

export default function Section8() {
    return (
        <div className="container-2200">
            <section className="at-sec8-area pt-90 pb-90 bg-neutral-50 rounded-5 mx-lg-3 mx-2 mt-10">
                <div className="container">
                    <div className="row">
                        <div className="col-12">
                            <div className="d-flex flex-wrap justify-content-lg-between justify-content-around align-items-center gap-4">
                                {STATS.map((stat) => (
                                    <div key={stat.label}>
                                        <h1>
                                            <OdometerCounter count={stat.count} suffix={stat.suffix} className="text-nowrap" />
                                        </h1>
                                        <p>{stat.label}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
