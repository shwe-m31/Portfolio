import { useState } from 'react';
import { Mail, Github, Linkedin, Code, Send, Copy, Check, Phone, Sparkles } from 'lucide-react';

interface ContactSectionProps {
  progress: number;
}

export function ContactSection({ progress }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);

  // Active in scroll progress 0.935 - 1.00 (Chapter VI: Celestial Cosmos & Connect)
  const calcOpacity = () => {
    if (progress < 0.935) return 0;
    if (progress < 0.96) return (progress - 0.935) / 0.025;
    return 1;
  };

  const opacity = calcOpacity();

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
      {/* Top Header: Title & Subtitle */}
      <div className="max-w-4xl mx-auto text-center pointer-events-auto mt-14 sm:mt-8">
        <div className="inline-block p-4 sm:p-5 rounded-3xl bg-black/80 border border-white/20 backdrop-blur-md shadow-2xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-xs text-slate-200 tracking-[0.25em] uppercase mb-2">
            <Sparkles size={13} className="text-white" />
            <span>Chapter VI &bull; Connect</span>
          </div>

          <h2 className="font-serif italic text-lg sm:text-2xl md:text-3xl font-light text-white leading-relaxed">
            Let&rsquo;s Build Something Extraordinary Together
          </h2>
        </div>
      </div>

      {/* Main Contact Card */}
      <div className="my-auto max-w-3xl mx-auto w-full pointer-events-auto">
        <div className="glass-panel-subtle bg-black/85 rounded-3xl p-6 sm:p-10 border border-white/20 text-center space-y-6 shadow-2xl backdrop-blur-md">
          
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
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-slate-200 text-slate-950 font-sans font-semibold text-xs uppercase tracking-wider transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.25)]"
            >
              <Send size={15} />
              <span>shwetham3101@gmail.com</span>
            </a>

            <button
              onClick={copyEmail}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs font-sans tracking-wide transition"
            >
              {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
              <span>{copied ? 'Email Copied!' : 'Copy Email'}</span>
            </button>

            <a
              href="tel:6383360037"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs font-sans tracking-wide transition"
            >
              <Phone size={14} />
              <span>+91 6383360037</span>
            </a>
          </div>

          {/* Social Profiles Grid */}
          <div className="grid grid-cols-3 gap-3 pt-3 border-t border-white/10">
            <a
              href="https://linkedin.com/in/shwetham3101"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs text-white font-sans tracking-wider transition"
            >
              <Linkedin size={15} />
              <span className="hidden sm:inline">LinkedIn</span>
            </a>
            <a
              href="https://github.com/shwetham3101"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs text-white font-sans tracking-wider transition"
            >
              <Github size={15} />
              <span className="hidden sm:inline">GitHub</span>
            </a>
            <a
              href="https://leetcode.com/u/shwetham3101"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs text-white font-sans tracking-wider transition"
            >
              <Code size={15} />
              <span className="hidden sm:inline">LeetCode</span>
            </a>
          </div>

          <div className="text-[11px] text-slate-400 font-sans tracking-widest uppercase">
            Salem, Tamil Nadu, India &bull; Bannari Amman Institute of Technology
          </div>
        </div>
      </div>

      {/* Bottom Cinematic Ending Note */}
      <div className="text-center pointer-events-auto pb-4">
        <p className="text-[10px] sm:text-xs text-slate-400 font-mono tracking-widest uppercase">
          End of the Flight Journey &bull; The Stars Await Beyond
        </p>
      </div>
    </div>
  );
}
