import { useEffect, useState } from 'react';

export function useTypingLines(lines: string[], pauseMs = 2400): string {
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(lines[0]?.length ?? 0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (lines.length === 0) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setLineIndex(0);
      setCharIndex(lines[0].length);
      return;
    }

    const currentLine = lines[lineIndex];
    let delay = deleting ? 28 : 54;

    if (!deleting && charIndex === currentLine.length) {
      delay = pauseMs;
    } else if (deleting && charIndex === 0) {
      delay = 280;
    }

    const timer = window.setTimeout(() => {
      if (!deleting && charIndex < currentLine.length) {
        setCharIndex((prev) => prev + 1);
      } else if (!deleting && charIndex === currentLine.length) {
        setDeleting(true);
      } else if (deleting && charIndex > 0) {
        setCharIndex((prev) => prev - 1);
      } else {
        setDeleting(false);
        setLineIndex((prev) => (prev + 1) % lines.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [lines, lineIndex, charIndex, deleting, pauseMs]);

  return lines[lineIndex]?.slice(0, charIndex) ?? '';
}
