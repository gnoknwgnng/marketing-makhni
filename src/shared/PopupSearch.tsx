import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { PORTFOLIO_CATEGORIES, PORTFOLIO_ITEMS, categoryLabel, projectLink, projectName } from "@/data/portfolio";
import { TEAM } from "@/data/team";
import { SERVICES, serviceLink } from "@/data/services";
import { BLOG_POSTS, blogLink } from "@/data/blog";

// Site search: looks through the main pages, the portfolio projects and the team.

type SearchEntry = { label: string; hint: string; to: string; text: string };

const PAGES: SearchEntry[] = [
  { label: "Home", hint: "Page", to: "/", text: "home marketing makhni agency" },
  { label: "About Us", hint: "Page", to: "/about", text: "about us team founders story who we are" },
  { label: "Services", hint: "Page", to: "/services", text: "services what we do branding marketing design" },
  { label: "Portfolio", hint: "Page", to: "/portfolio", text: "portfolio work projects case studies clients" },
  { label: "Blogs", hint: "Page", to: "/blogs", text: "blogs articles news insights" },
  { label: "Contact Us", hint: "Page", to: "/contact", text: "contact us email address enquiry consultation" },
];

const ENTRIES: SearchEntry[] = [
  ...PAGES,
  ...PORTFOLIO_ITEMS.map((item) => ({
    label: projectName(item),
    hint: item.categories.map(categoryLabel).join(", "),
    to: projectLink(item),
    text: [item.client, item.title, item.description, ...item.categories.map(categoryLabel)].join(" ").toLowerCase(),
  })),
  ...SERVICES.map((service) => ({
    label: service.title,
    hint: "Service",
    to: serviceLink(service),
    text: [service.short, service.intro, ...service.offerings].join(" ").toLowerCase(),
  })),
  ...BLOG_POSTS.map((post) => ({
    label: post.title,
    hint: `Blog · ${post.author}`,
    to: blogLink(post),
    text: [post.excerpt, post.author].join(" ").toLowerCase(),
  })),
  ...TEAM.map((member) => ({
    label: member.name,
    hint: member.role,
    to: "/about",
    text: `${member.name} ${member.role} ${member.department} team`.toLowerCase(),
  })),
];

const POPULAR_SEARCHES = PORTFOLIO_CATEGORIES.map((category) => category.label);

const MAX_RESULTS = 8;

interface PopupSearchProps {
  open: boolean;
  onClose: () => void;
}

export default function PopupSearch({ open, onClose }: PopupSearchProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 150);
    return () => window.clearTimeout(timer);
  }, [open]);

  const results = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    return ENTRIES.filter((entry) => {
      const haystack = `${entry.label.toLowerCase()} ${entry.text}`;
      return words.every((word) => haystack.includes(word));
    }).slice(0, MAX_RESULTS);
  }, [query]);

  const close = () => {
    setQuery("");
    onClose();
  };

  return (
    <>
      <div
        className={`at-search-body-overlay ${open ? "active" : ""}`}
        onClick={close}
        onKeyDown={(e) => e.key === "Escape" && close()}
        role="button"
        tabIndex={0}
        aria-label="Close search"
      />
      <div className={`at-search-form-toggle ${open ? "active" : ""}`}>
        <div className="container">
          <div className="row mb-60">
            <div className="col-lg-12">
              <div className="at-search-top d-flex justify-content-between align-items-center">
                <div className="at-header-logo at-search-logo">
                  <Link to="/" className="d-inline-flex align-items-center text-decoration-none" onClick={close}>
                    <img src="/assets/imgs/MM circle Full Logo.svg" alt="Marketing Makhni" style={{ height: "35px", width: "auto" }} />
                  </Link>
                </div>
                <button type="button" className="at-search-close" onClick={close} aria-label="Close search">
                  <i className="fa-light fa-xmark" />
                </button>
              </div>
            </div>
          </div>
          <div className="row justify-content-center">
            <div className="col-lg-12">
              <div className="at-search-form">
                <form role="search" onSubmit={(e) => e.preventDefault()}>
                  <div className="at-search-form-input">
                    <input
                      ref={inputRef}
                      type="search"
                      placeholder="Search projects, pages and people…"
                      aria-label="Search the site"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                    />
                    <span className="at-search-focus-border" />
                  </div>
                </form>
              </div>
            </div>
            <div className="col-12">
              <div className="at-categories" aria-live="polite">
                {query.trim() ? (
                  <>
                    <h3 className="at-categories-title">
                      {results.length ? "Results" : `Nothing found for “${query.trim()}”`}
                    </h3>
                    <ul className="list-unstyled m-0 p-0">
                      {results.map((entry) => (
                        <li key={`${entry.to}-${entry.label}`} className="border-bottom-100 py-3">
                          <Link
                            to={entry.to}
                            onClick={close}
                            className="d-flex flex-wrap justify-content-between align-items-baseline gap-2 text-decoration-none"
                          >
                            <span className="fz-font-xl fw-500 neutral-900">{entry.label}</span>
                            <span className="fz-font-sm neutral-500">{entry.hint}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <>
                    <h3 className="at-categories-title">Popular searches</h3>
                    <ul className="at-categories-list">
                      {POPULAR_SEARCHES.map((label) => (
                        <li key={label}>
                          <button
                            type="button"
                            className="at-categories-item bg-transparent"
                            onClick={() => setQuery(label)}
                          >
                            {label}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
