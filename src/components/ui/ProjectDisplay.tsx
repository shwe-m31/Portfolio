import { useState, useEffect, useRef } from 'react';
import { ProjectItem } from '../../data/projects';
import { useBoundaryScrollHandoff } from '../../hooks/useBoundaryScrollHandoff';
import { Github, CheckCircle2, Layers, ChevronDown, ChevronUp } from 'lucide-react';

interface ProjectDisplayProps {
  project: ProjectItem;
  index: number;
  isActive?: boolean;
}

export function ProjectDisplay({ project, index, isActive }: ProjectDisplayProps) {
  // Mobile / small-tablet expandable state (collapsed by default)
  const [isExpanded, setIsExpanded] = useState(false);
  const [isDesktopScrollable, setIsDesktopScrollable] = useState(false);
  const [isMobileScrollable, setIsMobileScrollable] = useState(false);
  const desktopCardRef = useRef<HTMLDivElement>(null);
  const mobileCardRef = useRef<HTMLDivElement>(null);

  // Reset to collapsed and scroll positions when active project switches
  useEffect(() => {
    setIsExpanded(false);
    if (mobileCardRef.current) {
      mobileCardRef.current.scrollTop = 0;
    }
    if (desktopCardRef.current) {
      desktopCardRef.current.scrollTop = 0;
    }
  }, [project.id, isActive]);

  // Detect whether internal containers overflow so Lenis only yields when scrolling inside an overflowing card
  useEffect(() => {
    const checkOverflow = () => {
      if (desktopCardRef.current) {
        setIsDesktopScrollable(
          desktopCardRef.current.scrollHeight > desktopCardRef.current.clientHeight + 2
        );
      }
      if (mobileCardRef.current) {
        setIsMobileScrollable(
          mobileCardRef.current.scrollHeight > mobileCardRef.current.clientHeight + 2
        );
      }
    };

    checkOverflow();
    const observer = new ResizeObserver(checkOverflow);
    if (desktopCardRef.current) observer.observe(desktopCardRef.current);
    if (mobileCardRef.current) observer.observe(mobileCardRef.current);
    window.addEventListener('resize', checkOverflow);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', checkOverflow);
    };
  }, [isExpanded, project.id]);

  useBoundaryScrollHandoff(desktopCardRef, isDesktopScrollable);
  useBoundaryScrollHandoff(mobileCardRef, isMobileScrollable);

  const handleToggleExpand = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsExpanded((prev) => {
      const next = !prev;
      if (!next && mobileCardRef.current) {
        mobileCardRef.current.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return next;
    });
  };

  return (
    <div className="relative w-full max-w-5xl lg:max-w-6xl mx-auto glass-panel-subtle rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 md:p-6 border border-emerald-500/25 shadow-[0_0_50px_rgba(16,185,129,0.15)] pointer-events-auto">
      
      {/* ==============================================================
          1. DESKTOP & TABLET VIEW (screens >= md)
          Preserved original cinematic two-column layout with viewport-fit scrolling
         ============================================================== */}
      <div
        ref={desktopCardRef}
        className={`hidden md:block md:max-h-[calc(100dvh-19.25rem)] ${
          isDesktopScrollable ? 'overflow-y-auto' : 'overflow-y-hidden'
        } pr-1.5`}
        style={{
          scrollbarWidth: 'thin',
          scrollbarColor: 'rgba(16,185,129,0.35) rgba(15,23,42,0.5)',
          WebkitOverflowScrolling: 'touch',
          touchAction: 'pan-y',
        }}
      >
        {/* Top Banner: Category, Period & Badge */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-emerald-500/15 mb-5">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-xs lg:text-[13px] uppercase tracking-[0.2em] lg:tracking-[0.25em] text-emerald-300 font-sans font-medium">
              Project {index + 1} of 3 &bull; {project.category}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs lg:text-[13px] font-mono text-emerald-200/80 px-2.5 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/20">
              {project.period}
            </span>
            <span className="text-xs lg:text-[13px] font-sans text-emerald-300 font-semibold px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30">
              {project.badge}
            </span>
          </div>
        </div>

        {/* Main Grid: Left Column Info + Right Column Capabilities */}
        <div className="grid grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left: Title, Description, Metrics, Stack */}
          <div className="col-span-7 space-y-4">
            <div>
              <h3 className="font-serif text-[clamp(1.5rem,2.6vw,2.45rem)] text-white font-light tracking-wide cinematic-glow-emerald leading-tight">
                {project.title}
              </h3>
              <p className="text-sm lg:text-base text-emerald-300/90 font-sans mt-1">
                {project.subtitle}
              </p>
            </div>

            <p className="text-sm lg:text-[15px] text-slate-300 leading-relaxed font-sans">
              {project.description}
            </p>

            {/* Holographic Key Metrics Boxes */}
            <div className="grid grid-cols-3 gap-3 pt-1">
              {project.metrics.map((m, mIdx) => (
                <div
                  key={mIdx}
                  className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/20 text-center flex flex-col justify-center items-center"
                >
                  <div className="text-lg lg:text-xl font-serif font-semibold text-emerald-200">
                    {m.value}
                  </div>
                  <div className="text-[11px] lg:text-xs uppercase tracking-wider text-emerald-400/80 font-sans mt-0.5">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Technology Stack Tags */}
            <div className="pt-1">
              <span className="text-xs lg:text-[13px] uppercase tracking-widest text-emerald-400/80 font-sans block mb-2">
                Architectural Stack
              </span>
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-lg bg-emerald-950/60 border border-emerald-500/30 text-xs lg:text-[13px] text-emerald-200 font-mono tracking-wide"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Key Features / Principles & Action */}
          <div className="col-span-5 space-y-4">
            <div className="p-4 lg:p-5 rounded-2xl bg-black/40 border border-emerald-500/20 space-y-3">
              <div className="flex items-center gap-2 text-xs lg:text-[13px] font-semibold text-emerald-300 uppercase tracking-wider">
                <Layers size={14} className="text-emerald-400 shrink-0" />
                <span>Core Engineered Capabilities</span>
              </div>

              <ul className="space-y-2 text-[13px] lg:text-sm text-slate-300 font-sans pr-1">
                {project.features.map((feat, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-2">
                    <CheckCircle2 size={14} className="text-emerald-400 shrink-0 mt-0.5" />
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
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs lg:text-[13px] font-sans font-medium tracking-wider uppercase transition-all duration-300 shadow-[0_0_20px_rgba(16,185,129,0.4)] cursor-pointer"
              >
                <Github size={16} />
                <span>Inspect Source</span>
              </a>
              <span className="text-[11px] lg:text-xs text-emerald-400/70 font-mono italic">
                Verified Implementation
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ==============================================================
          2. MOBILE & SMALL TABLET VIEW (screens < md)
          Compact presentation with Read More / Read Less toggle,
          revealing complete Core Engineered Principles while scrolling safely.
         ============================================================== */}
      <div
        ref={mobileCardRef}
        className={`block md:hidden max-h-[calc(100dvh-14.75rem)] ${
          isMobileScrollable ? 'overflow-y-auto' : 'overflow-y-hidden'
        } pr-0.5`}
        style={{
          scrollbarWidth: 'thin',
          scrollbarColor: 'rgba(16,185,129,0.35) rgba(15,23,42,0.5)',
          WebkitOverflowScrolling: 'touch',
          touchAction: 'pan-y',
        }}
      >
        {/* Mobile Top Header: Project Counter, Period & Badge */}
        <div className="flex flex-wrap items-center justify-between gap-1.5 pb-2.5 border-b border-emerald-500/15 mb-2.5">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping shrink-0" />
            <span className="text-[11px] xs:text-xs uppercase tracking-wider text-emerald-300 font-sans font-medium truncate">
              {index + 1}/3 &bull; {project.category}
            </span>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="text-[10.5px] xs:text-[11px] font-mono text-emerald-200/80 px-2 py-0.5 rounded-full bg-emerald-950/60 border border-emerald-500/20">
              {project.period}
            </span>
            <span className="text-[10.5px] xs:text-[11px] font-sans text-emerald-300 font-semibold px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30">
              {project.badge}
            </span>
          </div>
        </div>

        {/* Project Title & Subtitle */}
        <div>
          <h3 className="font-serif text-[clamp(1.2rem,5vw,1.65rem)] text-white font-light tracking-wide cinematic-glow-emerald leading-tight">
            {project.title}
          </h3>
          <p className="text-xs xs:text-[13px] text-emerald-300/90 font-sans mt-0.5 leading-snug">
            {project.subtitle}
          </p>
        </div>

        {/* Project Description (always preserved in both states) */}
        <p className="text-xs xs:text-[13px] sm:text-sm text-slate-300 leading-relaxed font-sans mt-2">
          {project.description}
        </p>

        {/* Architectural Stack (always preserved in both states) */}
        <div className="mt-2.5">
          <span className="text-[11px] xs:text-xs uppercase tracking-widest text-emerald-400/80 font-sans block mb-1.5">
            Architectural Stack
          </span>
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-0.5 rounded-md bg-emerald-950/60 border border-emerald-500/30 text-[11px] xs:text-xs text-emerald-200 font-mono tracking-wide"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* EXPANDABLE SECTION: Metrics & Complete Core Engineered Principles */}
        {isExpanded && (
          <div
            id={`project-principles-${project.id}`}
            role="region"
            aria-label="Core Engineered Principles and Metrics"
            className="mt-3 space-y-2.5 animate-fadeIn"
          >
            {/* Key Metric Boxes */}
            <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
              {project.metrics.map((m, mIdx) => (
                <div
                  key={mIdx}
                  className="p-2 rounded-xl bg-emerald-950/50 border border-emerald-500/25 text-center flex flex-col justify-center items-center shadow-sm"
                >
                  <div className="text-sm xs:text-base font-serif font-semibold text-emerald-200 leading-tight">
                    {m.value}
                  </div>
                  <div className="text-[10px] xs:text-[11px] uppercase tracking-wider text-emerald-400/80 font-sans mt-0.5 truncate max-w-full">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Complete Core Engineered Principles */}
            <div className="p-3 rounded-xl bg-black/45 border border-emerald-500/20">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-300 uppercase tracking-wider mb-2">
                <Layers size={13} className="text-emerald-400 shrink-0" />
                <span>Core Engineered Principles</span>
              </div>

              <ul className="space-y-1.5 text-xs xs:text-[13px] text-slate-300 font-sans leading-snug">
                {project.features.map((feat, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-2">
                    <CheckCircle2 size={13} className="text-emerald-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Action Row: Inspect Source + Read More / Read Less Toggle */}
        <div className="flex flex-wrap items-center gap-2 mt-3 pt-2.5 border-t border-emerald-500/15">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex-1 min-w-[130px] flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs xs:text-[13px] font-sans font-medium tracking-wider uppercase transition shadow-[0_0_15px_rgba(16,185,129,0.35)] cursor-pointer"
          >
            <Github size={14} />
            <span>Inspect Source</span>
          </a>

          <button
            type="button"
            onClick={handleToggleExpand}
            aria-expanded={isExpanded}
            aria-controls={`project-principles-${project.id}`}
            className="flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-950/60 hover:bg-emerald-900/60 border border-emerald-500/35 text-xs xs:text-[13px] text-emerald-200 hover:text-white font-sans font-medium tracking-wide backdrop-blur-md shadow-[0_0_12px_rgba(16,185,129,0.2)] transition-all duration-300 cursor-pointer shrink-0"
          >
            <span>{isExpanded ? 'Read Less' : 'Read More'}</span>
            {isExpanded ? (
              <ChevronUp size={14} className="text-emerald-400" />
            ) : (
              <ChevronDown size={14} className="text-emerald-400" />
            )}
          </button>
        </div>
      </div>

    </div>
  );
}
