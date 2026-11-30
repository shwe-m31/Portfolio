import { useState, useEffect } from 'react';
import { ProjectItem } from '../../data/projects';
import { Github, CheckCircle2, Layers, ChevronDown, ChevronUp } from 'lucide-react';

interface ProjectDisplayProps {
  project: ProjectItem;
  index: number;
  isActive?: boolean;
}

export function ProjectDisplay({ project, index }: ProjectDisplayProps) {
  // Mobile expandable state (collapsed by default)
  const [isExpanded, setIsExpanded] = useState(false);

  // Reset to collapsed when active project switches
  useEffect(() => {
    setIsExpanded(false);
  }, [project.id]);

  return (
    <div className="relative w-full max-w-5xl mx-auto glass-panel-subtle rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 md:p-6 lg:p-7 border border-emerald-500/25 shadow-[0_0_50px_rgba(16,185,129,0.15)] pointer-events-auto">
      
      {/* ==============================================================
          1. DESKTOP & TABLET VIEW (screens >= md)
          Preserved original cinematic two-column layout
         ============================================================== */}
      <div className="hidden md:block">
        {/* Top Banner: Category, Period & Badge */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-emerald-500/15 mb-5">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-xs uppercase tracking-[0.25em] text-emerald-300 font-sans font-medium">
              Project {index + 1} of 3 &bull; {project.category}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-emerald-200/80 px-2.5 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/20">
              {project.period}
            </span>
            <span className="text-xs font-sans text-emerald-300 font-semibold px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30">
              {project.badge}
            </span>
          </div>
        </div>

        {/* Main Grid: Left Column Info + Right Column Capabilities */}
        <div className="grid grid-cols-12 gap-8 items-start">
          {/* Left: Title, Description, Metrics, Stack */}
          <div className="col-span-7 space-y-4">
            <div>
              <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-white font-light tracking-wide cinematic-glow-emerald leading-tight">
                {project.title}
              </h3>
              <p className="text-xs sm:text-sm text-emerald-300/90 font-sans mt-1">
                {project.subtitle}
              </p>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
              {project.description}
            </p>

            {/* Holographic Key Metrics Boxes */}
            <div className="grid grid-cols-3 gap-3 pt-1">
              {project.metrics.map((m, mIdx) => (
                <div
                  key={mIdx}
                  className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/20 text-center flex flex-col justify-center items-center"
                >
                  <div className="text-base sm:text-lg font-serif font-semibold text-emerald-200">
                    {m.value}
                  </div>
                  <div className="text-[10px] uppercase tracking-wider text-emerald-400/80 font-sans mt-0.5">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Technology Stack Tags */}
            <div className="pt-1">
              <span className="text-[11px] uppercase tracking-widest text-emerald-400/80 font-sans block mb-2">
                Architectural Stack
              </span>
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-lg bg-emerald-950/60 border border-emerald-500/30 text-[11px] text-emerald-200 font-mono tracking-wide"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Key Features / Principles & Action */}
          <div className="col-span-5 space-y-4">
            <div className="p-5 rounded-2xl bg-black/40 border border-emerald-500/20 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300 uppercase tracking-wider">
                <Layers size={14} className="text-emerald-400" />
                <span>Core Engineered Capabilities</span>
              </div>

              <ul className="space-y-2 text-xs text-slate-300 font-sans max-h-56 overflow-y-auto pr-1">
                {project.features.map((feat, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-2">
                    <CheckCircle2 size={13} className="text-emerald-400 shrink-0 mt-0.5" />
                    <span className="leading-snug">{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* GitHub Action Link */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-sans font-medium tracking-wider uppercase transition-all duration-300 shadow-[0_0_20px_rgba(16,185,129,0.4)] cursor-pointer"
              >
                <Github size={16} />
                <span>Inspect Source</span>
              </a>
              <span className="text-[10px] text-emerald-400/70 font-mono italic">
                Verified Implementation
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ==============================================================
          2. MOBILE VIEW (screens < md)
          Compact presentation with interactive expandable container,
          guaranteeing viewport fit with zero internal vertical scrolling.
         ============================================================== */}
      <div className="block md:hidden">
        {/* Mobile Top Header: Project Counter, Period & Badge */}
        <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-emerald-500/15 mb-2.5">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-[10px] uppercase tracking-wider text-emerald-300 font-sans font-medium">
              {index + 1}/3 &bull; {project.category}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-[9.5px] font-mono text-emerald-200/80 px-2 py-0.5 rounded-full bg-emerald-950/60 border border-emerald-500/20">
              {project.period}
            </span>
            <span className="text-[9.5px] font-sans text-emerald-300 font-semibold px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30">
              {project.badge}
            </span>
          </div>
        </div>

        {/* Project Title & Subtitle */}
        <div>
          <h3 className="font-serif text-lg xs:text-xl text-white font-light tracking-wide cinematic-glow-emerald leading-tight">
            {project.title}
          </h3>
          <p className="text-[10.5px] xs:text-[11px] text-emerald-300/90 font-sans mt-0.5">
            {project.subtitle}
          </p>
        </div>

        {/* COLLAPSED STATE: Description + Architectural Stack */}
        {!isExpanded ? (
          <div
            onClick={() => setIsExpanded(true)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setIsExpanded(true);
              }
            }}
            aria-expanded={false}
            className="cursor-pointer group"
          >
            {/* Project Description */}
            <p className="text-[11px] xs:text-xs text-slate-300 leading-relaxed font-sans mt-2">
              {project.description}
            </p>

            {/* Architectural Stack */}
            <div className="mt-2.5">
              <span className="text-[9.5px] uppercase tracking-widest text-emerald-400/80 font-sans block mb-1">
                Architectural Stack
              </span>
              <div className="flex flex-wrap gap-1">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 rounded-md bg-emerald-950/60 border border-emerald-500/30 text-[9.5px] text-emerald-200 font-mono tracking-wide"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Row: Inspect Source + Expand Toggle */}
            <div className="flex items-center gap-2 mt-3 pt-2.5 border-t border-emerald-500/15">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-sans font-medium tracking-wider uppercase transition shadow-[0_0_15px_rgba(16,185,129,0.35)] cursor-pointer"
              >
                <Github size={13} />
                <span>Inspect Source</span>
              </a>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsExpanded(true);
                }}
                aria-expanded={false}
                className="flex items-center justify-center gap-1 px-3 py-2 rounded-xl bg-emerald-950/60 hover:bg-emerald-900/60 border border-emerald-500/30 text-[11px] text-emerald-300 font-sans font-medium tracking-wide transition cursor-pointer"
              >
                <span>Principles & Metrics</span>
                <ChevronDown size={13} className="text-emerald-400 group-hover:translate-y-0.5 transition-transform" />
              </button>
            </div>
          </div>
        ) : (
          /* EXPANDED STATE: Square Metrics Boxes + Core Engineered Principles */
          <div
            role="region"
            aria-expanded={true}
            className="animate-fadeIn mt-2"
          >
            {/* Square Metric / Details Boxes (Roles, Modules, Engines) */}
            <div className="grid grid-cols-3 gap-1.5">
              {project.metrics.map((m, mIdx) => (
                <div
                  key={mIdx}
                  className="p-1.5 xs:p-2 rounded-xl bg-emerald-950/50 border border-emerald-500/25 text-center flex flex-col justify-center items-center shadow-sm"
                >
                  <div className="text-xs xs:text-sm font-serif font-semibold text-emerald-200 leading-tight">
                    {m.value}
                  </div>
                  <div className="text-[8.5px] xs:text-[9px] uppercase tracking-wider text-emerald-400/80 font-sans mt-0.5 truncate max-w-full">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Core Engineered Principles */}
            <div className="mt-2.5 p-2.5 rounded-xl bg-black/45 border border-emerald-500/20">
              <div className="flex items-center gap-1.5 text-[10.5px] font-semibold text-emerald-300 uppercase tracking-wider mb-1.5">
                <Layers size={12} className="text-emerald-400 shrink-0" />
                <span>Core Engineered Principles</span>
              </div>

              <ul className="space-y-1 text-[10px] xs:text-[10.5px] text-slate-300 font-sans leading-snug">
                {project.features.map((feat, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-1.5">
                    <CheckCircle2 size={11} className="text-emerald-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Compact Stack Chips in Expanded State */}
            <div className="mt-2 flex flex-wrap gap-1">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-1.5 py-0.5 rounded bg-emerald-950/60 border border-emerald-500/25 text-[9px] text-emerald-200 font-mono"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Action Row: Inspect Source + Collapse Toggle */}
            <div className="flex items-center gap-2 mt-2.5 pt-2 border-t border-emerald-500/15">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-[10.5px] font-sans font-medium tracking-wider uppercase transition shadow-[0_0_15px_rgba(16,185,129,0.35)] cursor-pointer"
              >
                <Github size={13} />
                <span>Inspect Source</span>
              </a>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsExpanded(false);
                }}
                aria-expanded={true}
                className="flex items-center justify-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-950/60 hover:bg-emerald-900/60 border border-emerald-500/30 text-[10.5px] text-emerald-300 font-sans font-medium tracking-wide transition cursor-pointer"
              >
                <span>Hide Details</span>
                <ChevronUp size={13} className="text-emerald-400" />
              </button>
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
