import { CHAPTERS, ChapterInfo } from '../../hooks/useScrollProgress';

interface JourneyProgressProps {
  progress: number;
  currentChapter: ChapterInfo;
  onJumpToChapter: (index: number) => void;
}

export function JourneyProgress({
  progress,
  currentChapter,
  onJumpToChapter,
}: JourneyProgressProps) {
  // Hide on initial prologue moment to keep cinematic opening uncluttered
  if (progress < 0.04) return null;

  return (
    <div className="fixed top-5 left-3 sm:left-6 z-40 pointer-events-auto flex items-center gap-1.5 sm:gap-3 select-none max-w-[calc(100vw-6.5rem)] sm:max-w-none">
      {/* Chapter Indicator Pill */}
      <div className="flex items-center gap-2 sm:gap-2.5 px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full glass-panel-subtle bg-slate-950/80 border border-white/15 shadow-xl backdrop-blur-md min-w-0">
        <span
          className="w-2 h-2 rounded-full animate-pulse shrink-0"
          style={{ backgroundColor: currentChapter.themeColor }}
        />
        <div className="flex flex-col text-left min-w-0">
          <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.18em] sm:tracking-[0.25em] text-slate-400 font-mono leading-tight">
            {currentChapter.romanNumeral}
          </span>
          <span className="text-xs sm:text-sm font-serif font-medium text-white tracking-wide truncate max-w-[112px] xs:max-w-[138px] sm:max-w-none leading-tight">
            {currentChapter.title}
          </span>
        </div>
      </div>

      {/* Progress Dots / Chapter Jumpers */}
      <div className="flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1.5 sm:py-2 rounded-full glass-panel-subtle bg-slate-950/80 border border-white/15 shadow-xl backdrop-blur-md shrink-0">
        {CHAPTERS.map((ch) => (
          <button
            key={ch.id}
            onClick={() => onJumpToChapter(ch.index)}
            title={`Fly to ${ch.title}`}
            aria-label={`Jump to ${ch.title}`}
            className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full transition-all duration-300 ${
              currentChapter.index === ch.index
                ? 'scale-125'
                : 'opacity-40 hover:opacity-80'
            }`}
            style={{
              backgroundColor: currentChapter.index === ch.index ? ch.themeColor : '#ffffff',
            }}
          />
        ))}
      </div>
    </div>
  );
}
