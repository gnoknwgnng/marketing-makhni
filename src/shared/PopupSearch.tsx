import { useMemo, useRef, useState, useSyncExternalStore } from "react";
import { Link } from "react-router-dom";
import { PORTFOLIO_ITEMS, categoryLabel, projectLink, projectName } from "@/data/portfolio";
import { TEAM } from "@/data/team";
import { SERVICES, serviceLink } from "@/data/services";
import { BLOG_POSTS, blogLink } from "@/data/blog";
import XmarkIcon from "@/shared/icons/XmarkIcon";
import useDialogFocus from "@/shared/hooks/useDialogFocus";

// Site search: looks through the main pages, the portfolio projects and the team.

type SearchEntry = { label: string; hint: string; to: string; text: string };

const PAGES: SearchEntry[] = [
  { label: "Home", hint: "Page", to: "/", text: "home marketing makhni agency" },
  { label: "About Us", hint: "Page", to: "/about", text: "about us team founders story who we are" },
  { label: "Services", hint: "Page", to: "/services", text: "services what we do branding marketing design" },
  { label: "Portfolio", hint: "Page", to: "/portfolio", text: "portfolio work projects case studies clients" },
  { label: "Blogs", hint: "Page", to: "/blogs", text: "blogs articles news insights" },
  { label: "Contact Us", hint: "Page", to: "/contact", text: "contact us email address enquiry consultation" },
  { label: "Careers", hint: "Page", to: "/careers", text: "careers jobs join the kitchen internships hiring work with us openings" },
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

const POPULAR_SEARCHES = [...SERVICES.map((service) => service.title), "Makhni Bites"];

const MAX_RESULTS = 8;

interface PopupSearchProps {
  open: boolean;
  onClose: () => void;
}

/** The full placeholder does not fit a phone-width input; use a shorter one there. */
const NARROW_QUERY = "(max-width: 575.98px)";
function subscribeNarrow(onChange: () => void) {
  const mq = window.matchMedia(NARROW_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}
const getNarrow = () => window.matchMedia(NARROW_QUERY).matches;
const getNarrowServer = () => false;

export default function PopupSearch({ open, onClose }: PopupSearchProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const narrow = useSyncExternalStore(subscribeNarrow, getNarrow, getNarrowServer);

  // Focus the input on open, keep Tab inside the popup, restore focus on close.
  useDialogFocus(open, panelRef, inputRef);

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
      <div className={`at-search-body-overlay ${open ? "active" : ""}`} aria-hidden="true" onClick={close} />
      <div
        ref={panelRef}
        id="mm-search"
        className={`at-search-form-toggle ${open ? "active" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Search"
        inert={!open}
      >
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
                  <XmarkIcon size={32} />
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
                      placeholder={narrow ? "Search the site…" : "Search projects, pages and people…"}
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
                    {results.length ? null : (
                      <p className="fz-font-lg mt-3 mb-0">
                        <Link to="/contact" onClick={close}>
                          Ask us instead
                        </Link>
                      </p>
                    )}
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
