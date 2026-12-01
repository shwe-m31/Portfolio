import { ProfileFrame } from '../ui/ProfileFrame';

interface AboutSectionProps {
  progress: number;
  isReducedMotion?: boolean;
}

export function AboutSection({ progress, isReducedMotion }: AboutSectionProps) {
  // Active in range 0.15 - 0.33
  const calcOpacity = () => {
    if (progress < 0.15 || progress > 0.33) return 0;
    if (progress < 0.19) return (progress - 0.15) / 0.04;
    if (progress > 0.29) return (0.33 - progress) / 0.04;
    return 1;
  };

  const opacity = calcOpacity();
  if (opacity <= 0.01) return null;

  return (
    <div
      style={{ opacity }}
      className="fixed inset-0 pointer-events-none z-10 flex items-center justify-center p-4 pt-20 sm:pt-20 md:p-8 transition-opacity duration-300 overflow-y-auto"
    >
      <div className="max-w-2xl lg:max-w-3xl w-full mx-auto pointer-events-auto my-auto flex justify-center items-center">
        <ProfileFrame isReducedMotion={isReducedMotion} />
      </div>
    </div>
  );
}
