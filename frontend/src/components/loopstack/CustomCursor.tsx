"use client";

import { useEffect, useRef } from "react";

export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine) and (hover: hover)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduced) return;

    const ring = ringRef.current;
    const card = cardRef.current;
    if (!ring || !card) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let cardX = mouseX;
    let cardY = mouseY;
    let scale = 0;
    let targetScale = 0;
    let isFirstMove = true;
    let isHoveringInteractive = false;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (isFirstMove) {
        cardX = mouseX;
        cardY = mouseY;
        isFirstMove = false;
        card.classList.add("active");
        ring.classList.add("active");
      }

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest("button, a, input, select, textarea, [data-cursor-expand]")
      );

      if (interactive !== isHoveringInteractive) {
        isHoveringInteractive = interactive;
        if (interactive) {
          targetScale = 0;
          ring.classList.add("expanded");
        } else {
          targetScale = 1;
          ring.classList.remove("expanded");
        }
      } else if (!isHoveringInteractive) {
        targetScale = 1;
      }
    };

    const onLeave = () => {
      targetScale = 0;
    };

    const onEnter = () => {
      if (!isHoveringInteractive) targetScale = 1;
    };

    const tick = () => {
      cardX += (mouseX - cardX) * 0.08;
      cardY += (mouseY - cardY) * 0.08;
      scale += (targetScale - scale) * 0.15;

      const ringScale = ring.classList.contains("expanded")
        ? Math.max(scale, 0.9) * 1.55
        : scale;

      card.style.transform = `translate3d(${cardX}px, ${cardY}px, 0) translate(-50%, -50%) scale(${scale})`;
      ring.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(${ringScale})`;

      rafId = window.requestAnimationFrame(tick);
    };

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="cursor-ring-outline" aria-hidden="true" />
      <div ref={cardRef} className="glass-cursor-card" aria-hidden="true">
        <span className="cursor-card-text">
          <span className="text-white">Inspect</span> Live!
        </span>
      </div>
    </>
  );
}
