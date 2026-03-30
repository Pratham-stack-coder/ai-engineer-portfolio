"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useSpring, useMotionValueEvent, motion } from "framer-motion";
import Overlay from "./Overlay";

export default function ScrollyCanvas({ totalFrames = 120 }: { totalFrames?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [images, setImages] = useState<HTMLImageElement[]>([]);
  
  // Preload images
  useEffect(() => {
    let preloaded: HTMLImageElement[] = [];
    for (let i = 0; i < totalFrames; i++) {
        const img = new Image();
        
        // Attach onload BEFORE setting src to guarantee it fires
        img.onload = () => {
          if (i === 0) renderFrame(img); // Instantly draw frame 0 when it's ready
        };

        const paddedIndex = i.toString().padStart(3, '0');
        img.src = `/sequence/frame_${paddedIndex}_delay-0.066s.png`;
        preloaded.push(img);
    }
    setImages(preloaded);
  }, [totalFrames]);

  const renderFrame = (img: HTMLImageElement | undefined) => {
    if (!canvasRef.current || !img || !img.complete || img.naturalWidth === 0) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // We want object-fit: cover logic
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = canvas.width / canvas.height;
    
    let drawWidth = canvas.width;
    let drawHeight = canvas.height;
    let offsetX = 0;
    let offsetY = 0;

    if (canvasRatio > imgRatio) {
      // Canvas is wider than image
      drawHeight = canvas.width / imgRatio;
      offsetY = (canvas.height - drawHeight) / 2;
    } else {
      // Canvas is taller than image
      drawWidth = canvas.height * imgRatio;
      offsetX = (canvas.width - drawWidth) / 2;
    }

    // Clear and draw
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  };

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    if (images.length === 0) return;
    // Map progress [0, 1] to frame index [0, totalFrames - 1]
    const frameIndex = Math.floor(latest * (totalFrames - 1));
    const targetImg = images[frameIndex];
    if (targetImg && targetImg.complete) {
      renderFrame(targetImg);
    }
  });
  
  // Handle resize to match pixel ratio and maintain "cover" logic properly
  useEffect(() => {
    const handleResize = () => {
      if (!canvasRef.current) return;
      const canvas = canvasRef.current;
      // We set actual pixel dimensions of canvas to window innerWidth/Height
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      
      // Re-render current frame after resize
      const frameIndex = Math.floor(smoothProgress.get() * (totalFrames - 1));
      if (images[frameIndex]) {
        renderFrame(images[frameIndex]);
      }
    };
    
    window.addEventListener("resize", handleResize);
    handleResize(); // Initial call to set dimensions
    
    return () => window.removeEventListener("resize", handleResize);
  }, [images, smoothProgress, totalFrames]);

  return (
    <div ref={containerRef} className="relative h-[500vh] w-full bg-[#050505]">
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#050505]">
        <motion.div 
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[50vw] h-[50vw] max-w-[800px] max-h-[800px] rounded-full blur-[100px] opacity-30 pointer-events-none"
          style={{
            background: `radial-gradient(circle, rgba(138,43,226,0.15) 0%, rgba(0,0,0,0) 70%)`
          }}
        />
        <canvas
          ref={canvasRef}
          className="absolute inset-0 block mix-blend-screen"
        />
        <Overlay progress={smoothProgress} />
      </div>
    </div>
  );
}
