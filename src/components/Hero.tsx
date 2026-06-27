"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

interface HeroProps {
  content: {
    title: string;
    description: string;
    buttonText: string;
  };
}

export default function Hero({ content }: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden bg-black">
      {/* Background Parallax Image */}
      <motion.div style={{ y, scale }} className="absolute inset-0 w-full h-full">
        <Image
          src="/hero.png"
          alt="Mountain landscape"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/30" /> {/* Dark overlay for contrast */}
      </motion.div>

      {/* Yellow Geometric Frame */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
        className="absolute top-1/4 right-[10%] w-[40%] h-[70%] border-[20px] border-[#ffcc00] hidden md:block mix-blend-overlay opacity-80"
      />

      {/* Content Container */}
      <motion.div 
        style={{ opacity }}
        className="relative z-10 h-full flex items-center px-8 md:px-24"
      >
        <div className="max-w-xl bg-black/60 backdrop-blur-sm p-8 md:p-12 border-l-4 border-[#ffcc00] mt-32">
          <motion.h1 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-5xl md:text-7xl font-bold tracking-tighter text-white mb-6 uppercase"
          >
            {content.title}
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="text-gray-300 text-sm md:text-base leading-relaxed mb-8"
          >
            {content.description}
          </motion.p>
          
          <motion.button 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="group relative px-6 py-3 font-bold tracking-widest text-sm text-white overflow-hidden"
          >
            <span className="relative z-10 transition-colors duration-300 group-hover:text-black">
              {content.buttonText}
            </span>
            <span className="absolute inset-0 bg-[#ffcc00] transform translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#ffcc00]" />
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
}
