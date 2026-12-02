import { useState, useEffect, useRef } from 'react';
import { ACHIEVEMENTS, CERTIFICATIONS } from '../../data/achievements';
import { EDUCATION_LIST } from '../../data/education';
import { useBoundaryScrollHandoff } from '../../hooks/useBoundaryScrollHandoff';
import { Trophy, Award, GraduationCap, Calendar, MapPin, Sparkles, ExternalLink } from 'lucide-react';

interface AchievementsSectionProps {
  progress: number;
}

export function AchievementsSection({ progress }: AchievementsSectionProps) {
  const [activeTab, setActiveTab] = useState<'achievements' | 'certifications' | 'education'>('achievements');
  const [isScrollable, setIsScrollable] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Active in scroll progress 0.76 - 0.865 (strictly before Chapter V begins at 0.865)
  const calcOpacity = () => {
    if (progress < 0.76 || progress > 0.865) return 0;
    if (progress < 0.79) return (progress - 0.76) / 0.03;
    if (progress > 0.84) return (0.865 - progress) / 0.025;
    return 1;
  };

  const opacity = calcOpacity();
  const isVisible = opacity > 0.01;

  // Detect overflow so Lenis yields wheel scrolling only when the active tab overflows
  useEffect(() => {
    if (!isVisible) return;
    const el = scrollContainerRef.current;
    if (!el) return;

    const checkOverflow = () => {
      setIsScrollable(el.scrollHeight > el.clientHeight + 2);
    };

    checkOverflow();
    const observer = new ResizeObserver(checkOverflow);
    observer.observe(el);
    window.addEventListener('resize', checkOverflow);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', checkOverflow);
    };
  }, [activeTab, isVisible]);

  useBoundaryScrollHandoff(scrollContainerRef, isVisible && isScrollable);

  if (!isVisible) return null;

  return (
    <div
      style={{ opacity }}
      className="fixed inset-0 pointer-events-none z-10 flex flex-col items-center justify-center pt-[4.5rem] sm:pt-20 pb-6 sm:pb-8 md:pb-10 px-3 sm:px-5 md:px-6 transition-opacity duration-300"
    >
      {/* Lifted unified container ensuring cards are never pushed offscreen */}
      <div className="w-full max-w-5xl flex flex-col items-center gap-2.5 sm:gap-3.5 my-auto min-h-0 max-h-full pointer-events-auto">
        
        {/* Top Header: Chapter Heading & Category Filter Tabs */}
        <div className="text-center space-y-1.5 sm:space-y-2 px-1">
          {/* Chapter IV Heading (Matching reference hierarchy & styling) */}
          <div className="space-y-0.5 sm:space-y-1">
            <div className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-mono uppercase tracking-[0.2em] sm:tracking-[0.28em] text-rose-300/85">
              <Sparkles size={13} className="text-rose-400 shrink-0" />
              <span>Moments That Made Me</span>
            </div>
            <h2 className="font-serif text-[clamp(1.25rem,3.2vw,2.5rem)] text-white font-light tracking-wide uppercase leading-tight">
              THE MILESTONES OF MY ACHIEVEMENTS
            </h2>
          </div>

          <div className="inline-block p-1.5 sm:p-2 rounded-full bg-slate-950/75 border border-rose-500/20 backdrop-blur-md shadow-2xl">
            {/* Tab Controls: Hackathons & Honors and Certifications */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => setActiveTab('achievements')}
                className={`flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-1.5 rounded-full text-xs sm:text-[13px] font-sans tracking-wider transition-all duration-300 cursor-pointer ${
                  activeTab === 'achievements'
                    ? 'bg-rose-600 text-white shadow-[0_0_15px_rgba(244,63,94,0.5)]'
                    : 'bg-black/50 text-slate-300 hover:text-white border border-white/10'
                }`}
              >
                <Trophy size={14} />
                <span>Hackathons &amp; Honors</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('certifications')}
                className={`flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-1.5 rounded-full text-xs sm:text-[13px] font-sans tracking-wider transition-all duration-300 cursor-pointer ${
                  activeTab === 'certifications'
                    ? 'bg-rose-600 text-white shadow-[0_0_15px_rgba(244,63,94,0.5)]'
                    : 'bg-black/50 text-slate-300 hover:text-white border border-white/10'
                }`}
              >
                <Award size={14} />
                <span>Certifications</span>
              </button>
            </div>
          </div>
        </div>

        {/* Main Content Area: Lifted and bounded with internal scrolling for short viewports */}
        <div
          ref={scrollContainerRef}
          className={`w-full min-h-0 max-h-[calc(100dvh-16.5rem)] sm:max-h-[calc(100dvh-17.5rem)] md:max-h-[calc(100dvh-18rem)] ${
            isScrollable ? 'overflow-y-auto' : 'overflow-y-hidden'
          } pr-1 sm:pr-2`}
          style={{
            scrollbarWidth: 'thin',
            scrollbarColor: 'rgba(244,63,94,0.35) rgba(15,23,42,0.6)',
            WebkitOverflowScrolling: 'touch',
            touchAction: 'pan-y',
          }}
        >
          {/* TAB 1: ACHIEVEMENTS (Hackathons & Honors) */}
          {activeTab === 'achievements' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 md:gap-5 pb-2">
              {ACHIEVEMENTS.map((ach) => (
                <div
                  key={ach.id}
                  className="glass-panel-subtle bg-slate-950/85 rounded-2xl sm:rounded-3xl p-4 sm:p-5 md:p-6 border border-rose-500/25 relative overflow-hidden group hover:border-rose-400 transition-all duration-300 shadow-[0_0_35px_rgba(244,63,94,0.12)] backdrop-blur-md flex flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2 sm:mb-2.5">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-500/15 border border-rose-500/30 text-xs sm:text-[13px] font-semibold text-rose-300">
                        <Trophy size={12} />
                        {ach.badge}
                      </span>
                      <span className="text-xs sm:text-[13px] font-mono text-slate-400 flex items-center gap-1">
                        <Calendar size={12} />
                        {ach.date}
                      </span>
                    </div>

                    <h3 className="font-serif text-xl sm:text-2xl md:text-[1.6rem] font-medium text-white mb-1 group-hover:text-rose-100 transition leading-snug">
                      {ach.title}
                    </h3>
                    <div className="text-xs sm:text-sm font-sans text-rose-300/90 mb-2 flex items-center gap-1.5">
                      <MapPin size={13} className="shrink-0" />
                      <span>{ach.organizer} &bull; {ach.location}</span>
                    </div>

                    <p className="text-[13px] sm:text-[15px] text-slate-300 font-sans leading-relaxed">
                      {ach.description}
                    </p>
                  </div>

                  {ach.url && (
                    <div className="pt-3 mt-3 border-t border-rose-500/15 flex justify-end">
                      <a
                        href={ach.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${ach.title}`}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-rose-500/15 hover:bg-rose-600 border border-rose-500/35 hover:border-rose-400 text-xs sm:text-[13px] font-sans font-medium tracking-wider text-rose-200 hover:text-white transition-all duration-300 shadow-[0_0_12px_rgba(244,63,94,0.2)] cursor-pointer"
                      >
                        <span>View</span>
                        <ExternalLink size={13} className="shrink-0" />
                      </a>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* TAB 2: CERTIFICATIONS */}
          {activeTab === 'certifications' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 md:gap-5 pb-8 sm:pb-10">
              {CERTIFICATIONS.map((cert, idx) => (
                <div
                  key={`${cert.id}-${idx}`}
                  className="glass-panel-subtle bg-slate-950/85 rounded-2xl sm:rounded-3xl p-4 sm:p-5 md:p-6 border border-rose-500/25 relative overflow-hidden group hover:border-rose-400 transition-all duration-300 backdrop-blur-md shadow-lg flex flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2 sm:mb-2.5">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-purple-500/15 border border-purple-500/30 text-xs sm:text-[13px] font-semibold text-purple-300">
                        <Award size={12} />
                        {cert.credentialBadge}
                      </span>
                      <span className="text-xs sm:text-[13px] font-mono text-slate-400 flex items-center gap-1">
                        <Calendar size={12} />
                        {cert.date}
                      </span>
                    </div>

                    <h3 className="font-serif text-xl sm:text-2xl md:text-[1.6rem] font-medium text-white mb-1 leading-snug">
                      {cert.title}
                    </h3>
                    <div className="text-xs sm:text-sm font-sans text-purple-300/90 mb-2">
                      Issuer: {cert.issuer}
                    </div>

                    <p className="text-[13px] sm:text-[15px] text-slate-300 font-sans leading-relaxed">
                      {cert.description}
                    </p>
                  </div>

                  {cert.url && (
                    <div className="pt-3 mt-3 border-t border-purple-500/15 flex justify-end">
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${cert.title} certificate`}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-purple-500/15 hover:bg-purple-600 border border-purple-500/35 hover:border-purple-400 text-xs sm:text-[13px] font-sans font-medium tracking-wider text-purple-200 hover:text-white transition-all duration-300 shadow-[0_0_12px_rgba(168,85,247,0.2)] cursor-pointer"
                      >
                        <span>View</span>
                        <ExternalLink size={13} className="shrink-0" />
                      </a>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* TAB 3: EDUCATION (Preserved for future reuse) */}
          {activeTab === 'education' && (
            <div className="space-y-3">
              {EDUCATION_LIST.map((edu) => (
                <div
                  key={edu.id}
                  className="glass-panel-subtle bg-slate-950/85 rounded-2xl p-4 sm:p-5 border border-rose-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3 backdrop-blur-md"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <GraduationCap size={16} className="text-rose-400" />
                      <h4 className="font-serif text-lg sm:text-xl font-medium text-white">
                        {edu.institution}
                      </h4>
                    </div>
                    <p className="text-[13px] sm:text-sm text-rose-300 font-medium">
                      {edu.degree} &bull; <span className="text-slate-400">{edu.location}</span>
                    </p>
                    {edu.details && (
                      <p className="text-[13px] sm:text-sm text-slate-300 font-sans mt-1">
                        {edu.details}
                      </p>
                    )}
                  </div>

                  <div className="sm:text-right shrink-0">
                    <span className="text-xs sm:text-[13px] font-mono text-slate-400 block mb-1">
                      {edu.period}
                    </span>
                    <div className="inline-flex items-baseline gap-1 px-2.5 py-0.5 rounded-lg bg-rose-500/15 border border-rose-500/30">
                      <span className="text-base font-serif font-bold text-rose-200">{edu.score}</span>
                      <span className="text-[11px] uppercase font-sans text-rose-300/80">{edu.scoreLabel}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
