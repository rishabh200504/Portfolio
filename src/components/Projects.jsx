import { Check, ExternalLink, Github, Sparkles } from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import MotionSection from "./MotionSection";
import ProjectVisual from "./ProjectVisual";
import SectionHeader from "./SectionHeader";

function ProjectLinks({ githubUrl, liveUrl }) {
  if (!githubUrl && !liveUrl) return null;

  return (
    <div className="mt-6 flex flex-wrap items-center gap-3">
      {liveUrl && (
        <a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="editorial-btn font-mono-label inline-flex items-center gap-1.5 rounded-md bg-[#1D4ED8] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#1E40AF]"
        >
          <span>Live Demo</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      )}
      {githubUrl && (
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="editorial-btn font-mono-label inline-flex items-center gap-1.5 rounded-md bg-[#0B192E] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#132642]"
        >
          <Github className="h-3.5 w-3.5" aria-hidden="true" />
          <span>GitHub</span>
        </a>
      )}
    </div>
  );
}

export default function Projects() {
  const { projects } = portfolioData;
  const projectList = projects.items;
  const featured = projectList.find((p) => p.featured) || projectList[0];
  const rest = projectList.filter((p) => p.title !== featured.title);

  return (
    <section id="projects" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <MotionSection>
          <SectionHeader
            code={projects.sectionCode}
            eyebrow={projects.sectionEyebrow}
            title="Selected"
            accentTitle="Projects"
          />

          {/* Featured Project (01 - BodyLanguage.ai) */}
          <article className="editorial-card rounded-xl p-6 sm:p-8">
            <div className="grid items-stretch gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <ProjectVisual type={featured.visualType} number={featured.number} />
              </div>

              <div className="flex flex-col justify-between lg:col-span-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono-label inline-flex items-center gap-1 rounded-sm bg-[#1D4ED8] px-2.5 py-1 text-[11px] font-bold tracking-wider text-white uppercase">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      {featured.badge}
                    </span>
                    <span className="font-mono-label text-[11px] font-semibold tracking-wider text-[#526075] uppercase">
                      {featured.subtitle}
                    </span>
                  </div>

                  <h3 className="font-display mt-3 text-4xl font-extrabold uppercase text-[#0B192E] sm:text-5xl">
                    {featured.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#334155] sm:text-base">
                    {featured.description}
                  </p>

                  {/* Key Features */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {featured.features.map((feat) => (
                      <span
                        key={feat}
                        className="font-mono-label inline-flex items-center gap-1.5 rounded-sm border border-[#1D4ED8]/35 bg-[#EFF6FF] px-2.5 py-1 text-[11px] font-semibold text-[#0B192E]"
                      >
                        <Check className="h-3 w-3 text-[#1D4ED8]" aria-hidden="true" />
                        {feat}
                      </span>
                    ))}
                  </div>

                  {/* Tech Stack Tags */}
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {featured.tech.map((tech) => (
                      <li
                        key={tech}
                        className="font-mono-label rounded-sm border border-[#0B192E]/20 bg-[#F7F8FA] px-2.5 py-1 text-[11px] font-medium text-[#334155]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>

                <ProjectLinks githubUrl={featured.githubUrl} liveUrl={featured.liveUrl} />
              </div>
            </div>
          </article>

          {/* Remaining Large Numbered Cards (02 - 04) */}
          <div className="mt-8 space-y-8">
            {rest.map((project, idx) => {
              const visualOnLeft = idx % 2 === 1;

              return (
                <article
                  key={project.title}
                  className="editorial-card rounded-xl p-6 sm:p-8"
                >
                  <div className="grid items-stretch gap-8 lg:grid-cols-12">
                    <div
                      className={`lg:col-span-6 ${visualOnLeft ? "lg:order-1" : "lg:order-2"
                        }`}
                    >
                      <ProjectVisual type={project.visualType} number={project.number} />
                    </div>

                    <div
                      className={`flex flex-col justify-between lg:col-span-6 ${visualOnLeft ? "lg:order-2" : "lg:order-1"
                        }`}
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-mono-label rounded-sm bg-[#0B192E] px-2 py-0.5 text-[11px] font-bold text-white">
                            {project.number}
                          </span>
                          <span
                            className={`font-mono-label rounded-sm px-2.5 py-0.5 text-[11px] font-bold tracking-wider uppercase ${project.isConcept
                              ? "border border-[#1D4ED8] bg-[#EFF6FF] text-[#1D4ED8]"
                              : "text-[#1D4ED8]"
                              }`}
                          >
                            {project.badge}
                          </span>
                          <span className="font-mono-label text-[11px] font-semibold tracking-wider text-[#526075] uppercase">
                            {project.subtitle}
                          </span>
                        </div>

                        <h3 className="font-display mt-3 text-3xl font-extrabold uppercase text-[#0B192E] sm:text-4xl">
                          {project.title}
                        </h3>

                        <p className="mt-3 text-sm leading-relaxed text-[#334155] sm:text-base">
                          {project.description}
                        </p>

                        <div className="mt-5 flex flex-wrap gap-2">
                          {project.features.map((feat) => (
                            <span
                              key={feat}
                              className="font-mono-label inline-flex items-center gap-1.5 rounded-sm border border-[#1D4ED8]/35 bg-[#EFF6FF] px-2.5 py-1 text-[11px] font-semibold text-[#0B192E]"
                            >
                              <Check className="h-3 w-3 text-[#1D4ED8]" aria-hidden="true" />
                              {feat}
                            </span>
                          ))}
                        </div>

                        <ul className="mt-4 flex flex-wrap gap-1.5">
                          {project.tech.map((tech) => (
                            <li
                              key={tech}
                              className="font-mono-label rounded-sm border border-[#0B192E]/20 bg-[#F7F8FA] px-2.5 py-1 text-[11px] font-medium text-[#334155]"
                            >
                              {tech}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <ProjectLinks githubUrl={project.githubUrl} liveUrl={project.liveUrl} />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </MotionSection>
      </div>
    </section>
  );
}
