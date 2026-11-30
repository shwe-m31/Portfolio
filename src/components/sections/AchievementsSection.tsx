import { useState } from 'react';
import { ACHIEVEMENTS, CERTIFICATIONS } from '../../data/achievements';
import { EDUCATION_LIST } from '../../data/education';
import { Trophy, Award, GraduationCap, Calendar, MapPin, Sparkles } from 'lucide-react';

interface AchievementsSectionProps {
  progress: number;
}

export function AchievementsSection({ progress }: AchievementsSectionProps) {
  const [activeTab, setActiveTab] = useState<'achievements' | 'certifications' | 'education'>('achievements');

  // Active in scroll progress 0.76 - 0.865 (strictly before Chapter V begins at 0.865)
  const calcOpacity = () => {
    if (progress < 0.76 || progress > 0.865) return 0;
    if (progress < 0.79) return (progress - 0.76) / 0.03;
    if (progress > 0.84) return (0.865 - progress) / 0.025;
    return 1;
  };

  const opacity = calcOpacity();
  if (opacity <= 0.01) return null;

  return (
    <div
      style={{ opacity }}
      className="fixed inset-0 pointer-events-none z-10 flex flex-col items-center justify-center p-3 sm:p-5 md:p-6 transition-opacity duration-300"
    >
      {/* Lifted unified container ensuring cards are never pushed offscreen */}
      <div className="w-full max-w-5xl flex flex-col items-center gap-2.5 sm:gap-3.5 my-auto pointer-events-auto">
        
        {/* Top Header: Chapter Heading & Category Filter Tabs */}
        <div className="text-center space-y-1.5 sm:space-y-2">
          {/* Chapter IV Heading (Matching reference hierarchy & styling) */}
          <div className="space-y-0.5 sm:space-y-1">
            <div className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-mono uppercase tracking-[0.3em] text-rose-300/80">
              <Sparkles size={12} className="text-rose-400" />
              <span>Moments That Made Me</span>
            </div>
            <h2 className="font-serif text-lg xs:text-xl sm:text-2xl md:text-3xl lg:text-4xl text-white font-light tracking-wide uppercase">
              THE MILESTONES OF MY ACHIEVEMENTS
            </h2>
          </div>

          <div className="inline-block p-1.5 sm:p-2 rounded-full bg-slate-950/75 border border-rose-500/20 backdrop-blur-md shadow-2xl">
            {/* Tab Controls: Hackathons & Honors and Certifications */}
            <div className="flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => setActiveTab('achievements')}
                className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1 rounded-full text-xs font-sans tracking-wider transition-all duration-300 cursor-pointer ${
                  activeTab === 'achievements'
                    ? 'bg-rose-600 text-white shadow-[0_0_15px_rgba(244,63,94,0.5)]'
                    : 'bg-black/50 text-slate-300 hover:text-white border border-white/10'
                }`}
              >
                <Trophy size={13} />
                <span>Hackathons &amp; Honors</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('certifications')}
                className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1 rounded-full text-xs font-sans tracking-wider transition-all duration-300 cursor-pointer ${
                  activeTab === 'certifications'
                    ? 'bg-rose-600 text-white shadow-[0_0_15px_rgba(244,63,94,0.5)]'
                    : 'bg-black/50 text-slate-300 hover:text-white border border-white/10'
                }`}
              >
                <Award size={13} />
                <span>Certifications</span>
              </button>
            </div>
          </div>
        </div>

        {/* Main Content Area: Lifted and bounded with internal scrolling for short viewports */}
        <div
          className="w-full max-h-[60vh] xs:max-h-[64vh] sm:max-h-[68vh] md:max-h-[72vh] overflow-y-auto pr-1 sm:pr-2 scroll-smooth"
          style={{
            scrollbarWidth: 'thin',
            scrollbarColor: 'rgba(244,63,94,0.35) rgba(15,23,42,0.6)',
            WebkitOverflowScrolling: 'touch',
          }}
        >
          {/* TAB 1: ACHIEVEMENTS (Hackathons & Honors) */}
          {activeTab === 'achievements' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 md:gap-5">
              {ACHIEVEMENTS.map((ach) => (
                <div
                  key={ach.id}
                  className="glass-panel-subtle bg-slate-950/85 rounded-2xl sm:rounded-3xl p-4 sm:p-5 md:p-6 border border-rose-500/25 relative overflow-hidden group hover:border-rose-400 transition-all duration-300 shadow-[0_0_35px_rgba(244,63,94,0.12)] backdrop-blur-md flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2 sm:mb-2.5">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-500/15 border border-rose-500/30 text-[11px] sm:text-xs font-semibold text-rose-300">
                        <Trophy size={12} />
                        {ach.badge}
                      </span>
                      <span className="text-[11px] sm:text-xs font-mono text-slate-400 flex items-center gap-1">
                        <Calendar size={11} />
                        {ach.date}
                      </span>
                    </div>

                    <h3 className="font-serif text-lg sm:text-xl md:text-2xl font-medium text-white mb-1 group-hover:text-rose-100 transition leading-snug">
                      {ach.title}
                    </h3>
                    <div className="text-xs font-sans text-rose-300/90 mb-2 flex items-center gap-1.5">
                      <MapPin size={12} />
                      <span>{ach.organizer} &bull; {ach.location}</span>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
                      {ach.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 2: CERTIFICATIONS */}
          {activeTab === 'certifications' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 md:gap-5">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.id}
                  className="glass-panel-subtle bg-slate-950/85 rounded-2xl sm:rounded-3xl p-4 sm:p-5 md:p-6 border border-rose-500/25 relative overflow-hidden group hover:border-rose-400 transition-all duration-300 backdrop-blur-md shadow-lg flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2 sm:mb-2.5">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-purple-500/15 border border-purple-500/30 text-[11px] sm:text-xs font-semibold text-purple-300">
                        <Award size={12} />
                        {cert.credentialBadge}
                      </span>
                      <span className="text-[11px] sm:text-xs font-mono text-slate-400 flex items-center gap-1">
                        <Calendar size={11} />
                        {cert.date}
                      </span>
                    </div>

                    <h3 className="font-serif text-lg sm:text-xl md:text-2xl font-medium text-white mb-1 leading-snug">
                      {cert.title}
                    </h3>
                    <div className="text-xs font-sans text-purple-300/90 mb-2">
                      Issuer: {cert.issuer}
                    </div>

                    <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
                      Rigorous industry credential validating core programming proficiency, modern architecture standards, and continuous technical mastery.
                    </p>
                  </div>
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
                      <h4 className="font-serif text-base sm:text-lg font-medium text-white">
                        {edu.institution}
                      </h4>
                    </div>
                    <p className="text-xs text-rose-300 font-medium">
                      {edu.degree} &bull; <span className="text-slate-400">{edu.location}</span>
                    </p>
                    {edu.details && (
                      <p className="text-xs text-slate-300 font-sans mt-1">
                        {edu.details}
                      </p>
                    )}
                  </div>

                  <div className="sm:text-right shrink-0">
                    <span className="text-xs font-mono text-slate-400 block mb-1">
                      {edu.period}
                    </span>
                    <div className="inline-flex items-baseline gap-1 px-2.5 py-0.5 rounded-lg bg-rose-500/15 border border-rose-500/30">
                      <span className="text-sm font-serif font-bold text-rose-200">{edu.score}</span>
                      <span className="text-[10px] uppercase font-sans text-rose-300/80">{edu.scoreLabel}</span>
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
