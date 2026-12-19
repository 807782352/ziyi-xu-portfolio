import { Link } from "react-router-dom";
import { NAV_LINKS } from "../features/Navbar/navLinks";

const ICONS_STYLE =
  "hover:yellow-red rounded-full bg-slate-100 p-2 transition-transform duration-300 ease-in-out hover:scale-110 cursor-pointer";

const LINKS_STYLE =
  "w-fit px-2 py-1 hover:yellow-red hover:font-extrabold hover:rounded-lg hover:text-slate-900 hover:scale-110 transition ease-in-out duration-300";

const SOCIAL_LINKS = [
  {
    href: "https://www.facebook.com/ziyi.xu.144/",
    icon: "/svg/icons8-facebook.svg",
    label: "Facebook",
  },
  {
    href: "https://github.com/807782352",
    icon: "/svg/icons8-github.svg",
    label: "GitHub",
  },
  {
    href: "https://www.linkedin.com/in/ziyi-xu/",
    icon: "/svg/icons8-linkedin.svg",
    label: "LinkedIn",
  },
];

export default function Footer() {
  return (
    <footer className="container mx-auto">
      <div className="flex flex-col gap-4 text-slate-100">
        <div className="footerIcons flex justify-center gap-8 self-center">
          {SOCIAL_LINKS.map(({ href, icon, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
            >
              <img
                className={ICONS_STYLE}
                src={icon}
                alt={`${label} logo`}
                loading="lazy"
              />
            </a>
          ))}
        </div>
        <nav className="footerNav flex flex-wrap justify-center gap-x-8 gap-y-2 self-center">
          {NAV_LINKS.map(({ url, title }) => (
            <Link to={`/${url}`} key={url}>
              <span className={LINKS_STYLE}>{title}</span>
            </Link>
          ))}
        </nav>
      </div>
      <div className="mt-4 flex w-full justify-center border-t-2 border-slate-100 p-4 text-slate-100">
        <p>
          Copyright &copy; {new Date().getFullYear()}; Made with ❤️ by{" "}
          <span className="yellow-red bg-clip-text font-bold text-transparent">
            Ziyi Xu
          </span>
        </p>
      </div>
    </footer>
  );
}
