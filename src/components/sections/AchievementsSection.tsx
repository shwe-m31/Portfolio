import { useState } from 'react';
import { ACHIEVEMENTS, CERTIFICATIONS } from '../../data/achievements';
import { EDUCATION_LIST } from '../../data/education';
import { Trophy, Award, GraduationCap, Calendar, MapPin } from 'lucide-react';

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
      className="fixed inset-0 pointer-events-none z-10 flex flex-col justify-between p-3 sm:p-6 md:p-8 lg:p-12 transition-opacity duration-300"
    >
      {/* Top Header: Title & Category Filter Tabs */}
      <div className="max-w-4xl mx-auto text-center pointer-events-auto mt-14 sm:mt-8">
        <div className="inline-block p-3 sm:p-5 rounded-2xl sm:rounded-3xl bg-slate-950/75 border border-rose-500/20 backdrop-blur-md shadow-2xl">
          {/* Tab Controls: Hackathons & Honors and Certifications (Education filter removed from visible interface) */}
          <div className="flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('achievements')}
              className={`flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-sans tracking-wider transition-all duration-300 cursor-pointer ${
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
              className={`flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-sans tracking-wider transition-all duration-300 cursor-pointer ${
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

      {/* Main Content Area */}
      <div className="my-auto max-w-5xl mx-auto w-full pointer-events-auto">
        {/* TAB 1: ACHIEVEMENTS (Hackathons & Honors) */}
        {activeTab === 'achievements' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {ACHIEVEMENTS.map((ach) => (
              <div
                key={ach.id}
                className="glass-panel-subtle bg-slate-950/85 rounded-2xl sm:rounded-3xl p-5 sm:p-7 md:p-8 border border-rose-500/25 relative overflow-hidden group hover:border-rose-400 transition-all duration-300 shadow-[0_0_35px_rgba(244,63,94,0.12)] backdrop-blur-md"
              >
                <div className="flex items-center justify-between gap-2 mb-3 sm:mb-4">
                  <span className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-rose-500/15 border border-rose-500/30 text-[11px] sm:text-xs font-semibold text-rose-300">
                    <Trophy size={12} />
                    {ach.badge}
                  </span>
                  <span className="text-[11px] sm:text-xs font-mono text-slate-400 flex items-center gap-1">
                    <Calendar size={11} />
                    {ach.date}
                  </span>
                </div>

                <h3 className="font-serif text-xl sm:text-2xl font-medium text-white mb-1 group-hover:text-rose-100 transition">
                  {ach.title}
                </h3>
                <div className="text-xs font-sans text-rose-300/90 mb-2 sm:mb-3 flex items-center gap-1.5">
                  <MapPin size={12} />
                  <span>{ach.organizer} &bull; {ach.location}</span>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
                  {ach.description}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* TAB 2: CERTIFICATIONS (Bounded with internal vertical scrolling on mobile) */}
        {activeTab === 'certifications' && (
          <div
            className="max-h-[58vh] xs:max-h-[62vh] sm:max-h-[66vh] md:max-h-none overflow-y-auto md:overflow-visible pr-1 sm:pr-2 scroll-smooth"
            style={{
              scrollbarWidth: 'thin',
              scrollbarColor: 'rgba(244,63,94,0.35) rgba(15,23,42,0.6)',
              WebkitOverflowScrolling: 'touch',
            }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4 md:gap-6">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.id}
                  className="glass-panel-subtle bg-slate-950/85 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 border border-rose-500/25 relative overflow-hidden group hover:border-rose-400 transition-all duration-300 backdrop-blur-md shadow-lg"
                >
                  <div className="flex items-center justify-between gap-2 mb-3 sm:mb-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-purple-500/15 border border-purple-500/30 text-[11px] sm:text-xs font-semibold text-purple-300">
                      <Award size={12} />
                      {cert.credentialBadge}
                    </span>
                    <span className="text-[11px] sm:text-xs font-mono text-slate-400 flex items-center gap-1">
                      <Calendar size={11} />
                      {cert.date}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl font-medium text-white mb-1">
                    {cert.title}
                  </h3>
                  <div className="text-xs font-sans text-purple-300/90 mb-2 sm:mb-3">
                    Issuer: {cert.issuer}
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
                    Rigorous industry credential validating core programming proficiency, modern architecture standards, and continuous technical mastery.
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: EDUCATION (Preserved implementation ready for future reuse) */}
        {activeTab === 'education' && (
          <div className="space-y-4 max-h-[380px] overflow-y-auto pr-1">
            {EDUCATION_LIST.map((edu) => (
              <div
                key={edu.id}
                className="glass-panel-subtle bg-slate-950/85 rounded-2xl p-5 border border-rose-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4 backdrop-blur-md"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <GraduationCap size={16} className="text-rose-400" />
                    <h4 className="font-serif text-lg sm:text-xl font-medium text-white">
                      {edu.institution}
                    </h4>
                  </div>
                  <p className="text-xs text-rose-300 font-medium">
                    {edu.degree} &bull; <span className="text-slate-400">{edu.location}</span>
                  </p>
                  <p className="text-xs text-slate-300 font-sans mt-1">
                    {edu.details}
                  </p>
                </div>

                <div className="sm:text-right shrink-0">
                  <span className="text-xs font-mono text-slate-400 block mb-1">
                    {edu.period}
                  </span>
                  <div className="inline-flex items-baseline gap-1 px-3 py-1 rounded-xl bg-rose-500/15 border border-rose-500/30">
                    <span className="text-lg font-serif font-bold text-rose-200">{edu.score}</span>
                    <span className="text-[10px] uppercase font-sans text-rose-300/80">{edu.scoreLabel}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      
    </div>
  );
}
