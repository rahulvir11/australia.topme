// components/Navbar.jsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar({ onConnectClick }) {
  const pathname = usePathname();

  const isHome = pathname === "/";

  return (
    <nav className="flex flex-wrap justify-between items-center py-3 bg-[rgba(2,10,6,0.85)] backdrop-blur-xl border-b border-[rgba(46,204,113,0.3)] rounded-b-3xl gap-3 ">
      <Link href="/" className="flex items-center gap-1.5">
        <div className="logo flex items-center gap-1 px-5">
          <i className="fas fa-bolt text-2xl text-[#F5B041]"></i>
          <span className="text-2xl font-extrabold bg-gradient-to-r from-white via-[#F5B041] to-[#2ecc71] bg-clip-text text-transparent">
            TOPME Solar SA
            <span className="text-[#F5B041]">.</span>
          </span>
        </div>
      </Link>
      <div className="flex gap-2 items-center flex-wrap justify-center ">
          <button
          onClick={() =>
            document
              .getElementById("pricing")
              ?.scrollIntoView({ behavior: "smooth" })
          }
          className="text-white font-extrabold py-2  rounded-full text-sm shadow-lg transition-all duration-300 inline-flex items-center gap-1.5 cursor-pointer border-none"
        >
          Pricing
        </button>
        <button
          onClick={onConnectClick}
          className="btn-primary mx-3 hidden sm:inline"
        >
          <i className="fas fa-users" />
          <span className="ml-1"> Get Leads</span>
        </button>
      </div>
    </nav>
  );
}