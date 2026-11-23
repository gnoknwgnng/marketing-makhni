import { NavLink } from "react-router-dom";
import { MainMenuRootList } from "@/shared/mobile-menu/MobileMenuCloneContext";
import {
  SERVICES_BAR_ID,
  SERVICES_TOGGLE_ID,
  servicesBar,
  useServicesBarOpen,
} from "@/shared/services-bar/servicesBarData";
import { SERVICES, serviceLink } from "@/data/services";

type Item = { to: string; label: string };

const NAV_ITEMS: Item[] = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/blogs", label: "Blogs" },
  { to: "/contact", label: "Contact Us" },
];

function LinkSwap({ label }: { label: string }) {
  return (
    <span className="at-link-swap">
      <span className="text-1">{label}</span>
      <span className="text-2" aria-hidden="true">
        {label}
      </span>
    </span>
  );
}

/**
 * Services submenu. Hidden in the desktop nav (the hover bar does that job
 * there); MenuClone turns it into an expandable list in the mobile menus.
 */
function ServicesSubmenu() {
  return (
    <ul className="at-submenu">
      <li>
        <NavLink to="/services" end>
          View all services
        </NavLink>
      </li>
      {SERVICES.map((service) => (
        <li key={service.slug}>
          <NavLink to={serviceLink(service)}>{service.title}</NavLink>
        </li>
      ))}
    </ul>
  );
}

/** Keyboard/screen-reader toggle for the services bar (desktop only). */
function ServicesBarToggle() {
  const open = useServicesBarOpen();
  return (
    <button
      type="button"
      id={SERVICES_TOGGLE_ID}
      className="mm-services-toggle mm-desktop-only"
      aria-label="Show services"
      aria-expanded={open}
      aria-controls={SERVICES_BAR_ID}
      onClick={() => (open ? servicesBar.close() : servicesBar.openWithFocus())}
    >
      <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true" focusable="false">
        <path d="M1.5 3.5L5 7l3.5-3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}

export default function MainMenu() {
  return (
    <MainMenuRootList>
      {NAV_ITEMS.map((item) => {
        const isServices = item.to === "/services";
        return (
          <li
            key={item.to}
            {...(isServices ? { onMouseEnter: servicesBar.open, onMouseLeave: servicesBar.leave } : {})}
          >
            <NavLink to={item.to} className={({ isActive }) => (isActive ? "active" : undefined)}>
              <LinkSwap label={item.label} />
            </NavLink>
            {isServices ? (
              <>
                <ServicesBarToggle />
                <ServicesSubmenu />
              </>
            ) : null}
          </li>
        );
      })}
    </MainMenuRootList>
  );
}
