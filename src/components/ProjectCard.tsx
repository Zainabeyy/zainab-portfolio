"use client";

import React from "react";
import { Link2 } from "lucide-react";
import Image from "next/image";
import { motion, useMotionValue, useTransform } from "motion/react";
import Link from "next/link";
import { projectType } from "@/type";

export default function ProjectCard({ project }: { project: projectType }) {
  const [isHover, setIsHover] = React.useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // 🎯 Adjust tilt range
  const rotateX = useTransform(y, [-50, 50], [5, -5]);
  const rotateY = useTransform(x, [-50, 50], [-5, 5]);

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
    >
      <motion.li
        style={{
          rotateX,
          rotateY,
          scale: isHover ? 1.04 : 1,
          transformStyle: "preserve-3d",
          transition: "all 0.25s ease-out",
        }}
        key={project.title}
        className="max-w-90 min-w-68 h-[590px] p-1.5 rounded-2xl overflow-hidden shadow-lg bg-white/20 backdrop-blur-md contBorder"
      >
        <Image
          src={`/project-img/${project.image}`}
          alt={project.title}
          width={1902}
          height={919}
          className="w-full h-52 rounded-xl contBorder"
        />

        <div className="p-2 py-5 flex flex-col gap-3 items-start">
          <h3 className="text-xl font-semibold">{project.title}</h3>
          <p className="text-sm text-gray-600 text-left">
            {project.description}
          </p>
          <ul className="flex flex-wrap gap-2 text-xs text-accent font-medium">
            {project.tech.map((t) => (
              <li key={t} className="bg-gray-100 px-2 py-1 rounded-md">
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-3 text-base">
            <Link
              href={project.demo}
              target="_blank"
              className="hover:text-accent transition-colors flex gap-1 mb-3"
            >
              <Link2 />
              Live Demo
            </Link>
            <Link
              href={project.github}
              target="_blank"
              className="hover:text-accent transition-colors flex gap-1 items-center"
            >
              <Link2 />
              GitHub
            </Link>
          </div>
        </div>
      </motion.li>
    </div>
  );
}
