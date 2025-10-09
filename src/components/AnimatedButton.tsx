import Link from "next/link";
import React from "react";

export default function AnimatedButton({text}:{text:string}) {
  return (
    <div className="hidden sm:inline-flex group relative rounded-2xl py-1 px-6 border-2 border-black overflow-hidden">
      <Link
        href={`#${text}`}
        className="transition-all duration-500 group-hover:text-white font-medium"
      >
        {text}
      </Link>
      <div className="w-[100%] h-[300%] rotate-45 -top-10 -left-1 -z-[5] group-hover:translate-y-0 -translate-y-1/2 translate-x-4/5 group-hover:translate-x-0 absolute bg-black transition-all duration-500" />
    </div>
  );
}
