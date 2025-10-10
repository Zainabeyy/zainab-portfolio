"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import React from "react";
import AnimatedButton from "./AnimatedButton";

export default function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const navEl = ["about", "skills", "projects"];

  return (
    <header className="py-4 sm:py-6 px-6 md:px-28 w-screen text-gray2 text-sm sm:text-lg backdrop-blur-md bg-white/30 fixed top-0 left-0 z-[999]">
      <nav className="flex items-center justify-between">
        {/* Brand */}
        <div className="w-fit group flex flex-col items-center overflow-hidden">
          <h1 className="uppercase font-extrabold text-accent group-hover:text-[19px] transition-all duration-300 ease-in">
            Zainab_eyy
          </h1>
          <div className="w-full h-0.5 rounded-full bg-accent" />
        </div>

        {/* Mobile toggle */}
        <button
          className="sm:hidden"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls="mobile-nav"
        >
          <Menu />
        </button>

        {/* MOBILE MENU (animated) */}

        <ul
          id="mobile-nav"
          className={`sm:hidden absolute left-0 top-14 z-50 w-full pb-5 flex flex-col items-center justify-evenly gap-4 capitalize bg-white/30 backdrop-blur-md transition-all duration-300
          ${
            isOpen
              ? "opacity-100 translate-x-0 delay-0 pointer-events-auto"
              : "opacity-0 translate-x-full delay-200 duration-400 pointer-events-none"
          }`}
        >
          {navEl.map((item, i) => (
            <li
              key={item}
              className={`group transition-all duration-500 transform ${
                isOpen
                  ? "translate-x-0 opacity-100"
                  : "translate-x-full opacity-0"
              }`}
              style={{ transitionDelay: isOpen ? `${i * 120}ms` : "0ms" }}
            >
              <Link href={`#${item}`}>{item}</Link>
              <div className="bg-black group-hover:w-full w-0 h-0.5 transition-all duration-300" />
            </li>
          ))}
        </ul>

        {/* DESKTOP MENU */}

        <ul className="hidden sm:flex items-center gap-8 capitalize">
          {navEl.map((item) => (
            <li key={item} className="group">
              <Link href={`#${item}`}>{item}</Link>
              <div className="bg-black group-hover:w-full w-0 h-0.5 transition-all duration-300" />
            </li>
          ))}
        </ul>

        {/* Contact button */}
        <AnimatedButton text="contact" />
      </nav>
    </header>
  );
}
