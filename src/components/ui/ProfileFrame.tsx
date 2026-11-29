import { Sparkles } from 'lucide-react';

interface ProfileFrameProps {
  imageSrc?: string;
}

export function ProfileFrame({ imageSrc }: ProfileFrameProps) {
  return (
    <div className="relative group w-72 sm:w-80 md:w-96 aspect-[3/4] mx-auto">
      {/* Outer soft auroral glow aura */}
      <div className="absolute -inset-2 rounded-2xl bg-gradient-to-tr from-pink-500/20 via-purple-500/15 to-transparent blur-xl opacity-75 group-hover:opacity-100 transition duration-700 pointer-events-none" />

      {/* Frame container */}
      <div className="relative w-full h-full rounded-2xl overflow-hidden p-[1px] bg-gradient-to-b from-pink-300/40 via-purple-400/20 to-pink-500/30 backdrop-blur-md shadow-2xl">
        <div className="relative w-full h-full rounded-[15px] overflow-hidden bg-gradient-to-b from-slate-950/80 via-purple-950/40 to-slate-950/90 flex flex-col items-center justify-center p-6 text-center">
          
          {imageSrc ? (
            <img
              src={imageSrc}
              alt="Shwetha M - Developer Profile"
              className="w-full h-full object-cover rounded-xl"
            />
          ) : (
            /* Elegant cinematic developer portrait placeholder */
            <div className="relative flex flex-col items-center justify-center w-full h-full">
              {/* Ethereal constellation emblem */}
              <div className="relative w-28 h-28 sm:w-32 sm:h-32 mb-6 rounded-full flex items-center justify-center p-1 bg-gradient-to-tr from-pink-500/40 via-purple-400/30 to-violet-600/40 border border-pink-300/30 shadow-[0_0_30px_rgba(244,114,182,0.3)]">
                <div className="w-full h-full rounded-full bg-slate-950/90 flex items-center justify-center">
                  <span className="font-serif text-3xl sm:text-4xl font-light tracking-wider bg-gradient-to-b from-pink-200 via-purple-200 to-violet-300 bg-clip-text text-transparent">
                    SM
                  </span>
                </div>
                <div className="absolute -top-1 -right-1 text-pink-300 animate-pulse">
                  <Sparkles size={18} />
                </div>
              </div>

              {/* Title & subtitle */}
              <h3 className="font-serif text-xl sm:text-2xl font-light text-pink-100 tracking-wide mb-1">
                Shwetha M
              </h3>
              <p className="text-xs uppercase tracking-widest text-pink-300/80 font-sans mb-3">
                Full-Stack & Systems Developer
              </p>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-500/10 border border-pink-500/25 text-[11px] text-pink-200/90 font-mono tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-pink-400 animate-ping" />
                Bannari Amman Inst. of Technology
              </div>

              {/* Subtle auroral reflection line at bottom */}
              <div className="absolute bottom-4 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-pink-400/30 to-transparent" />
            </div>
          )}

          {/* Corner star accents */}
          <div className="absolute top-2.5 left-2.5 w-1 h-1 rounded-full bg-pink-200 shadow-[0_0_6px_#f472b6]" />
          <div className="absolute top-2.5 right-2.5 w-1 h-1 rounded-full bg-pink-200 shadow-[0_0_6px_#f472b6]" />
          <div className="absolute bottom-2.5 left-2.5 w-1 h-1 rounded-full bg-pink-200 shadow-[0_0_6px_#f472b6]" />
          <div className="absolute bottom-2.5 right-2.5 w-1 h-1 rounded-full bg-pink-200 shadow-[0_0_6px_#f472b6]" />
        </div>
      </div>
    </div>
  );
}
