import { SoundToggle } from './SoundToggle';
import { Eye, EyeOff, FileText, Compass, Sparkles } from 'lucide-react';

interface FloatingNavigationProps {
  progress: number;
  isReducedMotion: boolean;
  onToggleReducedMotion: () => void;
  onJumpToChapter: (index: number) => void;
}

export function FloatingNavigation({
  progress,
  isReducedMotion,
  onToggleReducedMotion,
  onJumpToChapter,
}: FloatingNavigationProps) {
  // Hide on initial prologue moment to preserve cinematic opening
  if (progress < 0.04) return null;

  return (
    <div className="fixed top-5 sm:top-6 right-3 sm:right-6 z-40 pointer-events-auto flex items-center gap-1.5 sm:gap-2.5 select-none">
      
      {/* Resume PDF Download Link */}
      <a
        href="/assets/resume.pdf"
        target="_blank"
        rel="noopener noreferrer"
        download="Shwetha_M_Resume.pdf"
        className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full glass-panel-subtle border border-white/10 hover:border-white/30 text-xs sm:text-sm font-sans text-slate-200 hover:text-white transition shadow-lg backdrop-blur-md"
        title="Download Official Resume"
      >
        <FileText size={15} className="text-pink-300" />
        <span>Resume</span>
      </a>

      {/* Reduced Motion Toggle Button */}
      <button
        onClick={onToggleReducedMotion}
        className="p-2 sm:p-2.5 rounded-full glass-panel-subtle border border-white/10 hover:border-white/30 text-slate-300 hover:text-white transition shadow-lg backdrop-blur-md"
        title={isReducedMotion ? 'Enable Full Cinematic Motion' : 'Reduce Camera Motion'}
        aria-label={isReducedMotion ? 'Enable Full Cinematic Motion' : 'Reduce Camera Motion'}
      >
        {isReducedMotion ? <EyeOff size={16} className="text-amber-400" /> : <Eye size={16} />}
      </button>

      {/* Sound Toggle */}
      <SoundToggle />
    </div>
  );
}
