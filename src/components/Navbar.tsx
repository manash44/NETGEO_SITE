"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { cn } from "@/lib/utils";

const navItems = ["HOME", "EXPLORE", "NEWS", "MAGAZINE", "MAPS", "TRAVEL", "SHOP"];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  return (
    <motion.header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 transition-all duration-500",
        isScrolled ? "bg-black/80 backdrop-blur-md py-4" : "bg-transparent"
      )}
    >
      <div className="flex items-center space-x-4">
        {/* Yellow Square Logo */}
        <div className="w-8 h-10 border-4 border-[#ffcc00] shrink-0" />
        <div className="flex flex-col text-white font-bold leading-none tracking-widest text-sm">
          <span>NATIONAL</span>
          <span>GEOGRAPHIC</span>
        </div>
      </div>

      <nav className="hidden md:flex items-center space-x-8 text-sm font-semibold tracking-widest text-white">
        {navItems.map((item) => (
          <Link key={item} href={`#${item.toLowerCase()}`} className="relative group overflow-hidden">
            <span className="relative z-10 group-hover:text-[#ffcc00] transition-colors duration-300">
              {item}
            </span>
            <span className="absolute left-0 bottom-0 w-full h-[2px] bg-[#ffcc00] transform -translate-x-[105%] group-hover:translate-x-0 transition-transform duration-300 ease-out" />
          </Link>
        ))}
      </nav>
    </motion.header>
  );
}
