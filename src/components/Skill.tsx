"use client";

import React from "react";
import Image from "next/image";
import { motion, useMotionValue, useTransform } from "motion/react";
import { skillType } from "@/type";

export default function Skill({
  tech,
}: {
  tech: skillType;
}) {
  const [isHover, setIsHover] = React.useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // 🎯 Adjust tilt range
  const rotateX = useTransform(y, [-100, 100], [15, -15]);
  const rotateY = useTransform(x, [-100, 100], [-15, 15]);

  // ✅ lift up by translating in Z manually
  const lift = isHover ? 30 : 0; // pixels toward the viewer

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement, MouseEvent>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const offsetX = e.clientX - rect.left - rect.width / 2;
    const offsetY = e.clientY - rect.top - rect.height / 2;
    x.set(offsetX);
    y.set(offsetY);
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => {
        setIsHover(false);
        x.set(0);
        y.set(0);
      }}
      style={{
        perspective: 1000, // 👈 must be on parent
      }}
      className="flex justify-center items-center"
    >
      <motion.li
        style={{
          rotateX,
          rotateY,
          scale: isHover ? 1.08 : 1,
          transform: `translateZ(${lift}px)`, // 👈 manually add z movement here
          transformStyle: "preserve-3d",
          transition: "all 0.25s ease-out",
        }}
        className="p-3 rounded-xl contBorder backdrop-blur-sm bg-white/20 shadow-lg hover:shadow-2xl max-h-32 flex flex-col items-center justify-center gap-2 w-28 transition-all duration-300"
      >
        <span className="text-sm text-black font-semibold capitalize whitespace-nowrap">
          {tech.title}
        </span>
        <Image
          src={`./tech-icons/${tech.img}`}
          alt={tech.title}
          width={70}
          height={70}
          className="w-auto max-h-[70px] h-[70px]"
        />
      </motion.li>
    </div>
  );
}
