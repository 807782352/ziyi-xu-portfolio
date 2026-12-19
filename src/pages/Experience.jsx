import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/context";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import Icon from "../ui/Icon";

function Logo({ src, name }) {
  if (!src) {
    return (
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 font-display text-sm font-semibold text-zinc-300">
        {name.slice(0, 1)}
      </div>
    );
  }
  return (
    <img
      src={src}
      alt=""
      loading="lazy"
      className="h-11 w-11 shrink-0 rounded-xl border border-white/10 bg-white object-contain p-1.5"
    />
  );
}

export default function Experience() {
  const { t } = useLanguage();
  const e = t.experience;

  return (
    <section id="experience" className="container-page">
      <SectionHeading label={e.label} title={e.title} />

      <ol className="relative space-y-4">
        {e.items.map((item, i) => (
          <Reveal as="li" key={item.org} delay={i * 50}>
            <article className="card grid gap-4 p-6 transition-colors hover:border-white/20 md:grid-cols-[180px_1fr] md:gap-8 md:p-8">
              <p className="font-mono text-xs uppercase tracking-wider text-zinc-500 md:pt-1">
                {item.period}
              </p>
              <div>
                <div className="flex items-start gap-4">
                  <Logo src={item.logo} name={item.org} />
                  <div>
                    <h3 className="font-display text-lg font-semibold text-zinc-50">{item.role}</h3>
                    <p className="text-sm text-zinc-400">
                      {item.org} · {item.location}
                    </p>
                  </div>
                </div>
                <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-zinc-400">
                  {item.bullets.map((b) => (
                    <li key={b} className="relative pl-5 before:absolute before:left-0 before:top-[0.6em] before:h-1 before:w-2 before:rounded-full before:bg-orange-400/70">
                      {b}
                    </li>
                  ))}
                </ul>
                {item.caseStudy && (
                  <Link
                    to={`/projects/${item.caseStudy}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-orange-300 hover:text-orange-200"
                  >
                    {t.projects.readCaseStudy}
                    <Icon name="arrowRight" />
                  </Link>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </ol>

      <Reveal>
        <h3 className="mb-6 mt-16 font-display text-xl font-semibold text-zinc-50">{e.educationTitle}</h3>
      </Reveal>
      <div className="grid gap-4 md:grid-cols-3">
        {e.education.map((ed, i) => (
          <Reveal key={ed.org} delay={i * 60} className="card flex flex-col gap-4 p-6">
            <Logo src={ed.logo} name={ed.org} />
            <div>
              <h4 className="font-display font-semibold text-zinc-50">{ed.org}</h4>
              <p className="mt-1 text-sm text-zinc-300">{ed.role}</p>
              {ed.period && (
                <p className="mt-2 font-mono text-xs uppercase tracking-wider text-zinc-500">{ed.period}</p>
              )}
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">{ed.note}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
