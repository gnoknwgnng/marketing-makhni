import PageMeta from "@/seo/PageMeta";
import ClientLogos from "@/shared/sections/clients/ClientLogos";
import Section1 from "@/shared/sections/portfolio-3/Section1";
import FaqSection from "@/shared/sections/about-3/Section7";

export default function Portfolio3Page() {
    return (
        <>
            <PageMeta
                title="Portfolio - Marketing Makhni"
                description="Fresh out of the Marketing Makhni kitchen: branding, packaging, a landing page, reels, posters and on-ground work for Silk Tea, Headshot, Trip Trip, Inclusif and more."
            />
            <Section1 />
            <ClientLogos />
            <FaqSection />
        </>
    );
}
