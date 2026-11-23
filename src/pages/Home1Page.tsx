import PageMeta from "@/seo/PageMeta";
import ClientLogos from "@/shared/sections/clients/ClientLogos";
import ServiceImageHoverEffect from "@/shared/effects/ServiceImageHoverEffect";
import Section1 from "@/shared/sections/index-1/Section1";
import Section2 from "@/shared/sections/index-1/Section2";
import Section4 from "@/shared/sections/index-1/Section4";
import Section5 from "@/shared/sections/index-1/Section5";
import Section7 from "@/shared/sections/index-1/Section7";
import Section8 from "@/shared/sections/index-1/Section8";
import Section9 from "@/shared/sections/index-1/Section9";
import Section10 from "@/shared/sections/index-1/Section10";
import Section11 from "@/shared/sections/index-1/Section11";
import Section12 from "@/shared/sections/index-1/Section12";
import Section13 from "@/shared/sections/index-1/Section13";
import WhoWeCookFor from "@/shared/sections/content/WhoWeCookFor";
import ProcessStrip from "@/shared/sections/content/ProcessStrip";

export default function Home1Page() {
  return (
    <>
      <PageMeta
        title="Marketing Makhni - Creative Marketing Agency"
        description="Marketing Makhni is a full-service marketing and PR agency in Noida. Your Brand, Our Flavours: brand identity, content, campaigns, PR and growth for founders and brands."
      />
                <Section1 />
                <Section2 />
                <ServiceImageHoverEffect>
                    <Section4 />
                </ServiceImageHoverEffect>
                <Section5 />
                <ClientLogos />
                <WhoWeCookFor />
                <Section7 />
                <Section8 />
                <Section9 />
                <Section10 />
                <ProcessStrip />
                <Section11 />
                <Section12 />
                <Section13 />
            
    </>
  );
}
