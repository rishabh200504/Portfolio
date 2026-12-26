import { Award, BadgeCheck, Trophy } from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import MotionSection from "./MotionSection";
import SectionHeader from "./SectionHeader";

export default function Achievements() {
  const { achievements } = portfolioData;

  return (
    <section id="achievements" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <MotionSection>
          <SectionHeader
            code={achievements.sectionCode}
            eyebrow={achievements.sectionEyebrow}
            title="Certifications &"
            accentTitle="Honors"
          />

          {/* Highlighted Hackathon Win Banner First */}
          <div className="mb-8 rounded-xl border-2 border-[#0B192E] bg-[#0B192E] p-6 text-white shadow-[5px_5px_0px_#1D4ED8] sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#1D4ED8] text-white">
                  <Trophy className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono-label text-[11px] font-bold tracking-widest text-blue-300 uppercase">
                    {achievements.featured.badge}
                  </p>
                  <h3 className="font-display mt-1 text-2xl font-extrabold uppercase sm:text-3xl">
                    {achievements.featured.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-300">
                    {achievements.featured.detail}
                  </p>
                </div>
              </div>

              <span className="font-mono-label inline-flex items-center gap-1.5 rounded-md border border-[#3B82F6] bg-[#1D4ED8]/25 px-3 py-1.5 text-xs font-bold tracking-wider text-blue-200 uppercase">
                <Award className="h-4 w-4" aria-hidden="true" />
                <span>Hackathon Winner</span>
              </span>
            </div>
          </div>

          {/* Numbered Credentials & Competitions Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {achievements.items.map((item) => (
              <div
                key={item.title}
                className="editorial-card flex flex-col justify-between rounded-xl p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono-label rounded-sm px-2.5 py-1 text-[10px] font-bold tracking-wider text-white uppercase ${
                        item.category === "COMPETITION" ? "bg-[#1D4ED8]" : "bg-[#0B192E]"
                      }`}
                    >
                      {item.issuer}
                    </span>
                    <span className="font-mono-label text-xs font-semibold text-[#526075]">
                      {item.number}
                    </span>
                  </div>

                  <p className="font-mono-label mt-4 text-[10px] font-bold tracking-widest text-[#1D4ED8] uppercase">
                    {item.category}
                  </p>
                  <h3 className="font-display mt-1 text-xl font-extrabold uppercase leading-snug text-[#0B192E]">
                    {item.title}
                  </h3>
                </div>

                <p className="font-mono-label mt-4 flex items-center gap-1.5 text-[11px] font-medium text-[#526075]">
                  <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
                  <span>{item.detail}</span>
                </p>
              </div>
            ))}
          </div>
        </MotionSection>
      </div>
    </section>
  );
}
