import { Linkedin, Mail } from "lucide-react";
import Link from "next/link";
import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray2 text-white px-6 md:px-28 py-10">
      <p className="uppercase">Zainab Azeem</p>
      <div className="flex items-center justify-between w-fit gap-2">
        <Link href={""}>
          <Mail width={18} />
        </Link>
        <Link href={""}>
          <Linkedin />
        </Link>
      </div>
    </footer>
  );
}
