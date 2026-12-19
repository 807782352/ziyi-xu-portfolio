/** Typographic cover for a case study (no screenshot needed). */
export default function CaseStudyCover({ cover, label, className = "" }) {
  return (
    <div
      className={`relative flex flex-col justify-end overflow-hidden bg-gradient-to-br ${cover.accent} to-transparent p-6 md:p-8 ${className}`}
    >
      {/* faint grid texture */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px)] [background-size:32px_32px]"
      />
      <p className="relative font-display text-5xl font-semibold tracking-tight text-zinc-50 md:text-6xl">
        {cover.metric}
      </p>
      <p className="relative mt-1 font-mono text-xs uppercase tracking-[0.2em] text-zinc-300">{label}</p>
    </div>
  );
}
