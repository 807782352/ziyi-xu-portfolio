import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useLanguage } from "../i18n/context";
import Icon from "../ui/Icon";

const SECTIONS = ["about", "experience", "projects", "skills", "contact"];

function LanguageToggle({ className = "" }) {
  const { t, toggleLang } = useLanguage();
  return (
    <button
      type="button"
      onClick={toggleLang}
      aria-label={t.nav.switchLabel}
      className={`rounded-full border border-white/15 px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-orange-400/60 hover:text-orange-300 ${className}`}
    >
      {t.nav.switchTo}
    </button>
  );
}

export default function NavBar() {
  const { t } = useLanguage();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // close the mobile menu after navigating
  useEffect(() => setOpen(false), [location]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const mql = window.matchMedia("(min-width: 768px)");
    const onChange = (e) => e.matches && setOpen(false);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid ? "border-b border-white/10 bg-ink-950/85 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <nav className="container-page flex h-16 items-center justify-between">
        <Link to="/#top" aria-label="Ziyi Xu — home" className="flex items-center gap-2">
          <span className="brand-gradient bg-clip-text font-maoti text-3xl leading-none text-transparent">
            熠
          </span>
          <span className="font-display text-sm font-semibold tracking-wide text-zinc-100">
            Ziyi Xu
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-7 text-sm text-zinc-400">
            {SECTIONS.map((id) => (
              <li key={id}>
                <Link to={`/#${id}`} className="transition-colors hover:text-zinc-50">
                  {t.nav[id]}
                </Link>
              </li>
            ))}
          </ul>
          <LanguageToggle />
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <LanguageToggle />
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={open}
            className="rounded-full p-2 text-zinc-200 hover:bg-white/5"
          >
            <Icon name={open ? "close" : "menu"} className="h-6 w-6" />
          </button>
        </div>
      </nav>

      {open && (
        <ul className="container-page flex flex-col pb-6 md:hidden">
          {SECTIONS.map((id) => (
            <li key={id} className="border-b border-white/5 last:border-0">
              <Link
                to={`/#${id}`}
                className="flex items-center justify-between py-4 font-display text-lg text-zinc-100"
              >
                {t.nav[id]}
                <Icon name="arrowRight" className="h-4 w-4 text-zinc-500" />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
