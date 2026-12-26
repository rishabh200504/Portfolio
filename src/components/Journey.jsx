import { Briefcase, GraduationCap } from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import MotionSection from "./MotionSection";
import SectionHeader from "./SectionHeader";

export default function Journey() {
  const { journey } = portfolioData;

  return (
    <section id="journey" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <MotionSection>
          <SectionHeader
            code={journey.sectionCode}
            eyebrow={journey.sectionEyebrow}
            title="My"
            accentTitle="Journey"
          />

          <div className="relative space-y-6">
            {journey.items.map((item, idx) => {
              const isInternship = item.type === "INTERNSHIP";
              const Icon = isInternship ? Briefcase : GraduationCap;

              return (
                <div
                  key={`${item.title}-${item.period}-${idx}`}
                  className="grid items-start gap-4 md:grid-cols-12 md:gap-6"
                >
                  {/* Left Date & Category Column */}
                  <div className="flex flex-col items-start md:col-span-3 md:items-end md:pt-2 md:text-right">
                    <span className="font-mono-label text-xs font-bold tracking-wider text-[#0B192E] uppercase">
                      {item.period}
                    </span>
                    <span
                      className={`font-mono-label mt-1.5 inline-flex items-center gap-1.5 rounded-md border-2 border-[#0B192E] px-2.5 py-1 text-[10px] font-bold tracking-wider uppercase ${
                        isInternship
                          ? "bg-[#1D4ED8] text-white"
                          : "bg-[#0B192E] text-white"
                      }`}
                    >
                      <Icon className="h-3 w-3 shrink-0" aria-hidden="true" />
                      <span>{item.type}</span>
                    </span>
                  </div>

                  {/* Timeline Node Marker (Desktop) */}
                  <div className="relative hidden justify-center pt-3 md:col-span-1 md:flex">
                    <span className="relative z-10 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#0B192E] bg-white">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          isInternship ? "bg-[#1D4ED8]" : "bg-[#0B192E]"
                        }`}
                      />
                    </span>
                  </div>

                  {/* Right Card */}
                  <article className="editorial-card rounded-xl p-5 sm:p-6 md:col-span-8">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="font-mono-label text-[11px] font-bold tracking-wider text-[#1D4ED8] uppercase">
                          {item.organization}
                        </p>
                        <h3 className="font-display mt-1 text-2xl font-extrabold uppercase text-[#0B192E]">
                          {item.title}
                        </h3>
                      </div>

                      {item.highlight && (
                        <span className="font-mono-label rounded-sm border border-[#1D4ED8] bg-[#EFF6FF] px-2.5 py-1 text-[11px] font-bold text-[#1D4ED8]">
                          {item.highlight}
                        </span>
                      )}
                    </div>

                    {item.bullets.length > 0 && (
                      <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-[#334155]">
                        {item.bullets.map((bullet, bIdx) => (
                          <li key={bIdx}>{bullet}</li>
                        ))}
                      </ul>
                    )}
                  </article>
                </div>
              );
            })}
          </div>
        </MotionSection>
      </div>
    </section>
  );
}
