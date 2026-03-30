import ScrollyCanvas from "@/components/ScrollyCanvas";
import Projects from "@/components/Projects";
import CustomCursor from "@/components/CustomCursor";
import Preloader from "@/components/Preloader";
import NoiseOverlay from "@/components/NoiseOverlay";
import FloatingNav from "@/components/FloatingNav";
import MagneticButton from "@/components/MagneticButton";

export const metadata = {
  title: "Pratham Gupta - AI Engineer",
  description: "Portfolio of Pratham Gupta, an AI Engineer specializing in Machine Learning and MERN Stack capabilities.",
};

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050505] text-white selection:bg-purple-500/30 selection:text-white">
      <Preloader />
      <NoiseOverlay />
      <FloatingNav />
      <CustomCursor />
      
      {/* Hero Scrollytelling Section */}
      <ScrollyCanvas totalFrames={120} />
      
      {/* Projects Section */}
      <Projects />
      
      {/* Contact & Footer Section */}
      <section className="bg-[#050505] py-32 px-6 relative overflow-hidden flex flex-col items-center justify-center text-center border-t border-white/[0.05]">
        {/* Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-500/10 rounded-full blur-[120px] pointer-events-none" />
        
        <h2 className="text-5xl md:text-8xl font-black text-white mb-8 tracking-tighter relative z-10">
          Let's build something <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">extraordinary.</span>
        </h2>
        
        <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-light relative z-10">
          I'm currently open for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
        </p>

        <MagneticButton 
          href="mailto:2k24.csai1c.2410591@gmail.com"
          className="relative inline-flex h-[80px] w-[220px] items-center justify-center overflow-hidden rounded-full bg-white text-black transition-transform z-10 group"
        >
          <span className="absolute inset-0 bg-gradient-to-r from-purple-200 to-blue-200 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <span className="relative text-lg font-bold tracking-wide">Say Hello</span>
        </MagneticButton>
      </section>

      {/* Mini Footer */}
      <footer className="py-12 bg-[#050505] border-t border-white/[0.02] flex flex-col items-center justify-between px-6 md:px-12 text-sm text-zinc-500 font-light z-10 relative">
        <div className="w-full flex flex-col md:flex-row justify-between items-center mb-8 gap-6 md:gap-0">
          <div>
            <h3 className="text-white text-lg font-semibold mb-2">Contact</h3>
            <p className="mb-1">Phone: <a href="tel:+918887143640" className="hover:text-white transition-colors">+91 8887143640</a></p>
            <p>Email: <a href="mailto:2k24.csai1c.2410591@gmail.com" className="hover:text-white transition-colors">2k24.csai1c.2410591@gmail.com</a></p>
          </div>
          
          <div className="flex flex-col items-center md:items-end">
            <h3 className="text-white text-lg font-semibold mb-2">Socials</h3>
            <div className="flex gap-6">
              <a href="https://www.linkedin.com/in/pratham-gupta-ai-engineer/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
              <a href="https://github.com/pratham-stack-coder" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GitHub</a>
              <a href="#" className="hover:text-white transition-colors">Twitter</a>
            </div>
          </div>
        </div>
        
        <div className="w-full border-t border-white/[0.05] pt-8 flex flex-col md:flex-row justify-between items-center text-xs">
          <p>© {new Date().getFullYear()} Pratham Gupta. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Built with Next.js & Framer Motion.</p>
        </div>
      </footer>
    </main>
  );
}
