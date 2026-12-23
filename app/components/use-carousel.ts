"use client";
import { useState, useEffect, useCallback, useRef } from "react";
export function useCarousel(count: number, interval: number) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(true);
  const startX = useRef<number | null>(null);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (query.matches) setPlaying(false);
    const reduced = (event: MediaQueryListEvent) => { if (event.matches) setPlaying(false); };
    const visibility = () => setVisible(!document.hidden);
    visibility();
    query.addEventListener("change", reduced);
    document.addEventListener("visibilitychange", visibility);
    return () => { query.removeEventListener("change", reduced); document.removeEventListener("visibilitychange", visibility); };
  }, []);
  const move = useCallback((amount: number) => setIndex(i => (i + amount + count) % count), [count]);
  useEffect(() => {
    if (!playing || hovered || focused || !visible || count < 2) return;
    const timer = window.setInterval(() => move(1), interval);
    return () => window.clearInterval(timer);
  }, [count, focused, hovered, interval, move, playing, visible, index]);
  return { index, setIndex, move, playing, toggle: () => setPlaying(v => !v),
    handlers: {
      onMouseEnter: () => setHovered(true), onMouseLeave: () => setHovered(false),
      onFocusCapture: () => setFocused(true),
      onBlurCapture: (e: React.FocusEvent<HTMLElement>) => { if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false); },
      onTouchStart: (e: React.TouchEvent<HTMLElement>) => { startX.current = e.touches[0].clientX; },
      onTouchEnd: (e: React.TouchEvent<HTMLElement>) => { if (startX.current === null) return; const delta = e.changedTouches[0].clientX - startX.current; if (Math.abs(delta) > 55) move(delta < 0 ? 1 : -1); startX.current = null; },
      onTouchCancel: () => { startX.current = null; },
    }
  };
}
