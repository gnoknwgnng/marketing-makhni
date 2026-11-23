import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useMobileMenuCloneRefs } from "@/shared/mobile-menu/useMobileMenuClone";

/**
 * Inline plus icon (no icon font). The vertical bar has its own class so the
 * open state can collapse it into a minus (see sidebar.css).
 */
const PLUS_ICON_HTML =
  '<i aria-hidden="true"><svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg"><path d="M1 7h12"/><path class="mm-toggle-v" d="M7 1v12"/></svg></i>';

/** True when a menu link should be highlighted for the current path. */
function isActiveHref(href: string | null, pathname: string) {
  if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return false;
  if (href === pathname) return true;
  return href !== "/" && pathname.startsWith(`${href}/`);
}

/**
 * Clone desktop menu (.at-mobile-menu-active > ul) into ALL offcanvas navs
 * and bind submenu toggle behavior (slideDown/slideUp) like the HTML template.
 */
export default function MenuClone() {
  const { menuSourceRef, offcanvasRootRef } = useMobileMenuCloneRefs();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    const sourceUl = menuSourceRef.current;
    const root = offcanvasRootRef.current;
    if (!sourceUl || !root) return;

    const targetNavs = root.querySelectorAll(".at-offcanvas .at-offcanvas-menu nav, .at-offcanvas-2-area .at-offcanvas-menu nav");
    if (!targetNavs.length) return;

    const slideDown = (el: HTMLElement) => {
      el.style.display = "block";
      el.style.overflow = "hidden";
      el.style.transition = "height 0.3s linear";
      const h = el.scrollHeight;
      el.style.height = "0px";
      void el.offsetHeight;
      requestAnimationFrame(() => {
        el.style.height = `${h}px`;
        const onEnd = () => {
          el.style.transition = "none";
          el.style.height = "";
          el.style.overflow = "";
          el.removeEventListener("transitionend", onEnd);
        };
        el.addEventListener("transitionend", onEnd);
      });
    };

    const slideUp = (el: HTMLElement) => {
      el.style.overflow = "hidden";
      el.style.transition = "height 0.3s linear";
      const h = el.scrollHeight;
      el.style.height = `${h}px`;
      void el.offsetHeight;
      requestAnimationFrame(() => {
        el.style.height = "0px";
        const onEnd = () => {
          el.style.display = "none";
          el.style.transition = "none";
          el.style.height = "";
          el.style.overflow = "";
          el.removeEventListener("transitionend", onEnd);
        };
        el.addEventListener("transitionend", onEnd);
      });
    };

    const setupClone = (clone: HTMLElement, opts?: { flattenLinkSwap?: boolean }) => {
      if (opts?.flattenLinkSwap) {
        // Hamburger offcanvas (.at-offcanvas-2-area) shows both .text-1 and .text-2 stacked
        // because the hover-swap CSS doesn't apply here. Flatten each <span class="at-link-swap">
        // to plain text (keep `.text-1` content only). Desktop main menu untouched.
        clone.querySelectorAll<HTMLElement>(".at-link-swap").forEach((swap) => {
          const text = swap.querySelector<HTMLElement>(".text-1")?.textContent ?? swap.textContent ?? "";
          const replacement = document.createTextNode(text);
          swap.replaceWith(replacement);
        });
      }
      // Desktop-only controls (the services bar toggle) have no place in the offcanvas.
      clone.querySelectorAll(".mm-desktop-only").forEach((el) => el.remove());
      // Items with a submenu get the template's dropdown class only here, so the
      // desktop nav keeps its plain look (the hover bar handles services there).
      clone.querySelectorAll(".at-submenu").forEach((sub) => sub.parentElement?.classList.add("has-dropdown"));
      const submenus = clone.querySelectorAll(".at-submenu");
      submenus.forEach((sub) => {
        const parentLi = sub.parentElement;
        if (!parentLi) return;
        const existingBtn = parentLi.querySelector("button.at-menu-close");
        if (existingBtn) return;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "at-menu-close";
        btn.setAttribute("aria-expanded", "false");
        const label = parentLi.querySelector(":scope > a")?.textContent?.trim();
        btn.setAttribute("aria-label", label ? `Show ${label} links` : "Toggle submenu");
        btn.innerHTML = PLUS_ICON_HTML;
        parentLi.appendChild(btn);
      });

      const toggleSubmenu = (li: Element) => {
        const sub = li.querySelector(".at-submenu") as HTMLElement | null;
        if (!sub) return;
        const isOpen = li.classList.contains("active");
        li.classList.toggle("active");
        const menuCloseBtn = li.querySelector("button.at-menu-close");
        if (menuCloseBtn) menuCloseBtn.setAttribute("aria-expanded", String(!isOpen));
        if (isOpen) slideUp(sub);
        else slideDown(sub);
      };

      const handleToggle = (e: Event) => {
        e.preventDefault();
        const target = e.target as HTMLElement;
        const btn = target.closest("button.at-menu-close");
        const link =
          target.closest(".has-dropdown > a") ||
          target.closest("li.has-dropdown ul li.menu-item-has-children > a");
        const li = (btn?.parentElement || link?.closest("li.has-dropdown") || link?.closest("li")) as Element | null;
        if (!li) return;
        const sub = li.querySelector(".at-submenu");
        if (!sub) return;
        toggleSubmenu(li);
      };

      clone.querySelectorAll(".at-submenu").forEach((sub) => {
        (sub as HTMLElement).style.display = "none";
      });

      const handleLinkClick = (e: Event) => {
        const target = e.target as HTMLElement;
        const link = target.closest("a");
        if (!link) return;
        // A parent item with a submenu only opens/closes its submenu.
        if (link.matches(".has-dropdown > a")) return;
        const href = link.getAttribute("href");
        if (href && !href.startsWith("#") && !href.startsWith("mailto:") && !href.startsWith("tel:")) {
          e.preventDefault();
          navigate(href);
          const closeButtons = document.querySelectorAll(".close-sidebar");
          closeButtons.forEach((btn) => (btn as HTMLElement).click());
        }
      };

      const allLinks = clone.querySelectorAll("a");
      allLinks.forEach((link) => link.addEventListener("click", handleLinkClick));

      const targets = clone.querySelectorAll(
        "button.at-menu-close, ul > li.has-dropdown > a, li.has-dropdown ul li.menu-item-has-children > a",
      );
      targets.forEach((el) => el.addEventListener("click", handleToggle));

      return () => {
        targets.forEach((el) => el.removeEventListener("click", handleToggle));
        allLinks.forEach((link) => link.removeEventListener("click", handleLinkClick));
      };
    };

    const cleanups: Array<() => void> = [];

    targetNavs.forEach((targetNav) => {
      const clone = sourceUl.cloneNode(true) as HTMLElement;
      targetNav.innerHTML = "";
      targetNav.appendChild(clone);
      const cleanup = setupClone(clone, { flattenLinkSwap: true });
      if (cleanup) cleanups.push(cleanup);
    });

    return () => {
      cleanups.forEach((fn) => fn());
    };
    // Refs from context are stable for the app lifetime.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // The clones are a one-time snapshot of the desktop menu, so NavLink's
  // `active` class would stay on whichever item was active at mount ("Home").
  useEffect(() => {
    const root = offcanvasRootRef.current;
    if (!root) return;
    root.querySelectorAll<HTMLAnchorElement>(".at-offcanvas-menu a").forEach((link) => {
      const active = isActiveHref(link.getAttribute("href"), pathname);
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }, [pathname, offcanvasRootRef]);

  return null;
}

