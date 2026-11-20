import PageMeta from "@/seo/PageMeta";
import Section1 from "@/shared/sections/blog-details/Section1";
import Section2 from "@/shared/sections/blog-details/Section2";

export default function BlogDetailsPage() {
  return (
    <>
      <PageMeta
        title="Blog - Marketing Makhni"
        description="Ideas and notes on branding, design and marketing from the Marketing Makhni team."
      />
                <Section1 />
                <Section2 />
            
    </>
  );
}
