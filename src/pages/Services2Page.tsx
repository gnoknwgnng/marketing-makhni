import PageMeta from "@/seo/PageMeta";
import Section1 from "@/shared/sections/services-2/Section1";
import Section2 from "@/shared/sections/services-2/Section2";
import ServicesOverview from "@/shared/sections/services-2/ServicesOverview";
import Section3 from "@/shared/sections/services-2/Section3";
import ConsultationCta from "@/shared/components/ConsultationCta";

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
          <ConsultationCta className="p-4 p-md-5" />
        </div>
      </section>
    </>
  );
}
