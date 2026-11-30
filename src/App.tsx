import { useState, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { CinematicCanvas } from './components/cinematic/CinematicCanvas';
import { IntroSection } from './components/sections/IntroSection';
import { AboutSection } from './components/sections/AboutSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { AchievementsSection } from './components/sections/AchievementsSection';
import { SunriseSection } from './components/sections/SunriseSection';
import { ContactSection } from './components/sections/ContactSection';
import { UnderwaterOverlay } from './components/ui/UnderwaterOverlay';
import { JourneyProgress } from './components/ui/JourneyProgress';
import { FloatingNavigation } from './components/ui/FloatingNavigation';
import { useScrollProgress } from './hooks/useScrollProgress';
import { useReducedMotion } from './hooks/useReducedMotion';
import { SkillItem } from './data/skills';

export function App() {
  const { progress, currentChapter } = useScrollProgress();
  const { isReducedMotion, toggleReducedMotion } = useReducedMotion();
  const [selectedSkill, setSelectedSkill] = useState<SkillItem | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  // Initialize Lenis smooth scroll on non-reduced-motion setups
  useEffect(() => {
    if (isReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.85,
    });

    lenisRef.current = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    const animId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(animId);
      lenis.destroy();
    };
  }, [isReducedMotion]);

  // Jump smoothly to a specific chapter
  const handleJumpToChapter = (chapterIndex: number) => {
    const targets: Record<number, number> = {
      0: 0.00,
      1: 0.22,
      2: 0.42,
      3: 0.65,
      4: 0.81,
      5: 0.895,
      6: 0.97,
    };
    const targetProgress = targets[chapterIndex] ?? 0;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const targetScrollY = targetProgress * maxScroll;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetScrollY, { duration: 2 });
    } else {
      window.scrollTo({ top: targetScrollY, behavior: 'smooth' });
    }
  };

  const isChapter6 = progress >= 0.935;

  return (
    <div className="relative bg-black text-white selection:bg-pink-500 selection:text-white">
      {/* Cinematic Vignette and Subtle Grain (Hidden in Chapter VI pure black celestial space) */}
      {!isChapter6 && <div className="cinematic-vignette" />}
      {!isChapter6 && <div className="cinematic-scanlines" />}

      {/* 3D Cinematic Canvas (fixed full-screen background) */}
      <CinematicCanvas
        progress={progress}
        isReducedMotion={isReducedMotion}
        onSelectSkill={(skill) => setSelectedSkill(skill)}
      />

      {/* Underwater Transition Effect during Lake Dive */}
      <UnderwaterOverlay progress={progress} />

      {/* Fixed UI Overlays */}
      <JourneyProgress
        progress={progress}
        currentChapter={currentChapter}
        onJumpToChapter={handleJumpToChapter}
      />

      <FloatingNavigation
        progress={progress}
        isReducedMotion={isReducedMotion}
        onToggleReducedMotion={toggleReducedMotion}
        onJumpToChapter={handleJumpToChapter}
      />

      {/* Storyline Sections Revealed by Scroll Position */}
      <main aria-label="Cinematic Portfolio Journey">
        <IntroSection progress={progress} />
        <AboutSection progress={progress} isReducedMotion={isReducedMotion} />
        <SkillsSection
          progress={progress}
          selectedSkill={selectedSkill}
          onCloseSkill={() => setSelectedSkill(null)}
          onSelectSkill={(skill) => setSelectedSkill(skill)}
        />
        <ProjectsSection progress={progress} />
        <AchievementsSection progress={progress} />
        <SunriseSection progress={progress} />
        <ContactSection progress={progress} />
      </main>

      {/* Virtual Scroll Height Runway (1000vh provides smooth cinematic journey pacing) */}
      <div className="relative w-full h-[1000vh] pointer-events-none" aria-hidden="true" />
    </div>
  );
}

export default App;
