import { useState } from "react";
import { Check, Code2, Copy, FileText, Github, Linkedin, Mail } from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import MotionSection from "./MotionSection";

const iconMap = {
  linkedin: Linkedin,
  file: FileText,
  github: Github,
  code: Code2,
};

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const { contact } = portfolioData;
  const visibleLinks = contact.links.filter((l) => Boolean(l.href));

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: open mailto if clipboard API is unavailable
      window.location.href = `mailto:${contact.email}`;
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <MotionSection>
          <div className="editorial-card overflow-hidden rounded-xl">
            {/* Dark Navy Top Strip */}
            <div className="flex flex-wrap items-center justify-between gap-2 bg-[#0B192E] px-6 py-3 text-white">
              <span className="font-mono-label inline-flex items-center gap-2 text-[11px] font-semibold tracking-widest uppercase">
                <span className="h-2 w-2 rounded-full bg-[#3B82F6]" aria-hidden="true" />
                {contact.topLabel}
              </span>
              <span className="font-mono-label text-[11px] tracking-widest text-blue-200 uppercase">
                {contact.locationLabel}
              </span>
            </div>

            {/* Contact Body */}
            <div className="grid items-center gap-8 bg-white p-6 sm:p-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="font-mono-label text-xs font-bold tracking-widest text-[#1D4ED8] uppercase">
                  {contact.eyebrow}
                </p>
                <h2 className="font-display mt-2 text-4xl font-extrabold uppercase leading-[0.95] text-[#0B192E] sm:text-5xl">
                  {contact.headline}{" "}
                  <span className="inline-block bg-[#0B192E] px-2.5 py-0.5 text-white">
                    {contact.headlineAccent}
                  </span>
                </h2>
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#334155] sm:text-base">
                  {contact.description}
                </p>
              </div>

              <div className="lg:col-span-6">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="editorial-btn font-mono-label inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#1D4ED8] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#1E40AF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B192E]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        <span>Copied {contact.email}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Copy {contact.email}</span>
                      </>
                    )}
                  </button>

                  <a
                    href={`mailto:${contact.email}`}
                    className="editorial-btn font-mono-label inline-flex items-center gap-2 rounded-md bg-white px-4 py-2.5 text-xs font-bold text-[#0B192E] hover:bg-[#EFF6FF]"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Open Mail App</span>
                  </a>
                </div>

                <div className="mt-3.5 flex flex-wrap items-center gap-3">
                  {visibleLinks.map((link) => {
                    const Icon = iconMap[link.icon] || Linkedin;
                    const isNavy = link.variant === "navy";

                    return (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`editorial-btn font-mono-label inline-flex items-center gap-2 rounded-md px-4 py-2 text-xs font-bold ${
                          isNavy
                            ? "bg-[#0B192E] text-white hover:bg-[#132642]"
                            : "bg-white text-[#0B192E] hover:bg-[#EFF6FF]"
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{link.label}</span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </MotionSection>
      </div>
    </section>
  );
}
