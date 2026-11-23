import PageMeta from "@/seo/PageMeta";
import Section1 from "@/shared/sections/about-2/Section1";
import Section2 from "@/shared/sections/about-2/Section2";
import OurStory from "@/shared/sections/about-2/OurStory";
import Section5 from "@/shared/sections/about-2/Section5";
import ContactBlock from "@/shared/sections/about-1/Section4";
import HouseRules from "@/shared/sections/content/HouseRules";

export default function About2Page() {
  return (
    <>
      <PageMeta
        title="About Us - Marketing Makhni"
        description="Meet the chefs behind Marketing Makhni, the marketing and PR agency started in 2024 in Delhi NCR. Your Brand, Our Flavours."
      />
      <Section1 />
      <OurStory />
      <HouseRules />
      <Section2 />
      <Section5 />
      <ContactBlock />
    </>
  );
}
