import PageMeta from "@/seo/PageMeta";
import Section1 from "@/shared/sections/services-2/Section1";
import Section2 from "@/shared/sections/services-2/Section2";
import ServicesOverview from "@/shared/sections/services-2/ServicesOverview";
import Section3 from "@/shared/sections/services-2/Section3";
import ServiceRow from "@/shared/services-bar/ServiceRow";

export default function Services2Page() {
  return (
    <>
      <PageMeta
        title="Services - Marketing Makhni"
        description="Brand identity and packaging, creative production, websites and landing pages, social media and ads that bring leads, events, PR and founder LinkedIn, from Marketing Makhni, a full-service marketing and PR agency in Noida."
      />
      <Section1 />
      <Section2 />
      <ServicesOverview />
      <Section3 />
      <section className="pb-120">
        <div className="container">
          <h3 className="fw-500 mb-30">Pick a dish to dig in</h3>
          <ServiceRow />
        </div>
      </section>
    </>
  );
}
