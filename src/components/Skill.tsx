"use client";

import React from "react";
import Image from "next/image";
import { motion, useMotionValue, useTransform } from "motion/react";

export default function Skill({
  tech,
}: {
  tech: { title: string; img: string };
}) {
  const [isHover, setIsHover] = React.useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-50, 50], [8, -8]);
  const rotateY = useTransform(x, [-50, 50], [-8, 8]);

  function handleMouseMove(e: React.MouseEvent<HTMLLIElement, MouseEvent>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const offsetX = e.clientX - rect.left - rect.width / 2;
    const offsetY = e.clientY - rect.top - rect.height / 2;
    x.set(offsetX);
    y.set(offsetY);
  }

  return (
    <motion.li
      onMouseMove={handleMouseMove} // ✅ FIXED HERE
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}
      style={{
        rotateX,
        rotateY,
        scale: isHover ? 1.03 : 1,
        transition: "all 0.1s ease-out",
      }}
      className="p-3 rounded-lg contBorder backdrop-blur-sm bg-gray-900/20 max-h-32 flex flex-col items-center justify-center gap-2 w-28 transition-all duration-300"
    >
      <span className="text-sm text-white font-semibold capitalize whitespace-nowrap">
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
  );
}
