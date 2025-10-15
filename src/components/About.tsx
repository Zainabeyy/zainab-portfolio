"use client";

import React, { useRef } from "react";
import { motion } from "motion/react";
import useMousePosition from "../hooks/useMousePosition";

export default function About() {
  const [isHovered, setIsHover] = React.useState(false);
  const { x, y } = useMousePosition();
  const maskRef = useRef<HTMLDivElement>(null);

  const size = isHovered ? 200 : 40;

  let maskX = 0;
  let maskY = 0;

  if (maskRef.current && x !== null && y !== null) {
    const rect = maskRef.current.getBoundingClientRect();
    maskX = x - rect.left - size / 2;
    maskY = y - rect.top - size / 2;
  }

  return (
    <section
      id="about"
      className="text-center mx-auto max-w-5xl relative min-h-[50vh] overflow-visible"
    >
      <motion.div
        ref={maskRef}
        style={{
          WebkitMaskImage: "url('/mask.svg')",
          WebkitMaskRepeat: "no-repeat",
          WebkitMaskPosition: "var(--mask-x) var(--mask-y)",
          WebkitMaskSize: "var(--mask-size)",
        }}
        animate={{
          "--mask-x": `${maskX}px`,
          "--mask-y": `${maskY}px`,
          "--mask-size": `${size}px`,
        }}
        transition={{ type: "tween", ease: "backOut", duration: 0.3 }}
        initial={{ opacity: 0, x: -100 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        className="absolute p-20 -inset-[200] text-white bg-gray2 overflow-visible cursor-none"
      >
        <h2
          onMouseEnter={() => setIsHover(true)}
          onMouseLeave={() => setIsHover(false)}
          className="text-larg mb-8 w-fit mx-auto"
        >
          about me
        </h2>
        <p
          onMouseEnter={() => setIsHover(true)}
          onMouseLeave={() => setIsHover(false)}
        >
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
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: -100 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
        className="p-20"
      >
        <h2 className="text-larg mb-8 w-fit mx-auto">about me</h2>
        <p>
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
      </motion.div>
    </section>
  );
}
