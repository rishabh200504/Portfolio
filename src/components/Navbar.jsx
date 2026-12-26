import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { profile, navigation } = portfolioData;

  return (
    <header className="sticky top-0 z-40 border-b border-[#0B192E]/12 bg-[#F7F8FA]/95 backdrop-blur-sm">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8"
      >
        <a
          href="#top"
          className="font-mono-label inline-flex items-center gap-2 rounded-md border-2 border-[#0B192E] bg-[#0B192E] px-3 py-1.5 text-xs font-bold tracking-wider text-white transition-colors hover:bg-[#132642] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
        >
          <span className="h-2 w-2 rounded-full bg-[#3B82F6]" aria-hidden="true" />
          <span>{profile.shortHandle}</span>
        </a>

        <div className="hidden items-center gap-6 md:flex">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-mono-label text-xs font-semibold uppercase tracking-wider text-[#334155] transition-colors hover:text-[#1D4ED8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          {profile.resumeUrl && (
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-btn font-mono-label inline-flex items-center gap-1.5 rounded-md bg-[#1D4ED8] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#1E40AF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B192E]"
            >
              <span>Resume</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border-2 border-[#0B192E] bg-white text-[#0B192E] md:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="border-t border-[#0B192E]/15 bg-white px-4 py-3 md:hidden">
          <div className="flex flex-col space-y-1">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="font-mono-label rounded-md px-3 py-2 text-xs font-semibold uppercase tracking-wider text-[#0B192E] hover:bg-[#EFF6FF] hover:text-[#1D4ED8]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
