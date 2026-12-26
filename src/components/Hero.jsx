import { ArrowDown, ArrowRight, Award, Briefcase, Code2, Download } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { portfolioData } from "../data/portfolioData";

const chipIcons = [Award, Briefcase, Code2];

export default function Hero() {
  const prefersReduced = useReducedMotion();
  const { profile } = portfolioData;

  const containerProps = prefersReduced
    ? {}
    : {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
      };

  const cardProps = prefersReduced
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <section id="top" className="relative pt-8 pb-12 sm:pt-12 sm:pb-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Metadata Bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono-label rounded-sm bg-[#0B192E] px-2.5 py-1 text-xs font-semibold tracking-wider text-white">
              00 / 06
            </span>
            <span className="font-mono-label text-xs font-semibold uppercase tracking-widest text-[#526075]">
              FULL-STACK, MOBILE &amp; GEN AI PORTFOLIO
            </span>
          </div>

          <div className="font-mono-label inline-flex items-center gap-2 rounded-md border-2 border-[#0B192E] bg-[#0B192E] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
            <span className="h-2 w-2 rounded-full bg-[#3B82F6]" aria-hidden="true" />
            <span>{profile.badgeText}</span>
          </div>
        </div>

        {/* Main Hero Grid */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Editorial Column */}
          <motion.div {...containerProps} className="lg:col-span-7">
            <p className="font-mono-label mb-3 text-xs font-semibold uppercase tracking-widest text-[#526075]">
              {profile.locationEyebrow}
            </p>

            <h1 className="font-display text-6xl font-extrabold uppercase leading-[0.9] tracking-tight text-[#0B192E] sm:text-7xl lg:text-[5.5rem]">
              {profile.firstName}
              <br />
              <span className="text-[#1D4ED8]">{profile.lastName}.</span>
            </h1>

            <div className="mt-5 inline-block rounded-sm bg-[#0B192E] px-3 py-1.5">
              <p className="font-display text-xl font-bold uppercase tracking-wide text-white sm:text-2xl">
                {profile.title}
              </p>
            </div>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#334155] sm:text-lg">
              {profile.tagline}
            </p>

            {/* Achievement Chips */}
            <div className="mt-6 flex flex-wrap gap-2.5">
              {profile.achievementChips.map((chip, idx) => {
                const Icon = chipIcons[idx % chipIcons.length];
                return (
                  <span
                    key={chip}
                    className={`font-mono-label inline-flex items-center gap-1.5 rounded-md border-2 border-[#0B192E] px-3 py-1.5 text-xs font-semibold shadow-[2px_2px_0px_#0B192E] ${
                      idx === 0
                        ? "bg-[#1D4ED8] text-white"
                        : "bg-white text-[#0B192E]"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{chip}</span>
                  </span>
                );
              })}
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="editorial-btn font-mono-label inline-flex items-center gap-2 rounded-md bg-[#1D4ED8] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#1E40AF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B192E]"
              >
                <span>&gt; Explore Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              {profile.resumeUrl && (
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-btn font-mono-label inline-flex items-center gap-2 rounded-md bg-white px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#0B192E] hover:bg-[#EFF6FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                >
                  <span>Download CV</span>
                  <Download className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </motion.div>

          {/* Right Developer ID Card Column */}
          <motion.div {...cardProps} className="lg:col-span-5">
            <div className="mx-auto max-w-sm">
              {/* Lanyard Strap */}
              <div className="flex flex-col items-center" aria-hidden="true">
                <div className="h-10 w-4 border-x-2 border-t-2 border-[#0B192E] bg-[#1D4ED8]" />
                <div className="h-3 w-8 rounded-t-sm border-2 border-[#0B192E] bg-[#EFF6FF]" />
              </div>

              {/* ID Badge Card */}
              <div className="editorial-card overflow-hidden rounded-xl">
                <div className="flex items-center justify-between bg-[#0B192E] px-4 py-2.5 text-white">
                  <span className="font-mono-label inline-flex items-center gap-2 text-[11px] font-semibold tracking-widest">
                    <span className="h-2 w-2 rounded-full bg-[#3B82F6]" aria-hidden="true" />
                    {profile.idCard.headerLabel}
                  </span>
                  <span className="font-mono-label text-[11px] font-bold tracking-widest text-blue-300">
                    {profile.idCard.yearTag}
                  </span>
                </div>

                <div className="flex flex-col items-center px-6 py-6 text-center">
                  <div className="h-28 w-28 overflow-hidden rounded-full border-2 border-[#0B192E] bg-[#0B192E] shadow-[3px_3px_0px_#1D4ED8]">
                    <img
                      src={profile.photoUrl}
                      alt={profile.photoAlt}
                      className="h-full w-full scale-[1.06] object-cover object-center"
                    />
                  </div>

                  <h2 className="font-display mt-4 text-2xl font-extrabold uppercase tracking-wide text-[#0B192E]">
                    {profile.name}
                  </h2>

                  <span className="font-mono-label mt-1.5 rounded-sm bg-[#0B192E] px-2.5 py-1 text-[10px] font-bold tracking-wider text-white">
                    {profile.idCard.roleLabel}
                  </span>

                  <p className="font-mono-label mt-2.5 text-[11px] font-medium tracking-wider text-[#526075]">
                    {profile.idCard.subLabel}
                  </p>

                  <p className="font-mono-label mt-1 text-[10px] font-semibold tracking-wider text-[#1D4ED8]">
                    {profile.idCard.credentialsLine}
                  </p>

                  {/* Barcode Footer Strip */}
                  <div className="mt-5 w-full rounded-md border-2 border-[#0B192E] bg-[#EFF6FF] px-3 py-2">
                    <div
                      className="mx-auto flex h-5 items-stretch justify-center gap-[2px]"
                      aria-hidden="true"
                    >
                      {[2, 1, 3, 1, 2, 2, 1, 3, 1, 2, 1, 2, 3, 1, 2, 1, 2, 3, 1, 2, 1, 3, 2, 1].map(
                        (w, i) => (
                          <span
                            key={i}
                            style={{ width: `${w * 2}px` }}
                            className="bg-[#0B192E]"
                          />
                        )
                      )}
                    </div>
                    <p className="font-mono-label mt-1.5 text-[10px] font-semibold tracking-widest text-[#0B192E]">
                      {profile.idCard.barcodeLabel}
                    </p>
                  </div>
                </div>
              </div>

              {/* Callout Banner Below ID Card */}
              <a
                href="#about"
                className="editorial-btn mt-4 flex items-center justify-between gap-3 rounded-lg bg-[#1D4ED8] px-4 py-3 text-white hover:bg-[#1E40AF]"
              >
                <div>
                  <p className="font-mono-label text-xs font-bold tracking-wider uppercase">
                    {profile.idCard.calloutTitle}
                  </p>
                  <p className="mt-0.5 text-xs text-blue-100">
                    {profile.idCard.calloutBody}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Scroll Anchor Indicator */}
        <div className="mt-10 flex justify-center">
          <a
            href="#about"
            className="editorial-btn font-mono-label inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0B192E] hover:bg-[#EFF6FF]"
          >
            <span>Scroll</span>
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
