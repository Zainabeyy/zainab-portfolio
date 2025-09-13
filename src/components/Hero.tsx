"use client";

import { motion } from "motion/react";
import AnimatedText from "./AnimatedText";

export default function Hero() {
  return (
    <section className="w-full md:h-[calc(100vh-100px)] my-30 md:my-0 max-h-screen flex gap-15 justify-center items-center">
      <motion.div
        initial="hidden"
        animate="show"
        variants={{
          hidden: { width: 0, height: 0, opacity: 0, rotate: -45 },
          show: {
            width: "auto",
            height: "auto",
            opacity: 1,
            rotate: 0,
            transition: {
              width: { duration: 1, ease: "easeOut" }, // first width
              rotate: { duration: 1, ease: "easeOut" }, // rotate with width
              opacity: { duration: 1, ease: "easeOut" }, // fade in with width
              height: { delay: 1, duration: 1, ease: "easeOut" }, // height after width
            },
          },
        }}
        className="relative w-fit text-center border-t-2 border-b-2 border-gray2 h-fit overflow-clip"
      >
        <h1 className="text-extra-larg uppercase whitespace-nowrap pt-5 lg:pt-0">
          <AnimatedText text="Zainab Azeem" />
        </h1>

        <p className="text-larg text-gray2 pb-0 lg:pb-10 pb-5">
          <AnimatedText text="frontend developer" />
        </p>
      </motion.div>
    </section>
  );
}

