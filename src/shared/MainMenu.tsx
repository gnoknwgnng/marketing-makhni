import { NavLink } from "react-router-dom";
import { MainMenuRootList } from "@/shared/mobile-menu/MobileMenuCloneContext";
import { servicesBar } from "@/shared/services-bar/ServicesBar";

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
      <span className="text-2">{label}</span>
    </span>
  );
}

export default function MainMenu() {
  return (
    <MainMenuRootList>
      {NAV_ITEMS.map((item) => (
        <li
          key={item.to}
          {...(item.to === "/services"
            ? { onMouseEnter: servicesBar.open, onMouseLeave: servicesBar.leave, onFocus: servicesBar.open }
            : {})}
        >
          <NavLink to={item.to} className={({ isActive }) => (isActive ? "active" : undefined)}>
            <LinkSwap label={item.label} />
          </NavLink>
        </li>
      ))}
    </MainMenuRootList>
  );
}
