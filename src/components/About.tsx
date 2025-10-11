"use client";

import React, { useRef } from "react";
import { motion } from "motion/react";
import useMousePosition from "../hooks/useMousePosition";

export default function About() {
  const [isHovered, setIsHover] = React.useState(false);
  const { x, y } = useMousePosition();
  const maskRef = useRef<HTMLDivElement>(null);

  const size = isHovered ? 400 : 40;

  let maskX = 0;
  let maskY = 0;

  if (maskRef.current && x !== null && y !== null) {
    const rect = maskRef.current.getBoundingClientRect();
    maskX = x - rect.left - size / 2;
    maskY = y - rect.top - size / 2;
  }

  return (
    <section id="about" className="text-center max-w-5xl mx-auto">
      <h2 className="text-larg mb-8">about me</h2>
      <div className="relative">
        <motion.div
          ref={maskRef}
          animate={
            {
              WebkitMaskPosition: `${maskX}px ${maskY}px`,
              WebkitMaskSize: `${size}px`,
            } as any
          }
          transition={{ type: "tween", ease: "backOut", duration: 0.3 }}
          className="mask"
        >
          <p
            onMouseEnter={() => setIsHover(true)}
            onMouseLeave={() => setIsHover(false)}
            className="maskP"
          >
            Hi, I’m a frontend developer. I bring designs to life by
            transforming them into clean, reusable, and scalable code. I focus
            on creating interfaces that are pixel-perfect, responsive across all
            screen sizes, and accessible to everyone. I care about the details.
            I make sure animations flow naturally to match the design, improve
            website performance with tools like PageSpeed Insights, and write
            code that’s not only efficient but also understandable for future
            developers. Other than coding, I enjoy drawing, watercolor painting,
            reading, and crocheting.
          </p>
        </motion.div>

        <p className="maskP">
          Hi, I’m a frontend developer. I bring designs to life by transforming
          them into clean, reusable, and scalable code. I focus on creating
          interfaces that are pixel-perfect, responsive across all screen sizes,
          and accessible to everyone. I care about the details. I make sure
          animations flow naturally to match the design, improve website
          performance with tools like PageSpeed Insights, and write code that’s
          not only efficient but also understandable for future developers.
          Other than coding, I enjoy drawing, watercolor painting, reading, and
          crocheting.
        </p>
      </div>
    </section>
  );
}
