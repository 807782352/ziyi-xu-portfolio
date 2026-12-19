import { useLanguage } from "../i18n/context";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

export default function About() {
  const { t } = useLanguage();
  const a = t.about;

  return (
    <section id="about" className="container-page">
      <div className="grid gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16">
        <Reveal className="order-2 md:order-1">
          <img
            src="/images/hero-image.webp"
            alt={a.photoAlt}
            loading="lazy"
            className="aspect-[4/5] w-full max-w-sm rounded-2xl border border-white/10 object-cover grayscale-[20%]"
          />
        </Reveal>

        <div className="order-1 md:order-2">
          <SectionHeading label={a.label} title={a.title} />
          <div className="space-y-5 leading-relaxed text-zinc-400">
            {a.paragraphs.map((p, i) => (
              <Reveal as="p" key={i} delay={i * 60}>
                {p}
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
