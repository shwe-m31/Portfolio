import { useState } from 'react';
import { Mail, Github, Linkedin, Code, Sun, Send, Copy, Check, Phone } from 'lucide-react';

interface ContactSectionProps {
  progress: number;
}

export function ContactSection({ progress }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);

  // Active in scroll progress 0.885 - 1.00 (strictly after Chapter IV ends at 0.875)
  const calcOpacity = () => {
    if (progress < 0.885) return 0;
    if (progress < 0.925) return (progress - 0.885) / 0.04;
    return 1;
  };

  const opacity = calcOpacity();

  // Final emotional credits appear as drone merges into sunrise (0.97 - 1.00)
  const isFinalCredits = progress >= 0.975;

  const copyEmail = () => {
    navigator.clipboard.writeText('shwetham3101@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  if (opacity <= 0.01) return null;

  return (
    <div
      style={{ opacity }}
      className="fixed inset-0 pointer-events-none z-10 flex flex-col justify-between p-4 sm:p-8 md:p-12 transition-opacity duration-300"
    >
      {/* Top Header: Title & Quote */}
      <div className="max-w-4xl mx-auto text-center pointer-events-auto mt-14 sm:mt-8">
        <div className="inline-block p-4 sm:p-5 rounded-3xl bg-slate-950/75 border border-amber-500/20 backdrop-blur-md shadow-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-xs text-amber-300 tracking-[0.25em] uppercase mb-2">
            <Sun size={12} className="text-amber-400" />
            <span>Chapter V &bull; The Next Chapter Begins</span>
          </div>

          <blockquote className="font-serif italic text-lg sm:text-2xl md:text-3xl font-light text-amber-100/95 leading-relaxed cinematic-glow-gold">
            &ldquo;Every ending is simply the beginning of a new possibility. If you have a vision, let&rsquo;s build something extraordinary together.&rdquo;
          </blockquote>
        </div>
      </div>

      {/* Main Contact Card */}
      <div className="my-auto max-w-3xl mx-auto w-full pointer-events-auto">
        <div className="glass-panel-subtle bg-slate-950/85 rounded-3xl p-6 sm:p-10 border border-amber-500/30 text-center space-y-6 shadow-[0_0_50px_rgba(245,158,11,0.15)] backdrop-blur-md">
          
          <div>
            <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl text-white font-light tracking-wide mb-2">
              LET&rsquo;S CONNECT
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed max-w-xl mx-auto">
              I am always eager to explore new software engineering opportunities, collaborate on visionary projects, learn from mentors, and build innovative digital experiences.
            </p>
          </div>

          {/* Direct Contact Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <a
              href="mailto:shwetham3101@gmail.com"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-sans font-semibold text-xs uppercase tracking-wider transition-all duration-300 shadow-[0_0_25px_rgba(245,158,11,0.4)]"
            >
              <Send size={15} />
              <span>shwetham3101@gmail.com</span>
            </a>

            <button
              onClick={copyEmail}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-black/40 hover:bg-black/60 border border-amber-500/30 text-amber-200 text-xs font-sans tracking-wide transition"
            >
              {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
              <span>{copied ? 'Email Copied!' : 'Copy Email'}</span>
            </button>

            <a
              href="tel:6383360037"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-black/40 hover:bg-black/60 border border-amber-500/30 text-amber-200 text-xs font-sans tracking-wide transition"
            >
              <Phone size={14} />
              <span>+91 6383360037</span>
            </a>
          </div>

          {/* Social Profiles Grid */}
          <div className="grid grid-cols-3 gap-3 pt-3 border-t border-amber-500/15">
            <a
              href="https://linkedin.com/in/shwetham3101"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 p-3 rounded-xl bg-amber-950/25 hover:bg-amber-950/50 border border-amber-500/20 text-xs text-amber-200 font-sans tracking-wider transition"
            >
              <Linkedin size={15} />
              <span className="hidden sm:inline">LinkedIn</span>
            </a>
            <a
              href="https://github.com/shwetham3101"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 p-3 rounded-xl bg-amber-950/25 hover:bg-amber-950/50 border border-amber-500/20 text-xs text-amber-200 font-sans tracking-wider transition"
            >
              <Github size={15} />
              <span className="hidden sm:inline">GitHub</span>
            </a>
            <a
              href="https://leetcode.com/u/shwetham3101"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 p-3 rounded-xl bg-amber-950/25 hover:bg-amber-950/50 border border-amber-500/20 text-xs text-amber-200 font-sans tracking-wider transition"
            >
              <Code size={15} />
              <span className="hidden sm:inline">LeetCode</span>
            </a>
          </div>

          <div className="text-[11px] text-amber-300/80 font-sans tracking-widest uppercase">
            Salem, Tamil Nadu, India &bull; Bannari Amman Institute of Technology
          </div>
        </div>
      </div>

      {/* FINAL CINEMATIC CLIMAX SEQUENCE */}
      {isFinalCredits ? (
        <div className="text-center pb-8 pointer-events-none animate-blur-reveal">
          <p className="font-serif text-2xl sm:text-4xl text-amber-100 font-light tracking-[0.25em] uppercase cinematic-glow-gold mb-2">
            The Story Continues.
          </p>
          <p className="text-xs sm:text-sm font-sans tracking-[0.45em] uppercase text-amber-300 font-medium">
            Powered by Passion. Driven by Dreams.
          </p>
        </div>
      ) : (
        <div className="text-center pb-6 pointer-events-none">
          <span className="text-[11px] text-amber-300/80 font-sans tracking-widest uppercase">
            Approaching the golden sunrise &bull; Scroll to conclusion
          </span>
        </div>
      )}
    </div>
  );
}
