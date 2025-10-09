import Hero from "@/components/Hero";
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
  ];
  return (
    <main className="px-6 md:px-28 overflow-hidden max-w-screen">
      <Hero />
      <section id="about-me" className="text-center max-w-3xl mx-auto">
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
      <section id="tech-stack" className="mt-30">
        <h2 className="text-larg text-center">Tech Stack</h2>
        <ul className="flex flex-wrap justify-between items-center max-w-3xl">
          {techStackIcon.map((tech, index) => (
            <li key={index} className="p-3 rounded-lg contBorder backdrop-blur-sm bg-black/40 max-h-32">
              <span className="text-sm font-semibold mb-2 capitalize text-center">{tech.title}</span>
              <Image src={tech.img} alt={tech.title} width={70} height={70} />
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
