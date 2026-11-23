import { CONTACT_EMAIL } from "@/data/site";
import PageMeta from "@/seo/PageMeta";
import Section1 from "@/shared/sections/contact-1/Section1";

export default function Contact1Page() {
  return (
    <>
      <PageMeta
        title="Contact Us - Marketing Makhni"
        description={`Book a free consultation with Marketing Makhni, a marketing and PR agency in Noida. Email ${CONTACT_EMAIL} or DM "MAKHNI" on LinkedIn.`}
      />
      <Section1 />
    </>
  );
}
