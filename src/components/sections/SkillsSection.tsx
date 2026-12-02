import { useState, useRef, useEffect, useMemo } from 'react';
import { SKILL_CATEGORIES, SkillItem, SkillCategoryGroup } from '../../data/skills';
import { useBoundaryScrollHandoff } from '../../hooks/useBoundaryScrollHandoff';
import { X, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { SkillCard } from '../ui/SkillCard';
import { SkillLogo } from '../ui/SkillLogos';

interface SkillsSectionProps {
  progress: number;
  selectedSkill: SkillItem | null;
  onCloseSkill: () => void;
  onSelectSkill: (skill: SkillItem) => void;
}

interface SkillCategorySquarePanelProps {
  category: SkillCategoryGroup;
  onSelectSkill: (skill: SkillItem) => void;
}

/**
 * Individual Skill Category Container
 * - Uniform square-like dimensions across all categories
 * - 2-row layout accommodating at least 4 skill boxes visible simultaneously
 * - Internal horizontal scrolling for categories with > 4 skills (e.g. Developer Tools)
 */
function SkillCategorySquarePanel({
  category,
  onSelectSkill,
}: SkillCategorySquarePanelProps) {
  const innerScrollRef = useRef<HTMLDivElement>(null);

  // Group skills into 2-row columns in Z-reading order:
  // Col 0: top = skills[0], bottom = skills[2]
  // Col 1: top = skills[1], bottom = skills[3]
  // Col 2: top = skills[4], bottom = skills[6]
  // Col 3: top = skills[5], bottom = skills[7]
  const columns = useMemo(() => {
    const cols: { top: SkillItem; bottom?: SkillItem }[] = [];
    for (let i = 0; i < category.skills.length; i += 4) {
      const s0 = category.skills[i];
      const s1 = category.skills[i + 1];
      const s2 = category.skills[i + 2];
      const s3 = category.skills[i + 3];

      if (s0) {
        cols.push({ top: s0, bottom: s2 });
      }
      if (s1 || s3) {
        cols.push({ top: s1, bottom: s3 });
      }
    }
    return cols;
  }, [category.skills]);

  const hasOverflowSkills = category.skills.length > 4;

  const handleScrollInner = (direction: -1 | 1) => {
    if (!innerScrollRef.current) return;
    const scrollAmount = 90;
    innerScrollRef.current.scrollBy({
      left: direction * scrollAmount,
      behavior: 'smooth',
    });
  };

  return (
    <div
      className="flex-shrink-0 snap-center w-[265px] xs:w-[280px] sm:w-[295px] md:w-[305px] lg:w-[320px] h-[265px] xs:h-[280px] sm:h-[295px] md:h-[305px] lg:h-[320px] aspect-square rounded-3xl bg-slate-950/85 border border-purple-500/25 backdrop-blur-md p-3 sm:p-4 md:p-4.5 shadow-2xl flex flex-col justify-between overflow-hidden relative"
    >
      {/* 1. Category Header with Title, Separator Line & Mini Scroll Controls if overflow */}
      <div className="flex items-center gap-2 mb-1.5 pb-1 border-b border-purple-500/15 shrink-0">
        <span className="text-xs sm:text-[13px] md:text-sm font-semibold tracking-wider uppercase text-purple-200/90 font-sans truncate">
          {category.name}
        </span>
        <div className="flex-1 h-px bg-gradient-to-r from-purple-500/40 via-purple-500/15 to-transparent" />
        {hasOverflowSkills && (
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleScrollInner(-1);
              }}
              className="p-1 rounded-full bg-purple-950/70 border border-purple-500/30 text-purple-300 hover:text-white transition cursor-pointer"
              aria-label={`Scroll ${category.name} skills left`}
              title="Previous skills"
            >
              <ChevronLeft size={10} />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleScrollInner(1);
              }}
              className="p-1 rounded-full bg-purple-950/70 border border-purple-500/30 text-purple-300 hover:text-white transition cursor-pointer"
              aria-label={`Scroll ${category.name} skills right`}
              title="Next skills"
            >
              <ChevronRight size={10} />
            </button>
          </div>
        )}
      </div>

      {/* 2. Skills Region: 2 Rows, Horizontal Scrolling for overflow, min 4 visible */}
      <div className="relative flex-1 flex items-center justify-center overflow-hidden my-auto">
        <div
          ref={innerScrollRef}
          className={`flex items-center gap-2 xs:gap-2.5 sm:gap-3 overflow-x-auto scroll-smooth snap-x snap-mandatory touch-pan-x py-1 px-1 scrollbar-none w-full ${
            columns.length <= 2 ? 'justify-center' : 'justify-start'
          }`}
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            WebkitOverflowScrolling: 'touch',
          }}
        >
          {columns.map((col, idx) => (
            <div
              key={idx}
              className="flex flex-col gap-2 xs:gap-2.5 sm:gap-3 shrink-0 snap-start items-center justify-center"
            >
              <SkillCard skill={col.top} onSelect={onSelectSkill} />
              {col.bottom ? (
                <SkillCard skill={col.bottom} onSelect={onSelectSkill} />
              ) : (
                /* Invisible placeholder to preserve equal grid balancing */
                <div className="w-[80px] xs:w-[84px] sm:w-[88px] md:w-[92px] h-[80px] xs:h-[84px] sm:h-[88px] md:h-[92px] invisible pointer-events-none" />
              )}
            </div>
          ))}
        </div>

        {/* Subtle right-edge fade mask when more skills exist */}
        {hasOverflowSkills && (
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-5 bg-gradient-to-l from-slate-950/80 to-transparent rounded-r-3xl" />
        )}
      </div>

      {/* 3. Subtle bottom hint if category has overflow skills */}
      
    </div>
  );
}

export function SkillsSection({
  progress,
  selectedSkill,
  onCloseSkill,
  onSelectSkill,
}: SkillsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [activePanelIndex, setActivePanelIndex] = useState<number>(0);
  const [isScrollable, setIsScrollable] = useState(false);
  const panelsScrollRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Active in scroll progress 0.35 - 0.52
  const calcOpacity = () => {
    if (progress < 0.34 || progress > 0.52) return 0;
    if (progress < 0.38) return (progress - 0.34) / 0.04;
    if (progress > 0.48) return (0.52 - progress) / 0.04;
    return 1;
  };

  const opacity = calcOpacity();
  const isVisible = opacity > 0.01;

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
    if (el.firstElementChild) {
      observer.observe(el.firstElementChild);
    }
    window.addEventListener('resize', checkOverflow);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', checkOverflow);
    };
  }, [isVisible, activeCategory]);

  useBoundaryScrollHandoff(scrollContainerRef, isVisible && isScrollable);

  const filteredCategories: SkillCategoryGroup[] =
    activeCategory === 'All'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.name === activeCategory);

  // Reset panel scroll position when category selection changes
  useEffect(() => {
    setActivePanelIndex(0);
    if (panelsScrollRef.current) {
      panelsScrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  }, [activeCategory]);

  // Track active panel index during horizontal scroll
  const handlePanelsScroll = () => {
    if (!panelsScrollRef.current) return;
    const { scrollLeft, clientWidth } = panelsScrollRef.current;
    if (clientWidth === 0) return;
    // Estimate current index based on scroll offset
    const panelWidth = panelsScrollRef.current.firstElementChild?.clientWidth || 285;
    const index = Math.round(scrollLeft / (panelWidth + 16));
    const clamped = Math.max(0, Math.min(index, filteredCategories.length - 1));
    setActivePanelIndex(clamped);
  };

  // Scroll to previous / next category panel
  const handleScrollToPanel = (direction: -1 | 1) => {
    if (!panelsScrollRef.current) return;
    const targetIndex = Math.max(
      0,
      Math.min(activePanelIndex + direction, filteredCategories.length - 1)
    );
    const children = panelsScrollRef.current.children;
    if (children[targetIndex]) {
      (children[targetIndex] as HTMLElement).scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'start',
      });
      setActivePanelIndex(targetIndex);
    }
  };

  // Jump to specific category panel on dot click
  const handleJumpToPanel = (index: number) => {
    if (!panelsScrollRef.current) return;
    const children = panelsScrollRef.current.children;
    if (children[index]) {
      (children[index] as HTMLElement).scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'start',
      });
      setActivePanelIndex(index);
    }
  };

  if (!isVisible) return null;

  return (
    <div
      ref={scrollContainerRef}
      style={{ opacity }}
      className={`fixed inset-0 pointer-events-none z-10 flex flex-col items-center justify-center pt-[4.5rem] sm:pt-20 pb-3 px-2.5 sm:px-4 md:px-6 transition-opacity duration-300 ${
        isScrollable ? 'overflow-y-auto' : 'overflow-y-hidden'
      }`}
    >
      {/* Unified container eliminating excessive vertical gap between filters and containers */}
      <div className="w-full max-w-6xl flex flex-col items-center gap-2 sm:gap-3 my-auto">
        
        {/* ==============================================================
            CHAPTER II HEADING (Matching reference hierarchy & styling)
           ============================================================== */}
        <div className="text-center pointer-events-auto space-y-1 sm:space-y-1.5 px-1">
          <div className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-mono uppercase tracking-[0.2em] sm:tracking-[0.28em] text-black">
            <Sparkles size={13} className="text-black shrink-0" />
            <span>The Constellation of Knowledge</span>
          </div>
          <h2 className="font-serif text-[clamp(1.25rem,3.2vw,2.5rem)] text-black font-light tracking-wide uppercase leading-tight">
            THE TECHNOLOGIES BEHIND THE VISION
          </h2>
        </div>

        {/* ==============================================================
            TOP HEADER: Category Filter Pills (Preserved)
           ============================================================== */}
        <div className="max-w-4xl mx-auto text-center pointer-events-auto">
          <div className="inline-block p-2.5 sm:p-3.5 rounded-2xl sm:rounded-3xl bg-slate-950/80 border border-purple-500/20 backdrop-blur-md shadow-2xl">
            <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() => setActiveCategory('All')}
                className={`px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full text-xs sm:text-[13px] font-sans tracking-wider transition-all duration-300 cursor-pointer ${
                  activeCategory === 'All'
                    ? 'bg-purple-600 text-white shadow-[0_0_15px_rgba(168,85,247,0.5)]'
                    : 'bg-black/50 text-slate-300 hover:text-white border border-white/10'
                }`}
              >
                All Technologies
              </button>
              {SKILL_CATEGORIES.map((cat) => (
                <button
                  key={cat.name}
                  type="button"
                  onClick={() => setActiveCategory(cat.name)}
                  className={`px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full text-xs sm:text-[13px] font-sans tracking-wider transition-all duration-300 cursor-pointer ${
                    activeCategory === cat.name
                      ? 'bg-purple-600 text-white shadow-[0_0_15px_rgba(168,85,247,0.5)]'
                      : 'bg-black/50 text-slate-300 hover:text-white border border-white/10'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ==============================================================
            SKILLS SUBSECTIONS: Uniform Square Containers & Outer Horizontal Track
           ============================================================== */}
        <div className="w-full max-w-6xl mx-auto pointer-events-auto">
          {/* Horizontal Category Panels Track */}
          <div
            ref={panelsScrollRef}
            onScroll={handlePanelsScroll}
            className={`flex overflow-x-auto snap-x snap-mandatory scroll-smooth touch-pan-x gap-3.5 sm:gap-4 md:gap-5 pb-1 pt-0.5 px-3 scrollbar-none w-full ${
              filteredCategories.length === 1 ? 'justify-center' : ''
            }`}
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
              WebkitOverflowScrolling: 'touch',
            }}
          >
            {filteredCategories.map((category) => (
              <SkillCategorySquarePanel
                key={category.name}
                category={category}
                onSelectSkill={onSelectSkill}
              />
            ))}
          </div>

          {/* Minimal Category Navigation Chevrons & Indicators (when viewing All Constellations) */}
          {filteredCategories.length > 1 && (
            <div className="flex items-center justify-between px-3 mt-2 text-[10px] text-purple-300/80 font-sans tracking-widest max-w-xs sm:max-w-sm mx-auto">
              <button
                type="button"
                onClick={() => handleScrollToPanel(-1)}
                disabled={activePanelIndex === 0}
                aria-label="Previous skill category"
                className="p-1 sm:p-1.5 rounded-full bg-purple-950/60 border border-purple-500/25 text-purple-300 disabled:opacity-25 disabled:cursor-not-allowed hover:bg-purple-900/60 hover:text-white transition cursor-pointer"
              >
                <ChevronLeft size={13} />
              </button>

              <div className="flex items-center gap-1.5">
                {filteredCategories.map((cat, idx) => (
                  <button
                    key={cat.name}
                    type="button"
                    onClick={() => handleJumpToPanel(idx)}
                    aria-label={`Jump to ${cat.name}`}
                    className={`transition-all duration-300 rounded-full cursor-pointer ${
                      idx === activePanelIndex
                        ? 'w-5 h-1.5 bg-purple-400 shadow-[0_0_8px_rgba(168,85,247,0.6)]'
                        : 'w-1.5 h-1.5 bg-purple-400/35 hover:bg-purple-400/70'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => handleScrollToPanel(1)}
                disabled={activePanelIndex === filteredCategories.length - 1}
                aria-label="Next skill category"
                className="p-1 sm:p-1.5 rounded-full bg-purple-950/60 border border-purple-500/25 text-purple-300 disabled:opacity-25 disabled:cursor-not-allowed hover:bg-purple-900/60 hover:text-white transition cursor-pointer"
              >
                <ChevronRight size={13} />
              </button>
            </div>
          )}
        </div>

      </div>

      {/* ==============================================================
          SELECTED SKILL DETAIL MODAL (Preserved behavior & styling)
         ============================================================== */}
      {selectedSkill && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md pointer-events-auto transition-all animate-fadeIn">
          <div
            className="relative w-full max-w-md rounded-3xl p-6 sm:p-8 bg-slate-950/95 border border-purple-500/30 shadow-[0_0_50px_rgba(168,85,247,0.25)] space-y-5"
            style={{ borderColor: `${selectedSkill.color}40` }}
          >
            {/* Close Button */}
            <button
              onClick={onCloseSkill}
              aria-label="Close skill modal"
              className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition cursor-pointer"
            >
              <X size={18} />
            </button>

            {/* Modal Header */}
            <div className="flex items-center gap-4">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center bg-black/60 shadow-inner"
                style={{
                  border: `2px solid ${selectedSkill.color}80`,
                  boxShadow: `0 0 20px ${selectedSkill.color}30`,
                }}
              >
                <SkillLogo
                  skillId={selectedSkill.id}
                  className="w-8 h-8 object-contain"
                />
              </div>
              <div>
                <span
                  className="text-[10px] font-mono tracking-widest uppercase block"
                  style={{ color: selectedSkill.color }}
                >
                  {selectedSkill.category} Constellation
                </span>
                <h3 className="font-serif text-2xl font-light text-white tracking-wide">
                  {selectedSkill.name}
                </h3>
              </div>
            </div>

            

            {/* Modal Actions */}
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={onCloseSkill}
                className="px-5 py-2 rounded-full bg-purple-600 hover:bg-purple-500 text-white text-xs font-sans uppercase tracking-wider transition shadow-[0_0_15px_rgba(168,85,247,0.4)] cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
