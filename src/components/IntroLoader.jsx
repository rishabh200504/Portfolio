import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { portfolioData } from "../data/portfolioData";

export default function IntroLoader() {
  const prefersReduced = useReducedMotion();
  const [show, setShow] = useState(() => !prefersReduced);

  useEffect(() => {
    if (prefersReduced) {
      setShow(false);
      return;
    }
    const timer = setTimeout(() => {
      setShow(false);
    }, 950);
    return () => clearTimeout(timer);
  }, [prefersReduced]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="intro-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          aria-hidden="true"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0B192E] px-6 text-white"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="text-center"
          >
            <p className="font-mono-label mb-2 text-xs tracking-[0.25em] text-blue-300 uppercase">
              Portfolio · 2028
            </p>
            <p className="font-display text-5xl font-extrabold tracking-tight uppercase sm:text-6xl">
              {portfolioData.profile.name}
            </p>
            <div className="mx-auto mt-5 h-1 w-44 overflow-hidden rounded-full bg-white/15">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-[#3B82F6]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
