"use client";

import { motion } from "motion/react";
import AnimatedText from "./AnimatedText";
import AnimatedButton from "./AnimatedButton";

export default function Hero() {
  return (
    <section className="w-full md:h-[calc(100vh-88px)] my-30 md:my-0 max-h-screen flex gap-15 flex-col justify-center items-center">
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
        <div className="py-5 lg:py-10">
          <h1 className="text-extra-larg uppercase whitespace-nowrap">
            <AnimatedText text="Zainab Azeem" />
          </h1>

          <p className="text-larg text-gray2 pt-2">
            <AnimatedText text="frontend developer" />
          </p>
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 2.2 }}
      >
        <AnimatedButton text="view my projects" />
      </motion.div>
    </section>
  );
}
