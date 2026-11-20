import PageMeta from "@/seo/PageMeta";
import ClientLogos from "@/shared/sections/clients/ClientLogos";
import ServiceImageHoverEffect from "@/shared/effects/ServiceImageHoverEffect";
import Section1 from "@/shared/sections/index-1/Section1";
import Section2 from "@/shared/sections/index-1/Section2";
import Section4 from "@/shared/sections/index-1/Section4";
import Section5 from "@/shared/sections/index-1/Section5";
import Section6 from "@/shared/sections/index-1/Section6";
import Section7 from "@/shared/sections/index-1/Section7";
import Section8 from "@/shared/sections/index-1/Section8";
import Section9 from "@/shared/sections/index-1/Section9";
import Section10 from "@/shared/sections/index-1/Section10";
import Section11 from "@/shared/sections/index-1/Section11";
import Section12 from "@/shared/sections/index-1/Section12";
import Section13 from "@/shared/sections/index-1/Section13";

export default function Home1Page() {
  return (
    <>
      <PageMeta
        title="Marketing Makhni - Creative Marketing Agency"
        description="Marketing Makhni is a creative marketing agency in Noida. Brand identity, creative production, digital design and growth marketing for brands that want to be remembered."
      />
                <Section1 />
                <Section2 />
                <ServiceImageHoverEffect>
                    <Section4 />
                </ServiceImageHoverEffect>
                <Section5 />
                <ClientLogos />
                <Section6 />
                <Section7 />
                <Section8 />
                <Section9 />
                <Section10 />
                <Section11 />
                <Section12 />
                <Section13 />
            
    </>
  );
}
