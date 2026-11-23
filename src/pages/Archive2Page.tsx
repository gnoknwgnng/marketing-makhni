import PageMeta from "@/seo/PageMeta";
import Section1 from "@/shared/sections/archive-2/Section1";
import FollowMakhniBites from "@/shared/sections/index-3/Section12";

export default function Archive2Page() {
    return (
        <>
            <PageMeta
                title="Makhni Bites - Marketing Makhni"
                description="Makhni Bites: marketing lessons from everyday India, brand breakdowns and founder notes from the Marketing Makhni kitchen."
            />
            <Section1 />
            <FollowMakhniBites />
        </>
    );
}
