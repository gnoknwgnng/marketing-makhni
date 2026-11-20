import PageMeta from "@/seo/PageMeta";
import ClientLogos from "@/shared/sections/clients/ClientLogos";
import Section1 from "@/shared/sections/portfolio-3/Section1";
import Section2 from "@/shared/sections/about-3/Section7";

export default function Portfolio3Page() {
  return (
    <>
      <PageMeta
        title="Portfolio - Marketing Makhni"
        description="Websites, branding, product design, video, motion, influencer and social media work by Marketing Makhni for brands like Silk Tea, Headshot and Trip Trip."
      />
            <Section1 />
            <ClientLogos />
            <Section2 />
        
    </>
  );
}
