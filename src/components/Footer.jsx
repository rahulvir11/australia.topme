// components/Footer.jsx
"use client";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-[rgba(46,204,113,0.3)] py-5 flex flex-col md:flex-row justify-between items-center gap-3 text-sm mt-8">
      <div className="text-[#d0e0d4] text-xs md:text-sm text-center md:text-left">
        © 2026 TOPME Solar SA – Lead Generation & Website Development for Solar & Battery
      </div>
      <div className="flex gap-2 flex-wrap justify-center">
        <span className="text-yellow-400">|</span>
        <Link href="#" className="text-yellow-400 hover:text-yellow-300 hover:underline transition-colors">
          Adelaide
        </Link>
        <span className="text-yellow-400">|</span>
        <Link href="#" className="text-yellow-400 hover:text-yellow-300 hover:underline transition-colors">
          Mount Gambier
        </Link>
        <span className="text-yellow-400">|</span>
        <Link href="#" className="text-yellow-400 hover:text-yellow-300 hover:underline transition-colors">
          Whyalla
        </Link>
        <span className="text-yellow-400">|</span>
        <Link href="#" className="text-yellow-400 hover:text-yellow-300 hover:underline transition-colors">
          Privacy
        </Link>
      </div>
    </footer>
  );
}