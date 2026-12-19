import { useLanguage } from "../i18n/context";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

export default function Skills() {
  const { t } = useLanguage();
  const s = t.skills;

  return (
    <section id="skills" className="container-page">
      <SectionHeading label={s.label} title={s.title} />
      <div className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-2">
        {s.groups.map((g, i) => (
          <div key={g.name} className="bg-ink-950 p-6 md:p-8">
            <Reveal delay={i * 60}>
              <h3 className="font-display text-base font-semibold text-zinc-50">{g.name}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <li key={item} className="chip">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}
