import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/context";
import { SOCIAL } from "../content/content";
import Icon from "../ui/Icon";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="mt-32 border-t border-white/10">
      <div className="container-page flex flex-col items-center justify-between gap-4 py-8 text-sm text-zinc-500 sm:flex-row">
        <p>
          © {new Date().getFullYear()} {t.footer.rights}
        </p>
        <div className="flex items-center gap-5">
          <a href={SOCIAL.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-zinc-200">
            <Icon name="linkedin" />
          </a>
          <a href={SOCIAL.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-zinc-200">
            <Icon name="github" />
          </a>
          <Link to="/#top" className="inline-flex items-center gap-1 hover:text-zinc-200">
            {t.footer.backToTop}
            <Icon name="arrowUp" className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
