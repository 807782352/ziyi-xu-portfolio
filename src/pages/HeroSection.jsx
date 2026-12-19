import { useLanguage } from "../i18n/context";
import Button from "../ui/Button";
import Icon from "../ui/Icon";

export default function HeroSection() {
  const { t } = useLanguage();
  const h = t.hero;

  return (
    <section id="top" className="relative overflow-hidden pt-32 md:pt-40">
      {/* soft glow behind the hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-orange-500/10 blur-[120px]"
      />

      <div className="container-page relative">
        <div className="grid items-center gap-12 md:grid-cols-[1fr_auto] md:gap-16">
          <div className="animate-fade-up">
            <p className="eyebrow">{h.eyebrow}</p>
            <h1 className="mt-5 font-display text-[2.75rem] font-semibold leading-[1.08] tracking-tight text-zinc-50 sm:text-6xl lg:text-7xl">
              {h.titleLead}
              <br />
              <span className="brand-gradient bg-clip-text text-transparent">{h.titleAccent}</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 md:text-lg">
              {h.subtitle}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button to="/#projects">
                {h.ctaPrimary}
                <Icon name="arrowRight" />
              </Button>
              <Button to="/#contact" variant="secondary">
                {h.ctaSecondary}
              </Button>
            </div>
          </div>

          <div className="animate-fade-up justify-self-center [animation-delay:150ms] md:justify-self-end">
            <div className="relative">
              <div className="brand-gradient absolute -inset-1 rounded-full opacity-40 blur-xl" />
              <img
                src="/images/self-image.webp"
                alt={h.photoAlt}
                width={288}
                height={288}
                className="relative h-56 w-56 rounded-full border border-white/10 object-cover md:h-72 md:w-72"
              />
            </div>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:mt-24 lg:grid-cols-4">
          {h.stats.map((s, i) => (
            <div key={s.value} className="bg-ink-950 p-5 md:p-6">
              <div className="animate-fade-up" style={{ animationDelay: `${250 + i * 80}ms` }}>
                <p className="font-display text-2xl font-semibold text-zinc-50 md:text-3xl">{s.value}</p>
                <p className="mt-1 text-xs leading-snug text-zinc-500 md:text-sm">{s.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
