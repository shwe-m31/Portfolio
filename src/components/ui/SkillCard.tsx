import { SkillItem } from '../../data/skills';
import { SkillLogo } from './SkillLogos';

interface SkillCardProps {
  skill: SkillItem;
  onSelect: (skill: SkillItem) => void;
}

export function SkillCard({ skill, onSelect }: SkillCardProps) {
  // Respect official technology naming as displayed in reference design (e.g. C / C++, SQL)
  const displayName =
    skill.id === 'c-lang'
      ? 'C / C++'
      : skill.id === 'mysql-lang'
      ? 'SQL'
      : skill.name;

  return (
    <button
      type="button"
      onClick={() => onSelect(skill)}
      className="group relative flex flex-col items-center justify-center w-[80px] xs:w-[84px] sm:w-[88px] md:w-[92px] h-[80px] xs:h-[84px] sm:h-[88px] md:h-[92px] shrink-0 p-1 sm:p-1.5 rounded-xl bg-slate-950/70 hover:bg-purple-950/50 border border-purple-500/20 hover:border-purple-400/50 shadow-md hover:shadow-[0_0_15px_rgba(168,85,247,0.25)] transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 select-none"
      title={skill.name}
      aria-label={`Inspect ${skill.name}`}
    >
      {/* 1. Square Logo Container (consistent square shape with rounded corners) */}
      <div
        className="w-11 h-11 xs:w-11.5 xs:h-11.5 sm:w-12.5 sm:h-12.5 md:w-13 md:h-13 rounded-xl flex items-center justify-center bg-black/50 backdrop-blur-sm transition-transform duration-300 group-hover:scale-105 shrink-0 overflow-hidden"
        style={{
          border: `1px solid ${skill.color}55`,
          boxShadow: `0 0 10px ${skill.color}18`,
        }}
      >
        <SkillLogo
          skillId={skill.id}
          className="w-5.5 h-5.5 xs:w-6 xs:h-6 sm:w-6.5 sm:h-6.5 md:w-7 md:h-7 object-contain"
        />
      </div>

      {/* 2. Skill Name (cleanly aligned, no progress bar, compact margin) */}
      <span className="mt-1 w-full text-center text-[11px] xs:text-[11.5px] sm:text-xs md:text-[12.5px] font-sans font-medium text-slate-200 group-hover:text-white transition-colors duration-200 truncate px-0.5 leading-tight">
        {displayName}
      </span>
    </button>
  );
}
