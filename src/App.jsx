import { ArrowUp } from "lucide-react";
import { MotionConfig } from "framer-motion";
import IntroLoader from "./components/IntroLoader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TechMarquee from "./components/TechMarquee";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Journey from "./components/Journey";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import { portfolioData } from "./data/portfolioData";

export default function App() {
  const { profile, navigation } = portfolioData;

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-editorial-grid min-h-screen text-[#0B192E]">
        <IntroLoader />

        <a
          href="#main-content"
          className="font-mono-label sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[#0B192E] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-white"
        >
          Skip to content
        </a>

        <Navbar />

        <main id="main-content">
          <Hero />
          <TechMarquee />
          <About />
          <Skills />
          <Projects />
          <Journey />
          <Achievements />
          <Contact />
        </main>

        <footer className="border-t-2 border-[#0B192E] bg-[#0B192E] py-8 text-white">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
            <a
              href="#top"
              className="font-mono-label inline-flex items-center gap-2 text-xs font-bold tracking-wider uppercase"
            >
              <span className="h-2 w-2 rounded-full bg-[#3B82F6]" aria-hidden="true" />
              <span>{profile.name} &gt;&gt;</span>
            </a>

            <div className="flex flex-wrap justify-center gap-5">
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="font-mono-label text-[11px] font-semibold tracking-wider text-slate-300 uppercase hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <p className="font-mono-label text-[11px] text-slate-300">
                &copy; {new Date().getFullYear()} {profile.name.toUpperCase()}
              </p>
              <a
                href="#top"
                aria-label="Back to top"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/25 bg-[#11223D] text-white transition-colors hover:bg-[#1D4ED8]"
              >
                <ArrowUp className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
