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
      className="group relative flex flex-col items-center justify-center w-[74px] xs:w-[78px] sm:w-[82px] md:w-[86px] shrink-0 p-1.5 sm:p-2 rounded-xl bg-slate-950/70 hover:bg-purple-950/50 border border-purple-500/20 hover:border-purple-400/50 shadow-md hover:shadow-[0_0_15px_rgba(168,85,247,0.25)] transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 select-none"
      title={skill.name}
      aria-label={`Inspect ${skill.name}`}
    >
      {/* 1. Square Logo Container (consistent square shape with rounded corners) */}
      <div
        className="w-12 h-12 xs:w-12.5 xs:h-12.5 sm:w-13 sm:h-13 md:w-14 md:h-14 rounded-xl flex items-center justify-center bg-black/50 backdrop-blur-sm transition-transform duration-300 group-hover:scale-105 shrink-0 overflow-hidden"
        style={{
          border: `1px solid ${skill.color}55`,
          boxShadow: `0 0 10px ${skill.color}18`,
        }}
      >
        <SkillLogo
          skillId={skill.id}
          className="w-6 h-6 xs:w-6.5 xs:h-6.5 sm:w-7 sm:h-7 object-contain"
        />
      </div>

      {/* 2. Skill Name (cleanly aligned, no progress bar, compact margin) */}
      <span className="mt-1.5 w-full text-center text-[10px] xs:text-[10.5px] sm:text-[11px] font-sans font-medium text-slate-200 group-hover:text-white transition-colors duration-200 truncate px-0.5">
        {displayName}
      </span>
    </button>
  );
}
