export default function SectionHeader({ title, subtitle, id }) {
  return (
    <>
      <h2 className="-mt-28 pt-28 text-center text-white" id={id}>
        <span className="border-b-2 border-orange-400 py-1 text-3xl font-bold uppercase tracking-[0.15em] sm:text-4xl sm:tracking-[0.2em]">
          {title}
        </span>
      </h2>
      <h3 className="mt-4 mb-16 text-center font-bold text-slate-300">{subtitle}</h3>
    </>
  );
}
