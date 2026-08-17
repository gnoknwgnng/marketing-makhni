import { NavLink } from "react-router-dom";
import { MainMenuRootList } from "@/shared/mobile-menu/MobileMenuCloneContext";

type Item = { to: string; label: string };

const NAV_ITEMS: Item[] = [
  { to: "/", label: "Home" },
  { to: "/about-2", label: "About Us" },
  { to: "/services-2", label: "Services" },
  { to: "/portfolio-3", label: "Portfolio" },
  { to: "/archive-2", label: "Blogs" },
  { to: "/contact-1", label: "Contact Us" },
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
        <li key={item.to}>
          <NavLink to={item.to} className={({ isActive }) => (isActive ? "active" : undefined)}>
            <LinkSwap label={item.label} />
          </NavLink>
        </li>
      ))}
    </MainMenuRootList>
  );
}
