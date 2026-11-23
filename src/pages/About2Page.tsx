import PageMeta from "@/seo/PageMeta";
import Section1 from "@/shared/sections/about-2/Section1";
import Section2 from "@/shared/sections/about-2/Section2";
import OurStory from "@/shared/sections/about-2/OurStory";
import Section5 from "@/shared/sections/about-2/Section5";
import Section6 from "@/shared/sections/about-1/Section4";

export default function About2Page() {
  return (
    <>
      <PageMeta
        title="About Us - Marketing Makhni"
        description="Meet the founders and team behind Marketing Makhni, the strategists, designers, writers and filmmakers who build and grow brands."
      />
      <Section1 />
      <OurStory />
      <Section2 />
      <Section5 />
      <Section6 />
    </>
  );
}
