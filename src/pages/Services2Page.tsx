import PageMeta from "@/seo/PageMeta";
import Section1 from "@/shared/sections/services-2/Section1";
import Section2 from "@/shared/sections/services-2/Section2";
import ServicesOverview from "@/shared/sections/services-2/ServicesOverview";
import Section5 from "@/shared/sections/services-2/Section3";
import ServiceRow from "@/shared/services-bar/ServiceRow";

export default function Services2Page() {
  return (
    <>
      <PageMeta
        title="Services - Marketing Makhni"
        description="Brand identity, creative production, websites, social media and ads, creator and PR campaigns, and marketplace growth — from a full-service marketing and PR agency in Noida."
      />
      <Section1 />
      <Section2 />
      <ServicesOverview />
      <Section5 />
      <section className="pb-120">
        <div className="container">
          <h3 className="fw-500 mb-30">Pick a service to dive in</h3>
          <ServiceRow />
        </div>
      </section>
    </>
  );
}
