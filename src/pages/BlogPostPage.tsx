import { Link, useParams } from "react-router-dom";
import PageMeta from "@/seo/PageMeta";
import JsonLd from "@/seo/JsonLd";
import { blogPostingJsonLd } from "@/seo/structuredData";
import NotFoundPage from "@/pages/NotFoundPage";
import Sidebar from "@/shared/elements/Sidebar";
import { AUTHORS, BLOG_POSTS, blogLink, categoryName, findPost, formatDate, type BlogBlock } from "@/data/blog";
import { EXTERNAL_LINK, SOCIAL_URLS } from "@/data/site";

// One page per blog post, at /blogs/:slug. Posts live in src/data/blog.ts.

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
            fill="currentColor"
        />
    </svg>
);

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
            <PageMeta title={`${post.title} - Marketing Makhni`} description={post.excerpt} image={post.image} />
            <JsonLd data={blogPostingJsonLd(post)} />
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
                                        {author?.role}
                                        {formatDate(post.date) ? ` · ${formatDate(post.date)}` : null}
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
                            <aside className="bg-neutral-50 rounded-4 p-md-5 p-4 mt-50">
                                <div className="d-flex align-items-center gap-3 mb-20">
                                    <img
                                        src={author?.image ?? "/assets/imgs/MM square.png"}
                                        alt=""
                                        width={56}
                                        height={56}
                                        className="rounded-circle"
                                        style={{ objectFit: "cover", width: 56, height: 56 }}
                                    />
                                    <div>
                                        <span className="neutral-500 fz-font-md d-block">Cooked up by</span>
                                        <span className="fw-600 neutral-900">
                                            {post.author}
                                            {author ? `, ${author.role}` : ""}
                                        </span>
                                    </div>
                                </div>
                                <h5 className="fw-600 mb-15">Liked this bite?</h5>
                                <p className="fz-font-lg neutral-900 mb-30">
                                    If your brand needs a little more flavour, tell us what you&apos;re cooking. And
                                    follow us for the next Makhni Bite.
                                </p>
                                <div className="d-flex flex-wrap gap-3">
                                    <Link to="/contact" className="at-btn">
                                        <span>
                                            <span className="text-1">BOOK A FREE CONSULTATION</span>
                                            <span className="text-2" aria-hidden="true">BOOK A FREE CONSULTATION</span>
                                        </span>
                                        <i aria-hidden="true">
                                            {ARROW_SVG}
                                            {ARROW_SVG}
                                        </i>
                                    </Link>
                                    {SOCIAL_URLS.linkedin ? (
                                        <a href={SOCIAL_URLS.linkedin} {...EXTERNAL_LINK} className="at-btn">
                                            <span>
                                                <span className="text-1">FOLLOW ON LINKEDIN</span>
                                                <span className="text-2" aria-hidden="true">FOLLOW ON LINKEDIN</span>
                                            </span>
                                            <i aria-hidden="true">
                                                {ARROW_SVG}
                                                {ARROW_SVG}
                                            </i>
                                        </a>
                                    ) : null}
                                </div>
                            </aside>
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
