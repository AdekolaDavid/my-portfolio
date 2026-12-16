import SystemAccessBadge from "@/components/SystemAccessBadge";
import TerminalWindow from "@/components/TerminalWindow";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";
import TechStackGrid from "@/components/TechStackGrid";
import AnimatedHeroText from "@/components/AnimatedHeroText";
import { ThemeToggle } from "@/components/CurtainThemeToggle";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import CertificationsSection from "@/components/CertificationsSection";
import ContactFooter from "@/components/ContactFooter";
import AboutSection from "@/components/AboutSection";
import NavBar from "@/components/NavBar";
import ContactForm from "@/components/ContactForm";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <main id="top" className="min-h-screen bg-white dark:bg-[#050505] transition-colors duration-500 font-[family-name:var(--font-space)] text-slate-900 dark:text-slate-300">

      <NavBar />

      {/* --- HERO SECTION --- */}
      <div className="max-w-7xl mx-auto flex flex-col gap-6 p-4 md:p-8 mt-4">

        {/* ROW 1: Hero Text (8 col) + System ID Badge (4 col) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">

          {/* HERO LEFT */}
          <div className="md:col-span-8 border-2 border-black dark:border-white/30 bg-white dark:bg-[#0a0a0a] shadow-[8px_8px_0px_#000] dark:shadow-[8px_8px_0px_#2563eb] p-8 md:p-12 relative overflow-hidden transition-[background-color,border-color,box-shadow] duration-500">
            {/* Minimal window chrome */}
            <div className="absolute top-0 left-0 w-full px-4 py-2 bg-black/5 dark:bg-white/5 border-b-2 border-black dark:border-white/30 flex items-center gap-2 transition-colors">
              <div className="w-3 h-3 border-2 border-black dark:border-white/30 rounded-full bg-red-500" />
              <div className="w-3 h-3 border-2 border-black dark:border-white/30 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 border-2 border-black dark:border-white/30 rounded-full bg-green-500" />
            </div>

            <div className="mt-8 relative z-10">
              {/* Availability badge */}
              <div className="inline-flex items-center gap-3 px-3 py-1.5 mb-8 border-2 border-black dark:border-blue-500 bg-blue-100 dark:bg-blue-900/30 text-black dark:text-blue-400 font-[family-name:var(--font-mono)] font-bold text-xs shadow-[4px_4px_0px_#000] dark:shadow-[4px_4px_0px_#2563eb] transition-[background-color,border-color,box-shadow] duration-500">
                <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                Open to Opportunities
              </div>

              <div className="mb-8">
                <AnimatedHeroText />
              </div>

              <p className="max-w-lg text-black dark:text-slate-300 font-medium dark:font-light leading-relaxed text-sm md:text-base transition-colors">
                Full stack developer building tools and interfaces that live at the intersection of <span className="text-blue-700 dark:text-white font-bold dark:font-medium border-b-2 border-black dark:border-blue-500 transition-colors">operational thinking</span> and clean engineering.
              </p>

              <div className="mt-8 flex flex-wrap gap-4 font-[family-name:var(--font-mono)]">
                <a
                  href="#projects"
                  className="border-2 border-black dark:border-blue-500 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 text-xs font-black uppercase tracking-widest shadow-[4px_4px_0px_#000] dark:shadow-[4px_4px_0px_#1e3a8a] transition-[background-color,transform,box-shadow] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
                >
                  See my work ↓
                </a>
                <a
                  href="/adekola-david-cv.pdf"
                  download
                  className="border-2 border-black dark:border-white/30 bg-white dark:bg-[#111] hover:bg-slate-50 dark:hover:bg-white/10 text-black dark:text-white px-5 py-3 text-xs font-black uppercase tracking-widest shadow-[4px_4px_0px_#000] dark:shadow-[4px_4px_0px_#2563eb] transition-[background-color,transform,box-shadow] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
                >
                  Download CV
                </a>
              </div>
            </div>
          </div>

          {/* HERO RIGHT: The ID Badge */}
          <div className="md:col-span-4 border-2 border-black dark:border-white/30 bg-white dark:bg-[#0a0a0a] shadow-[8px_8px_0px_#000] dark:shadow-[8px_8px_0px_#2563eb] p-4 relative hidden md:flex items-center justify-center min-h-[400px] transition-[background-color,border-color,box-shadow] duration-500 overflow-hidden">
            <div className="w-full h-full relative z-10">
              <SystemAccessBadge />
            </div>
          </div>
        </div>
      </div>

      {/* --- PROJECTS BENTO GRID --- */}
      <div id="projects" className="scroll-mt-24 max-w-7xl mx-auto mt-16 mb-12 px-4 md:px-8 font-[family-name:var(--font-mono)]">

        <div className="flex items-center gap-4 mb-8 border-b-2 border-black dark:border-white/30 pb-4 transition-colors">
          <span className="text-blue-600 dark:text-blue-500 font-black text-xl">#</span>
          <h2 className="text-2xl md:text-4xl font-black tracking-tighter text-black dark:text-white uppercase transition-colors">
            Projects
          </h2>
        </div>

        <div className="flex flex-col gap-8 relative z-10">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>

      {/* --- STATEMENT --- */}
      <div className="max-w-3xl mx-auto px-6 py-28 md:py-36 text-center">
        <p className="font-[family-name:var(--font-mono)] text-xs tracking-[0.3em] text-blue-600 dark:text-blue-500 uppercase mb-6">
          // beyond the shipped stuff
        </p>
        <p className="text-2xl md:text-4xl font-medium leading-snug tracking-tight text-slate-800 dark:text-slate-200">
          Most of what I build lives behind a login screen for a company that
          isn&apos;t mine. I&apos;m looking for the next place to build something
          that is.
        </p>
      </div>

      <AboutSection />

      {/* --- TOOLKIT: Tech stack, location, current focus --- */}
      <div className="max-w-7xl mx-auto flex flex-col gap-6 p-4 md:p-8 mt-16">
        {/* ROW 2: Tech Matrix (8 col) + Stats Stack (4 col) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">

          {/* LEFT WIDGET: Tech Matrix */}
          <div className="md:col-span-8 border-2 border-black dark:border-white/30 bg-white dark:bg-[#0a0a0a] shadow-[6px_6px_0px_#000] dark:shadow-[6px_6px_0px_#2563eb] p-6 transition-[background-color,border-color,box-shadow] duration-500 flex flex-col relative overflow-hidden">
            <div className="mb-4">
              <span className="font-[family-name:var(--font-mono)] font-bold text-xs text-black dark:text-slate-400 uppercase tracking-widest">Tech Stack</span>
            </div>
            <TechStackGrid />
          </div>

          {/* RIGHT WIDGETS: Location & Focus */}
          <div className="md:col-span-4 flex flex-col gap-6">
            <div className="flex-1 border-2 border-black dark:border-white/30 bg-white dark:bg-[#0a0a0a] shadow-[6px_6px_0px_#000] dark:shadow-[6px_6px_0px_#2563eb] p-6 transition-[background-color,border-color,box-shadow] duration-500 flex flex-col justify-between min-h-[120px]">
              <span className="font-[family-name:var(--font-mono)] font-bold text-xs text-black dark:text-slate-400 uppercase tracking-widest">Location</span>
              <div className="mt-2">
                <h4 className="text-xl font-black text-black dark:text-white transition-colors">Lagos, Nigeria</h4>
                <div className="text-xs font-[family-name:var(--font-mono)] font-bold text-blue-700 dark:text-blue-400 mt-2 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" /> WAT (UTC+1)
                </div>
              </div>
            </div>

            <div className="flex-1 border-2 border-black dark:border-white/30 bg-blue-600 dark:bg-blue-900 shadow-[6px_6px_0px_#000] dark:shadow-[6px_6px_0px_#2563eb] p-6 transition-[background-color,border-color,box-shadow] duration-500 flex flex-col justify-between min-h-[120px] text-white">
              <span className="font-[family-name:var(--font-mono)] font-bold text-xs text-blue-200 uppercase tracking-widest">Currently Building</span>
              <div className="mt-2">
                <h4 className="text-xl font-black text-white">Internal Tools</h4>
                <p className="text-xs font-[family-name:var(--font-mono)] font-bold text-blue-200 mt-1">Ticketing · Inventory · Workflows</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <TerminalWindow />

      <div className="px-4 md:px-8 relative z-10">
        <ExperienceTimeline />
        <CertificationsSection />
        <ContactSection />
      </div>

    </main>
  );
}
