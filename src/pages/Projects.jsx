import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/context";
import { CASE_STUDIES, ENGINEERING_PROJECTS } from "../content/projects";
import CaseStudyCover from "../features/Project/CaseStudyCover";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import Icon from "../ui/Icon";

function ProjectLink({ href, icon, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 text-sm text-zinc-300 transition-colors hover:text-orange-300"
    >
      <Icon name={icon} className="h-4 w-4" />
      {children}
    </a>
  );
}

export default function Projects() {
  const { t, lang } = useLanguage();
  const p = t.projects;

  return (
    <section id="projects" className="container-page">
      <SectionHeading label={p.label} title={p.title} subtitle={p.subtitle} />

      <Reveal as="h3" className="mb-6 font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">
        {p.caseStudies}
      </Reveal>
      <div className="grid gap-6 md:grid-cols-2">
        {CASE_STUDIES.map((cs, i) => {
          const c = cs[lang];
          return (
            <Reveal key={cs.slug} delay={i * 80}>
              <Link
                to={`/projects/${cs.slug}`}
                className="card group flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-white/25"
              >
                <CaseStudyCover cover={cs.cover} label={c.metricLabel} className="h-48 md:h-56" />
                <div className="flex flex-1 flex-col p-6 md:p-8">
                  <p className="text-xs text-zinc-500">
                    {c.org} · {c.period}
                  </p>
                  <h4 className="mt-2 font-display text-xl font-semibold text-zinc-50">{c.title}</h4>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-400">{c.summary}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-orange-300">
                    {p.readCaseStudy}
                    <Icon name="arrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>

      <Reveal as="h3" className="mb-6 mt-16 font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">
        {p.engineering}
      </Reveal>
      <div className="grid gap-6 sm:grid-cols-2">
        {ENGINEERING_PROJECTS.map((proj, i) => {
          const c = proj[lang];
          return (
            <Reveal key={proj.id} delay={(i % 2) * 80}>
              <article className="card flex h-full flex-col overflow-hidden">
                <div className="aspect-[16/9] overflow-hidden border-b border-white/10 bg-ink-800">
                  <img
                    src={proj.image}
                    alt={c.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h4 className="font-display text-lg font-semibold text-zinc-50">{c.title}</h4>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-400">{c.summary}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {proj.tags.map((tag) => (
                      <li key={tag} className="chip">
                        {tag}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-5 border-t border-white/10 pt-4">
                    <ProjectLink href={proj.repo} icon="github">
                      {p.code}
                    </ProjectLink>
                    {proj.demo && (
                      <ProjectLink href={proj.demo} icon="arrowUpRight">
                        {p.demo}
                      </ProjectLink>
                    )}
                    {proj.video && (
                      <ProjectLink href={proj.video} icon="play">
                        {p.video}
                      </ProjectLink>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
