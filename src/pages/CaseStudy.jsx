import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useLanguage } from "../i18n/context";
import { CASE_STUDIES } from "../content/projects";
import CaseStudyCover from "../features/Project/CaseStudyCover";
import Reveal from "../ui/Reveal";
import Icon from "../ui/Icon";

function Block({ title, children }) {
  return (
    <Reveal className="grid gap-4 border-t border-white/10 py-10 md:grid-cols-[200px_1fr] md:gap-10">
      <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-orange-400 md:pt-1">{title}</h2>
      <div className="leading-relaxed text-zinc-300">{children}</div>
    </Reveal>
  );
}

function List({ items, numbered = false }) {
  const Tag = numbered ? "ol" : "ul";
  return (
    <Tag className="space-y-3">
      {items.map((item, i) => (
        <li key={item} className="flex gap-4">
          <span className="mt-0.5 shrink-0 font-mono text-xs text-zinc-500">
            {numbered ? String(i + 1).padStart(2, "0") : "—"}
          </span>
          <span>{item}</span>
        </li>
      ))}
    </Tag>
  );
}

export default function CaseStudy() {
  const { slug } = useParams();
  const { t, lang } = useLanguage();
  const cs = t.caseStudy;

  const index = CASE_STUDIES.findIndex((c) => c.slug === slug);
  const study = CASE_STUDIES[index];
  const next = CASE_STUDIES[(index + 1) % CASE_STUDIES.length];

  useEffect(() => {
    if (study) document.title = `${study[lang].title} — Ziyi Xu`;
    return () => {
      document.title = t.meta.title;
    };
  }, [study, lang, t.meta.title]);

  if (!study) {
    return (
      <main className="container-page flex min-h-[70vh] flex-col items-start justify-center gap-6 pt-32">
        <p className="text-zinc-400">{cs.notFound}</p>
        <Link to="/#projects" className="link-underline text-zinc-100">
          {cs.back}
        </Link>
      </main>
    );
  }

  const c = study[lang];

  return (
    <main className="container-page pt-28 md:pt-36">
      <Link
        to="/#projects"
        className="inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-zinc-100"
      >
        <Icon name="arrowLeft" />
        {cs.back}
      </Link>

      <header className="mt-10 max-w-3xl animate-fade-up">
        <p className="eyebrow">{c.org}</p>
        <h1 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-zinc-50 md:text-5xl">
          {c.title}
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-zinc-400">{c.summary}</p>
      </header>

      <div className="card mt-12 overflow-hidden animate-fade-up [animation-delay:120ms]">
        <CaseStudyCover cover={study.cover} label={c.metricLabel} className="h-56 md:h-72" />
        <dl className="grid divide-y divide-white/10 border-t border-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {[
            [cs.role, c.role],
            [cs.period, c.period],
            [cs.org, c.org],
          ].map(([k, v]) => (
            <div key={k} className="p-5 md:p-6">
              <dt className="font-mono text-xs uppercase tracking-wider text-zinc-500">{k}</dt>
              <dd className="mt-1.5 text-sm text-zinc-200">{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-16 max-w-4xl">
        <Block title={cs.context}>
          <div className="space-y-4">
            {c.context.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Block>
        <Block title={cs.approach}>
          <List items={c.approach} numbered />
        </Block>
        <Block title={cs.outcome}>
          <List items={c.outcome} />
        </Block>
        <Block title={cs.stack}>
          <ul className="flex flex-wrap gap-2">
            {study.stack.map((s) => (
              <li key={s} className="chip">
                {s}
              </li>
            ))}
          </ul>
        </Block>
      </div>

      {next && next.slug !== study.slug && (
        <Link
          to={`/projects/${next.slug}`}
          className="card group mt-16 flex items-center justify-between gap-6 p-6 transition-colors hover:border-white/25 md:p-8"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">{cs.next}</p>
            <p className="mt-2 font-display text-xl font-semibold text-zinc-50">{next[lang].title}</p>
          </div>
          <Icon name="arrowRight" className="h-6 w-6 shrink-0 text-orange-300 transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </main>
  );
}
