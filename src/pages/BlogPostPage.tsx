import { Link, useParams } from "react-router-dom";
import PageMeta from "@/seo/PageMeta";
import NotFoundPage from "@/pages/NotFoundPage";
import Sidebar from "@/shared/elements/Sidebar";
import { AUTHORS, BLOG_POSTS, blogLink, categoryName, findPost, formatDate, type BlogBlock } from "@/data/blog";
import { EXTERNAL_LINK } from "@/data/site";

// One page per blog post, at /blogs/:slug. Posts live in src/data/blog.ts.

function Block({ block }: { block: BlogBlock }) {
    switch (block.type) {
        case "h":
            return <h4 className="fw-600 mt-50 mb-20">{block.text}</h4>;
        case "list":
            return (
                <ul className="ps-4 mb-30">
                    {block.items.map((item) => (
                        <li key={item} className="fz-font-lg neutral-900 mb-2">
                            {item}
                        </li>
                    ))}
                </ul>
            );
        case "quote":
            return (
                <blockquote
                    className="my-40 py-2 ps-4 fz-font-2xl fw-500 neutral-900"
                    style={{ borderLeft: "3px solid #e2231a" }}
                >
                    {block.text}
                </blockquote>
            );
        default:
            return <p className="fz-font-lg neutral-900 mb-25">{block.text}</p>;
    }
}

export default function BlogPostPage() {
    const { slug } = useParams();
    const post = findPost(slug);
    if (!post) return <NotFoundPage />;

    const author = AUTHORS[post.author];
    const index = BLOG_POSTS.indexOf(post);
    const newer = BLOG_POSTS[index - 1];
    const older = BLOG_POSTS[index + 1];
    const shareUrl = typeof window !== "undefined" ? window.location.href : "";
    const share = [
        { label: "Share on LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}` },
        { label: "Share on X", href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(post.title)}` },
        { label: "Share on WhatsApp", href: `https://wa.me/?text=${encodeURIComponent(`${post.title} ${shareUrl}`)}` },
    ];

    return (
        <>
            <PageMeta title={`${post.title} - Marketing Makhni`} description={post.excerpt} />
            <section className="pt-150 pb-100">
                <div className="container">
                    <div className="row">
                        <div className="col-xl-9">
                            <p className="fz-font-md neutral-500 mb-3">
                                <Link to="/blogs" className="neutral-500">
                                    Blogs
                                </Link>{" "}
                                / {categoryName(post.category)}
                            </p>
                            <h1 className="fz-ds-3 lh-1 fw-500 mb-4">{post.title}</h1>
                            <p className="fz-font-2xl neutral-500 mb-40">{post.excerpt}</p>
                            <div className="d-flex align-items-center gap-3 mb-50">
                                {author ? (
                                    <img
                                        src={author.image}
                                        alt=""
                                        width={52}
                                        height={52}
                                        className="rounded-circle"
                                        style={{ objectFit: "cover", width: 52, height: 52 }}
                                    />
                                ) : null}
                                <div>
                                    <a href={author?.linkedin} {...EXTERNAL_LINK} className="fw-600 neutral-900 d-block">
                                        {post.author}
                                    </a>
                                    <span className="neutral-500 fz-font-md">
                                        {author?.role} · {formatDate(post.date)}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="row g-5">
                        <div className="col-lg-8">
                            <div className="rounded-4 overflow-hidden mb-50">
                                <img
                                    src={post.image}
                                    alt={post.imageAlt}
                                    width={1200}
                                    height={900}
                                    className="w-100 h-auto d-block"
                                    style={{ maxHeight: 620, objectFit: "cover" }}
                                />
                            </div>
                            <article>
                                {post.body.map((block, i) => (
                                    <Block key={i} block={block} />
                                ))}
                            </article>
                            <div className="d-flex flex-wrap gap-3 border-top pt-30 mt-50">
                                {share.map((item) => (
                                    <a
                                        key={item.label}
                                        href={item.href}
                                        {...EXTERNAL_LINK}
                                        className="px-3 py-2 rounded-pill fz-font-md neutral-900"
                                        style={{ border: "1px solid rgba(128,128,128,.35)" }}
                                    >
                                        {item.label}
                                    </a>
                                ))}
                            </div>
                            <div className="row g-4 pt-60">
                                <div className="col-md-6">
                                    {older ? (
                                        <Link to={blogLink(older)} className="d-block neutral-900">
                                            <span className="neutral-500 fz-font-md text-uppercase">← Previous</span>
                                            <h6 className="fw-600 mt-2">{older.title}</h6>
                                        </Link>
                                    ) : null}
                                </div>
                                <div className="col-md-6 text-md-end">
                                    {newer ? (
                                        <Link to={blogLink(newer)} className="d-block neutral-900">
                                            <span className="neutral-500 fz-font-md text-uppercase">Next →</span>
                                            <h6 className="fw-600 mt-2">{newer.title}</h6>
                                        </Link>
                                    ) : null}
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 ps-lg-5">
                            <Sidebar />
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
