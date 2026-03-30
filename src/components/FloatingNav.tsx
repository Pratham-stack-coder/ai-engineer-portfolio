"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";

export default function FloatingNav() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 150) {
      setHidden(true); // Hide when scrolling down
    } else {
      setHidden(false); // Show when scrolling up
    }
  });

  return (
    <motion.div
      className="fixed top-8 left-1/2 -translate-x-1/2 z-[50] mix-blend-difference"
      variants={{
        visible: { y: 0, opacity: 1 },
        hidden: { y: -100, opacity: 0 }
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
    >
      <nav className="flex items-center gap-8 px-8 py-4 rounded-full border border-white/20 bg-white/[0.05] backdrop-blur-xl">
        <a href="#projects" className="text-sm font-medium text-white hover:text-white/70 transition-colors uppercase tracking-widest">Works</a>
        <div className="w-1.5 h-1.5 bg-white rounded-full" />
        <a href="https://www.linkedin.com/in/pratham-gupta-ai-engineer" target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-white hover:text-white/70 transition-colors uppercase tracking-widest">LinkedIn</a>
        <div className="w-1.5 h-1.5 bg-white rounded-full" />
        <a href="mailto:2k24.csai1c.2410591@gmail.com" className="text-sm font-medium text-white hover:text-white/70 transition-colors uppercase tracking-widest">Contact</a>
      </nav>
    </motion.div>
  );
}
