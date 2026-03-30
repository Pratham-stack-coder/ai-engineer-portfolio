"use client";

import { motion, MotionValue, useTransform } from "framer-motion";

export default function Overlay({ progress }: { progress: MotionValue<number> }) {
  // Section 1: 0% to 20%
  const opacity1 = useTransform(progress, [0, 0.15, 0.25], [1, 1, 0]);
  const y1 = useTransform(progress, [0, 0.2], [0, -100]);
  const scale1 = useTransform(progress, [0, 0.2], [1, 0.95]);

  // Section 2: 30% to 50%
  const opacity2 = useTransform(progress, [0.25, 0.35, 0.5, 0.6], [0, 1, 1, 0]);
  const y2 = useTransform(progress, [0.25, 0.35, 0.5, 0.6], [100, 0, 0, -100]);

  // Section 3: 60% to 80%
  const opacity3 = useTransform(progress, [0.55, 0.65, 0.8, 0.9], [0, 1, 1, 0]);
  const y3 = useTransform(progress, [0.55, 0.65, 0.8, 0.9], [100, 0, 0, -100]);

  return (
    <div className="absolute inset-0 pointer-events-none p-8 md:p-24 flex flex-col justify-center">
      
      {/* Section 1 */}
      <motion.div 
        style={{ opacity: opacity1, y: y1, scale: scale1 }}
        className="absolute inset-0 flex flex-col items-center justify-center text-center"
      >
        <h1 className="text-6xl md:text-8xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60 mb-6 drop-shadow-[0_0_30px_rgba(255,255,255,0.2)]">
          Pratham Gupta
        </h1>
        <p className="text-xl md:text-3xl text-zinc-300 font-light tracking-widest uppercase mb-2">
          BTech CSE (AI) & Developer
        </p>
        <p className="text-lg md:text-xl text-zinc-500 font-light tracking-widest">
          C Programmer | Problem Solver
        </p>
        <div className="absolute bottom-12 w-[1px] h-32 bg-gradient-to-b from-white/30 to-transparent" />
      </motion.div>

      {/* Section 2 */}
      <motion.div 
        style={{ opacity: opacity2, y: y2 }}
        className="absolute left-8 md:left-24 top-1/2 -translate-y-1/2 max-w-2xl px-10 py-12 rounded-3xl bg-[#121212]/30 backdrop-blur-2xl border border-white/[0.04] shadow-[0_8px_32px_0_rgba(0,0,0,0.5)]"
      >
        <div className="w-16 h-[2px] bg-gradient-to-r from-purple-400 to-blue-400 mb-8" />
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight leading-[1.1]">
          I write <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">optimized</span> code.
        </h2>
        <p className="text-lg md:text-2xl text-zinc-400 font-light tracking-wide leading-relaxed">
          Specializing in C/C++ core programming, Data Structures, and Python AI integration.
        </p>
      </motion.div>

      {/* Section 3 */}
      <motion.div 
        style={{ opacity: opacity3, y: y3 }}
        className="absolute right-8 md:right-24 top-1/2 -translate-y-1/2 px-10 py-12 text-right max-w-2xl rounded-3xl bg-[#121212]/30 backdrop-blur-2xl border border-white/[0.04] shadow-[0_8px_32px_0_rgba(0,0,0,0.5)]"
      >
        <div className="w-16 h-[2px] bg-gradient-to-l from-emerald-400 to-cyan-400 ml-auto mb-8" />
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight leading-[1.1]">
          Bridging logic <br />
          and <span className="text-transparent bg-clip-text bg-gradient-to-l from-emerald-400 to-cyan-400">execution.</span>
        </h2>
        <p className="text-lg md:text-2xl text-zinc-400 font-light tracking-wide leading-relaxed">
          From algorithmic fundamentals to dynamic front-end web experiences.
        </p>
      </motion.div>

    </div>
  );
}
