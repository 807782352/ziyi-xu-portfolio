import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import NavLinkItem from "../features/Navbar/NavLinkItem";
import MenuOverlay from "../features/Navbar/MenuOverlay";
import DownloadButton from "../ui/DownloadButton";
import { NAV_LINKS } from "../features/Navbar/navLinks";

export default function NavBar() {
  const [navbarOpen, setNavbarOpen] = useState(false);
  const location = useLocation();

  // close the mobile menu whenever a link is clicked (the URL hash changes)
  useEffect(() => {
    setNavbarOpen(false);
  }, [location]);

  // close the mobile menu when the window grows to desktop size
  useEffect(() => {
    const mql = window.matchMedia("(min-width: 768px)");
    const onChange = (e) => e.matches && setNavbarOpen(false);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  return (
    // fixed the navbar during window scrolling
    <nav
      className={`container fixed left-0 right-0 top-0 z-[9990] mx-auto rounded-t-none bg-slate-900 px-8 py-2 ${
        navbarOpen ? "rounded-lg opacity-100" : "rounded-[28px] opacity-90"
      }`}
    >
      <div className="flex items-center justify-between text-slate-100">
        <Link to="/#home" aria-label="Back to top">
          <span className="yellow-red bg-clip-text font-maoti text-[48px] text-transparent md:text-[40px] lg:text-[48px]">
            熠
          </span>
        </Link>

        <div className="mobile-menu md:hidden">
          <button
            type="button"
            onClick={() => setNavbarOpen((open) => !open)}
            aria-label={navbarOpen ? "Close menu" : "Open menu"}
            aria-expanded={navbarOpen}
            className="flex items-center rounded px-3 py-3 text-slate-200 hover:border hover:border-white hover:text-white"
          >
            <span className="material-symbols-outlined text-[48px]">
              {navbarOpen ? "close" : "menu"}
            </span>
          </button>
        </div>

        <div className="menu hidden md:block">
          <ul className="flex items-center px-4 uppercase md:flex-row md:space-x-2 md:p-0">
            {NAV_LINKS.map((item) => (
              <NavLinkItem url={item.url} title={item.title} key={item.url} />
            ))}
          </ul>
        </div>

        <div className="hidden lg:block">
          <DownloadButton />
        </div>
      </div>

      {navbarOpen && <MenuOverlay menuItems={NAV_LINKS} />}
    </nav>
  );
}
