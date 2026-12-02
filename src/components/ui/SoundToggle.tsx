
import { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export function SoundToggle() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio('/assets/audio/themeAudio.aac');
    audio.loop = true;
    audio.volume = 0.4;
    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.currentTime = 0;
      audioRef.current = null;
    };
  }, []);

  const toggleSound = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!isPlaying) {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch (error) {
        console.warn('Audio playback failed:', error);
      }
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  return (
    <button
      onClick={toggleSound}
      className="p-2 sm:p-2.5 rounded-full glass-panel-subtle border border-white/10 hover:border-white/30 text-slate-300 hover:text-white transition shadow-lg backdrop-blur-md"
      title={isPlaying ? 'Mute Background Music' : 'Enable Background Music'}
      aria-label={isPlaying ? 'Mute Background Music' : 'Enable Background Music'}
    >
      {isPlaying ? (
        <Volume2 size={16} className="text-pink-300 animate-pulse" />
      ) : (
        <VolumeX size={16} />
      )}
    </button>
  );
}
