import Hero from "@/components/Hero";
import Skill from "@/components/Skill";
import { projects } from "../data/project-data.js";
import { techStack } from "../data/tech-stack.js";
import About from "@/components/About";
import ProjectCard from "@/components/ProjectCard";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <main className="px-6 md:px-28 overflow-hidden max-w-screen">
        <Hero />
        <About />
        <section id="skills" className="mt-40">
          <h2 className="text-larg text-center">Tech Stack</h2>
          <ul className="grid grid-cols-[repeat(auto-fit,minmax(7rem,1fr))] justify-items-center max-w-5xl mx-auto mt-20 gap-6">
            {techStack.map((tech, index) => (
              <Skill tech={tech} key={index} />
            ))}
          </ul>
        </section>

        <section id="projects" className="text-center max-w-6xl mx-auto mt-40">
          <h2 className="text-larg mb-8">Projects</h2>
          <ul className="flex flex-wrap justify-evenly gap-8 my-20">
            {projects.map((project, index) => (
              <ProjectCard project={project} key={index} />
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
