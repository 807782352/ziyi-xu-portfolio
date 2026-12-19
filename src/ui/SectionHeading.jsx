import Reveal from "./Reveal";

export default function SectionHeading({ label, title, subtitle }) {
  return (
    <Reveal className="mb-12 max-w-2xl md:mb-16">
      <p className="eyebrow">{label}</p>
      <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-zinc-50 md:text-4xl">
        {title}
      </h2>
      {subtitle && <p className="mt-4 text-zinc-400">{subtitle}</p>}
    </Reveal>
  );
}
