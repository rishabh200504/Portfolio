export default function SectionHeader({ code, eyebrow, title, accentTitle }) {
  return (
    <div className="mb-10">
      <div className="mb-3 flex flex-wrap items-center gap-3">
        <span className="font-mono-label inline-flex items-center rounded-sm bg-[#0B192E] px-2.5 py-1 text-xs font-semibold tracking-wider text-white">
          {code}
        </span>
        <span className="font-mono-label text-xs font-semibold uppercase tracking-widest text-[#526075]">
          {eyebrow}
        </span>
        <div className="hidden h-px flex-1 bg-[#0B192E]/15 sm:block" aria-hidden="true" />
      </div>
      <h2 className="font-display text-4xl font-extrabold uppercase leading-none text-[#0B192E] sm:text-5xl">
        {title}{" "}
        {accentTitle && <span className="text-[#1D4ED8]">{accentTitle}</span>}
      </h2>
    </div>
  );
}
