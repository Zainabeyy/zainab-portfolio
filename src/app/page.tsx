import Hero from "@/components/Hero";
import Skill from "@/components/Skill";
import { Link2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { projects } from "../data/project-data.js";
import { techStack } from "../data/tech-stack.js";
import About from "@/components/About";

export default function Home() {
  return (
    <main className="px-6 md:px-28 overflow-hidden max-w-screen">
      <Hero />
      <About/>
      <section id="skills" className="mt-40">
        <h2 className="text-larg text-center">Tech Stack</h2>
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(7rem,1fr))] justify-items-center max-w-5xl mx-auto mt-10 gap-6">
          {techStack.map((tech, index) => (
            <Skill tech={tech} key={index} />
          ))}
        </ul>
      </section>

      <section id="projects" className="text-center max-w-6xl mx-auto mt-30">
        <h2 className="text-larg mb-8">Projects</h2>
        <ul className="flex flex-wrap justify-evenly gap-8">
          {projects.map((project) => (
            <li
              key={project.title}
              className="max-w-90 min-w-68 p-1.5 rounded-2xl overflow-hidden shadow-lg bg-white/20 backdrop-blur-md contBorder hover:scale-[1.02] transition-transform duration-300"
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
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
