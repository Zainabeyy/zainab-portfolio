"use client";

import { useEffect, useRef } from "react";

export default function InteractiveCursor() {
  const gradientOffset = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (window.matchMedia("(hover: none)").matches) {
      // for touch screen → hide bubble
      const interBubble =
        document.querySelector<HTMLDivElement>(".interactive");
      if (interBubble) interBubble.style.display = "none";
      return;
    }
    const interBubble = document.querySelector<HTMLDivElement>(".interactive");
    if (!interBubble) return;

    let curX = 0;
    let curY = 0;
    let tgX = 0;
    let tgY = 0;

    let lastTgX = 0;
    let lastTgY = 0;

    function move() {
      curX += (tgX - curX) / 8;
      curY += (tgY - curY) / 8;

      const velocityX = (tgX - lastTgX) * 2;
      const velocityY = (tgY - lastTgY) * 2;

      lastTgX = tgX;
      lastTgY = tgY;

      const lerpFactor = 0.1;
      const targetOffsetX = Math.max(-100, Math.min(100, velocityX));
      const targetOffsetY = Math.max(-100, Math.min(100, velocityY));

      gradientOffset.current.x +=
        (targetOffsetX - gradientOffset.current.x) * lerpFactor;
      gradientOffset.current.y +=
        (targetOffsetY - gradientOffset.current.y) * lerpFactor;

      if (interBubble) {
        interBubble.style.transform = `translate(${Math.round(
          curX
        )}px, ${Math.round(curY)}px)`;

        interBubble.style.background = `radial-gradient(
            circle at ${60 + gradientOffset.current.x}% ${
          60 + gradientOffset.current.y
        }%,
            rgba(var(--yellow), 0.8) 0,
            rgba(var(--red), 1) 30%,
            rgba(var(--yellow), 0) 50%
          ) no-repeat`;
      }
      requestAnimationFrame(move);
    }

    const handleMouseMove = (event: MouseEvent) => {
      tgX = event.clientX;
      tgY = event.clientY;
    };

    window.addEventListener("mousemove", handleMouseMove);
    requestAnimationFrame(move);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return <div className="interactive"></div>;
}
