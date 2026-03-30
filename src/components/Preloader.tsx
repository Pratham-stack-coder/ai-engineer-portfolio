"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Preloader() {
  const [percent, setPercent] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [shouldUnmount, setShouldUnmount] = useState(false);

  useEffect(() => {
    let currentPercent = 0;
    const interval = setInterval(() => {
      currentPercent += Math.floor(Math.random() * 20) + 10;
      if (currentPercent >= 100) {
        currentPercent = 100;
        setIsLoaded(true);
        clearInterval(interval);
        
        // Remove from DOM after animation completes
        setTimeout(() => setShouldUnmount(true), 1500);
      }
      setPercent(currentPercent);
    }, 120);

    return () => clearInterval(interval);
  }, []);

  if (shouldUnmount) return null;

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#050505] overflow-hidden"
      initial={{ y: 0 }}
      animate={{ y: isLoaded ? "-100vh" : 0 }}
      transition={{ duration: 1, ease: [0.76, 0, 0.24, 1], delay: 0.3 }}
    >
      <div className="overflow-hidden mb-8">
        <motion.p
          className="text-[100px] md:text-[150px] font-black tracking-tighter text-white"
          initial={{ y: "100%" }}
          animate={{ y: "0%" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          {percent}%
        </motion.p>
      </div>
      <div className="w-64 h-[2px] bg-white/10 rounded-full overflow-hidden absolute bottom-24">
        <motion.div 
          className="h-full bg-white relative" 
          animate={{ width: `${percent}%` }}
          transition={{ ease: "linear", duration: 0.1 }}
        >
          <div className="absolute top-0 right-0 w-[20px] h-full bg-white shadow-[0_0_10px_#fff]" />
        </motion.div>
      </div>
    </motion.div>
  );
}
