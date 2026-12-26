import { portfolioData } from "../data/portfolioData";

export default function TechMarquee() {
  const { marqueeTech } = portfolioData;
  const repeated = [...marqueeTech, ...marqueeTech];

  return (
    <div
      aria-label="Technologies used across projects"
      className="overflow-hidden border-y-2 border-[#0B192E] bg-[#0B192E] py-3.5 text-white"
    >
      <div className="marquee-track items-center gap-6 px-4">
        {repeated.map((tech, idx) => (
          <div key={`${tech}-${idx}`} className="flex shrink-0 items-center gap-6">
            <span className="font-mono-label text-xs font-semibold tracking-widest text-slate-100 uppercase sm:text-sm">
              {tech}
            </span>
            <span
              className="h-2 w-2 shrink-0 rounded-[2px] bg-[#3B82F6]"
              aria-hidden="true"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
