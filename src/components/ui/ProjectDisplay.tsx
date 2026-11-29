import { ProjectItem } from '../../data/projects';
import { Github, ExternalLink, Cpu, CheckCircle2, Layers, Sparkles } from 'lucide-react';

interface ProjectDisplayProps {
  project: ProjectItem;
  index: number;
}

export function ProjectDisplay({ project, index }: ProjectDisplayProps) {
  return (
    <div className="relative w-full max-w-5xl mx-auto glass-panel-subtle rounded-3xl p-6 sm:p-8 md:p-10 border border-emerald-500/25 shadow-[0_0_60px_rgba(16,185,129,0.15)] pointer-events-auto">
      
      {/* Top Banner: Category, Period & Badge */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-emerald-500/15 mb-6">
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

      {/* Main Grid: Info + Holographic Feature Visualizer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left: Title, Description, Metrics */}
        <div className="lg:col-span-7 space-y-5">
          <div>
            <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl text-white font-light tracking-wide cinematic-glow-emerald leading-tight">
              {project.title}
            </h3>
            <p className="text-xs sm:text-sm text-emerald-300/90 font-sans mt-1">
              {project.subtitle}
            </p>
          </div>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
            {project.description}
          </p>

          {/* Holographic Key Metrics */}
          <div className="grid grid-cols-3 gap-3 pt-2">
            {project.metrics.map((m, mIdx) => (
              <div
                key={mIdx}
                className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/20 text-center"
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
          <div className="pt-2">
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

        {/* Right: Key Features & Holographic Action Panel */}
        <div className="lg:col-span-5 space-y-4">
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

          {/* GitHub / Demo action links */}
          <div className="flex items-center gap-3 pt-1">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-sans font-medium tracking-wider uppercase transition-all duration-300 shadow-[0_0_20px_rgba(16,185,129,0.4)]"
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
  );
}
