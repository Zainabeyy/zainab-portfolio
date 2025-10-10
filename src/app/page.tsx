import Hero from "@/components/Hero";
import Skill from "@/components/Skill";
import { Link } from "lucide-react";
import Image from "next/image";

export default function Home() {
  const techStackIcon = [
    { title: "Html", img: "html.svg" },
    { title: "CSS", img: "css.svg" },
    { title: "JavaScript", img: "javascript.svg" },
    { title: "React", img: "react.svg" },
    { title: "Tailwind CSS", img: "tailwind-css.svg" },
    { title: "Typescript", img: "typescript.svg" },
    { title: "firebase", img: "firebase.svg" },
    { title: "framer motion", img: "framer-motion.svg" },
    { title: "github", img: "github.svg" },
    { title: "git", img: "git.svg" },
  ];
  const projects = [
    {
      title: "Ghibli Todo App",
      description:
        "A Studio Ghibli–themed todo app with animations and dark mode.",
      image: "/images/ghibli-todo.png",
      tech: ["React", "TypeScript", "Tailwind CSS"],
      demo: "https://ghibli-todo.netlify.app",
      github: "https://github.com/zainabeyy/ghibli-todo",
    },
    {
      title: "CRM Dashboard",
      description: "A Firebase-powered CRM dashboard for managing user emails.",
      image: "/images/crm-dashboard.png",
      tech: ["React", "Firebase", "Tailwind CSS"],
      demo: "https://zainab-crm.netlify.app",
      github: "https://github.com/zainabeyy/crm-dashboard",
    },
  ];
  return (
    <main className="px-6 md:px-28 overflow-hidden max-w-screen">
      <Hero />
      <section id="about" className="text-center max-w-3xl mx-auto">
        <h2 className="text-larg mb-8">about me</h2>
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
      </section>
      <section id="skills" className="mt-30">
        <h2 className="text-larg text-center">Tech Stack</h2>
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(7rem,1fr))] justify-items-center max-w-3xl mx-auto mt-10 gap-6">
          {techStackIcon.map((tech, index) => (
            <Skill tech={tech} key={index} />
          ))}
        </ul>
      </section>

      <section id="projects" className="text-center max-w-3xl mx-auto mt-30">
        <h2 className="text-larg mb-8">Projects</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="w-56 rounded-2xl overflow-hidden shadow-lg bg-white/20 backdrop-blur-md border border-gray-200 hover:scale-[1.02] transition-transform duration-300"
            >
              <Image
                src={project.image}
                alt={project.title}
                width={500}
                height={300}
                className="w-full h-52 object-cover"
              />

              <div className="p-5 flex flex-col gap-3">
                <h3 className="text-xl font-semibold">{project.title}</h3>
                <p className="text-sm text-gray-600">{project.description}</p>
                <ul className="flex flex-wrap gap-2 text-xs text-accent font-medium">
                  {project.tech.map((t) => (
                    <li key={t} className="bg-gray-100 px-2 py-1 rounded-md">
                      {t}
                    </li>
                  ))}
                </ul>

                <div className="flex gap-4 mt-3">
                  <Link
                    href={project.demo}
                    target="_blank"
                    className="underline hover:text-accent transition-colors"
                  >
                    Live Demo
                  </Link>
                  <Link
                    href={project.github}
                    target="_blank"
                    className="underline hover:text-accent transition-colors"
                  >
                    GitHub
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
