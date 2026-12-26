import { Code2, Globe, Smartphone, Wrench } from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import MotionSection from "./MotionSection";
import SectionHeader from "./SectionHeader";

const iconMap = {
  code: Code2,
  globe: Globe,
  smartphone: Smartphone,
  wrench: Wrench,
};

export default function Skills() {
  const { skills } = portfolioData;

  return (
    <section id="skills" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <MotionSection>
          <SectionHeader
            code={skills.sectionCode}
            eyebrow={skills.sectionEyebrow}
            title="Skills &"
            accentTitle="Capabilities"
          />

          <div className="grid gap-5 sm:grid-cols-2">
            {skills.groups.map((group, idx) => {
              const Icon = iconMap[group.icon] || Code2;
              const isBlueTile = idx % 2 === 0;

              return (
                <div
                  key={group.category}
                  className="editorial-card rounded-xl p-6 transition-transform duration-150 hover:-translate-y-0.5"
                >
                  <div className="flex items-start gap-3.5">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-md border-2 border-[#0B192E] text-white ${
                        isBlueTile ? "bg-[#1D4ED8]" : "bg-[#0B192E]"
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-mono-label text-[11px] font-semibold tracking-wider text-[#526075] uppercase">
                        {group.number} &middot; {group.countLabel}
                      </p>
                      <h3 className="font-display mt-0.5 text-2xl font-extrabold uppercase text-[#0B192E]">
                        {group.category}
                      </h3>
                    </div>
                  </div>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="font-mono-label inline-flex items-center gap-2 rounded-md border border-[#0B192E]/25 bg-[#F7F8FA] px-3 py-1.5 text-xs font-semibold text-[#0B192E]"
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-[#1D4ED8]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </MotionSection>
      </div>
    </section>
  );
}
