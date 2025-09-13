"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import React from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const navEl = ["about", "skills", "projects"];

  return (
    <header className="py-4 sm:py-6 px-6 md:px-28 relative text-gray2 text-sm sm:text-lg backdrop-blur-md bg-white/40">
      <nav className="flex items-center justify-between">
        {/* Brand */}
        <div className="w-fit group flex flex-col items-center overflow-hidden hover:rotate-3 transition-all duration-300">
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
        <div className="hidden sm:inline-flex group relative rounded-2xl py-1 px-6 border-2 border-black overflow-hidden">
          <Link
            href="#contact"
            className="transition-all duration-500 group-hover:text-white font-medium"
          >
            Contact
          </Link>
          <div className="w-[100%] h-[300%] rotate-45 -top-10 -left-1 -z-[5] group-hover:translate-y-0 -translate-y-1/2 translate-x-4/5 group-hover:translate-x-0 absolute bg-black transition-all duration-500" />
        </div>
      </nav>
    </header>
  );
}
