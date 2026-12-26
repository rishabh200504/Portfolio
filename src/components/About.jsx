import { portfolioData } from "../data/portfolioData";
import MotionSection from "./MotionSection";
import SectionHeader from "./SectionHeader";

export default function About() {
  const { about, profile } = portfolioData;

  return (
    <section id="about" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <MotionSection>
          <SectionHeader
            code={about.sectionCode}
            eyebrow={about.sectionEyebrow}
            title="About"
            accentTitle="Me"
          />

          <div className="editorial-card overflow-hidden rounded-xl">
            <div className="grid lg:grid-cols-12">
              {/* Left Story & Quick Facts */}
              <div className="p-6 sm:p-8 lg:col-span-8">
                <h3 className="font-display text-2xl font-extrabold uppercase leading-tight text-[#0B192E] sm:text-3xl">
                  {about.headline}{" "}
                  <span className="inline-block bg-[#1D4ED8] px-2 py-0.5 text-white">
                    {about.headlineAccent}
                  </span>
                </h3>

                <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#334155] sm:text-base">
                  {about.story.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                <ul className="mt-5 space-y-2.5 text-sm text-[#334155]">
                  {about.highlights.map((item) => (
                    <li key={item.label} className="flex items-start gap-2.5">
                      <span
                        className="mt-1.5 h-2 w-2 shrink-0 rounded-[2px] bg-[#1D4ED8]"
                        aria-hidden="true"
                      />
                      <span>
                        <strong className="font-semibold text-[#0B192E]">
                          {item.label}:
                        </strong>{" "}
                        {item.detail}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* What I'm Looking For Callout */}
                <div className="mt-6 rounded-lg border-2 border-[#0B192E] bg-[#EFF6FF] p-4">
                  <p className="font-mono-label text-[11px] font-bold tracking-wider text-[#1D4ED8] uppercase">
                    WHAT I&apos;M LOOKING FOR &rarr;
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#0B192E]">
                    {about.lookingFor}
                  </p>
                </div>

                {/* Quick Facts Grid */}
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {about.quickFacts.map((fact) => (
                    <div
                      key={fact.label}
                      className="rounded-lg border border-[#0B192E]/20 bg-[#F7F8FA] px-3.5 py-2.5"
                    >
                      <p className="font-mono-label text-[10px] font-bold tracking-widest text-[#1D4ED8] uppercase">
                        {fact.label}
                      </p>
                      <p className="mt-0.5 truncate text-xs font-semibold text-[#0B192E] sm:text-sm">
                        {fact.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Deep Navy Summary Panel */}
              <div className="flex flex-col justify-between gap-5 border-t-2 border-[#0B192E] bg-[#0B192E] p-6 text-white sm:p-8 lg:col-span-4 lg:border-t-0 lg:border-l-2">
                <div className="flex flex-col items-center text-center">
                  <div className="h-32 w-32 overflow-hidden rounded-full border-2 border-[#3B82F6] bg-[#0B192E]">
                    <img
                      src={profile.photoUrl}
                      alt={profile.photoAlt}
                      className="h-full w-full scale-[1.06] object-cover object-center"
                    />
                  </div>
                  <span className="font-mono-label mt-4 rounded-sm bg-[#1D4ED8] px-2.5 py-1 text-[11px] font-bold tracking-wider text-white uppercase">
                    B.TECH CSE &apos;28
                  </span>
                </div>

                <div className="space-y-3">
                  {about.sidebarStats.map((stat, idx) => (
                    <div
                      key={stat.label}
                      className={`rounded-lg p-4 ${
                        idx === 2
                          ? "bg-[#1D4ED8] text-white"
                          : "border border-white/15 bg-[#11223D] text-white"
                      }`}
                    >
                      <p className="font-display text-3xl font-extrabold tracking-tight uppercase">
                        {stat.value}
                      </p>
                      <p className="font-mono-label mt-1 text-[10px] font-semibold tracking-wider text-blue-100 uppercase">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </MotionSection>
      </div>
    </section>
  );
}
