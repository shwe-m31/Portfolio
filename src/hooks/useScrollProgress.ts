import { useState, useEffect } from 'react';

export interface ChapterInfo {
  index: number;
  id: string;
  title: string;
  romanNumeral: string;
  themeColor: string;
}

export const CHAPTERS: ChapterInfo[] = [
  { index: 0, id: 'intro', title: 'The Frozen Beginning', romanNumeral: 'PROLOGUE', themeColor: '#60a5fa' },
  { index: 1, id: 'about', title: 'The Dreamer', romanNumeral: 'CHAPTER I', themeColor: '#f472b6' },
  { index: 2, id: 'skills', title: 'The Constellation of Knowledge', romanNumeral: 'CHAPTER II', themeColor: '#a855f7' },
  { index: 3, id: 'projects', title: 'Worlds I Have Built', romanNumeral: 'CHAPTER III', themeColor: '#10b981' },
  { index: 4, id: 'achievements', title: 'Moments That Made Me', romanNumeral: 'CHAPTER IV', themeColor: '#f43f5e' },
  { index: 5, id: 'sunrise', title: 'The Next Chapter Begins', romanNumeral: 'CHAPTER V', themeColor: '#f59e0b' },
  { index: 6, id: 'contact', title: 'Connect', romanNumeral: 'CHAPTER VI', themeColor: '#ffffff' },
];

export function useScrollProgress() {
  const [progress, setProgress] = useState<number>(0);
  const [currentChapter, setCurrentChapter] = useState<ChapterInfo>(CHAPTERS[0]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const rawProgress = maxScroll > 0 ? scrollY / maxScroll : 0;
      const clamped = Math.min(Math.max(rawProgress, 0), 1);
      setProgress(clamped);

      // Determine active chapter based on scroll journey range
      if (clamped < 0.14) {
        setCurrentChapter(CHAPTERS[0]);
      } else if (clamped < 0.32) {
        setCurrentChapter(CHAPTERS[1]);
      } else if (clamped < 0.52) {
        setCurrentChapter(CHAPTERS[2]);
      } else if (clamped < 0.74) {
        setCurrentChapter(CHAPTERS[3]);
      } else if (clamped < 0.865) {
        setCurrentChapter(CHAPTERS[4]);
      } else if (clamped < 0.935) {
        setCurrentChapter(CHAPTERS[5]);
      } else {
        setCurrentChapter(CHAPTERS[6]);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return { progress, currentChapter };
}
