"use client";

import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { ExternalLink, Code } from "lucide-react";
import { MouseEvent } from "react";

function ProjectCard({ project, index }: { project: any, index: number }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const rotateX = useSpring(0, { stiffness: 150, damping: 20 });
  const rotateY = useSpring(0, { stiffness: 150, damping: 20 });

  function handleMouseMove({ currentTarget, clientX, clientY }: MouseEvent) {
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const x = clientX - left;
    const y = clientY - top;
    
    mouseX.set(x);
    mouseY.set(y);
    
    // 3D Tilt logic
    const rX = ((y / height) - 0.5) * -12; // -12 to 12 degrees
    const rY = ((x / width) - 0.5) * 12;
    
    rotateX.set(rX);
    rotateY.set(rY);
  }

  function handleMouseLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  // Large card for index 0 and 3
  const isLarge = index === 0 || index === 3;

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 1200 }}
      className={`group relative flex flex-col justify-between p-8 md:p-12 rounded-[2rem] bg-zinc-900/40 border border-white/[0.05] overflow-hidden transition-all duration-700 hover:bg-zinc-900/60 hover:border-white/[0.1] cursor-pointer ${isLarge ? 'md:col-span-2' : 'md:col-span-1'}`}
    >
      {/* Spotlight Effect */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-[2rem] opacity-0 transition duration-500 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              600px circle at ${mouseX}px ${mouseY}px,
              rgba(255,255,255,0.08),
              transparent 80%
            )
          `,
        }}
      />
      
      <div className="relative z-10 flex flex-col h-full justify-between">
        <div>
          <h4 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">
            {project.title}
          </h4>
          <p className="text-zinc-400 leading-relaxed font-light mb-8 max-w-xl text-lg lg:text-xl">
            {project.description}
          </p>
        </div>
        
        <div className="flex items-end justify-between mt-auto">
          <div className="flex flex-wrap gap-2 md:gap-3">
            {project.tags.map((tag: string) => (
              <span key={tag} className="text-xs md:text-sm text-zinc-300 px-4 py-1.5 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-md">
                {tag}
              </span>
            ))}
          </div>
          
          <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-4 group-hover:translate-x-0 hidden md:flex">
            <a href={project.repo} target="_blank" rel="noopener noreferrer" className="p-4 rounded-full bg-white/5 hover:bg-white/10 transition-colors border border-white/10 backdrop-blur-md">
              <Code className="w-5 h-5 text-white" />
            </a>
            <a href={project.repo} target="_blank" rel="noopener noreferrer" className="p-4 rounded-full bg-white/5 hover:bg-white/10 transition-colors border border-white/10 backdrop-blur-md">
              <ExternalLink className="w-5 h-5 text-white" />
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const projects = [
    {
      title: "Python Voice AI Assistant",
      description: "An intelligent conversational AI Voice Assistant built efficiently with Python and ElevenLabs text-to-speech APIs.",
      tags: ["Python", "ElevenLabs", "AI"],
      repo: "https://github.com/Pratham-stack-coder/Python-voice-AI"
    },
    {
      title: "LeetCode Architecture",
      description: "A comprehensive core collection of algorithmic problem solutions in C++, mastering complex data structures and system efficiency.",
      tags: ["C++", "Algorithms", "Data Structures"],
      repo: "https://github.com/Pratham-stack-coder/Leetcode-solutions"
    },
    {
      title: "HackerRank Solutions",
      description: "Highly optimized competitive programming solutions in C, demonstrating strong problem-solving and algorithmic capabilities.",
      tags: ["C", "Competitive Programming"],
      repo: "https://github.com/Pratham-stack-coder/hackerrank-solutions"
    }
  ];

  return (
    <section id="projects" className="bg-[#050505] py-32 px-6 md:px-12 lg:px-24 border-t border-white/[0.05] relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gradient-to-b from-white/[0.02] to-transparent pointer-events-none" />
      
      <div className="max-w-[1400px] mx-auto relative z-10">
        <h3 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
          Selected Works<span className="text-zinc-600">.</span>
        </h3>
        <p className="text-xl text-zinc-400 mb-20 max-w-2xl font-light">
          A showcase of my algorithmic problem solving, C/C++ data structure implementations, and Python AI configurations.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((p, i) => (
            <ProjectCard key={i} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
