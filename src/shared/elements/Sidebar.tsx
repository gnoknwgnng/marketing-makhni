import ArticleCard3 from "@/shared/cards/ArticleCard3";
import { BLOG_POSTS, blogLink, formatDate } from "@/data/blog";

// Latest Makhni Bites posts, shown beside the blog list and on each post page.
const FLASH_NEWS =BLOG_POSTS.slice(0, 5).map((post) => ({
    linkPost: blogLink(post),
    img: post.image,
    title: post.title,
    date: formatDate(post.date),
}));

export default function Sidebar() {
    return (
        <div className="sidebar_right">
            <span className="neutral-500 fw-600 fz-font-md text-uppercase">Fresh from the kitchen</span>
            <div className="blog-card-3-wrap">
                {FLASH_NEWS.map((item, i) => (
                    <ArticleCard3
                        key={`${item.img}-${i}`}
                        card={{
                            img: item.img,
                            linkPost: item.linkPost,
                            title: item.title,
                            date: item.date,
                        }}
                    />
                ))}
            </div>
        </div>
    );
}
