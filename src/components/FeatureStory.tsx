"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { StoryContent } from "@/types";

interface FeatureStoryProps {
  content: StoryContent;
}

export default function FeatureStory({ content }: FeatureStoryProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const frameY = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const cardY = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section ref={containerRef} className="relative w-full py-32 bg-[#e5e7eb] overflow-hidden flex items-center justify-center">
      {/* Yellow Frame Background */}
      <motion.div 
        style={{ y: frameY }}
        className="absolute w-[80%] md:w-[50%] h-[120%] border-[20px] border-[#ffcc00] left-[10%] top-0 z-0"
      />

      <div className="relative z-10 container mx-auto px-4 flex flex-col md:flex-row items-center justify-center">
        
        {/* Large Wildlife Image */}
        <div className="relative w-full md:w-2/3 h-[60vh] md:h-[80vh] group overflow-hidden">
          <Image
            src="/birds.png"
            alt={content.title}
            fill
            className="object-cover object-center transform transition-transform duration-1000 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, 66vw"
          />
        </div>

        {/* Content Card */}
        <motion.div 
          style={{ y: cardY }}
          className="relative md:-ml-24 mt-[-100px] md:mt-0 w-[90%] md:w-1/3 bg-[#171717] p-8 md:p-12 shadow-2xl z-20 border-t-4 border-[#ffcc00]"
        >
          <div className="flex flex-col h-full justify-center">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-white mb-6 uppercase">
              {content.title}
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed mb-8">
              {content.description}
            </p>
            <button className="group relative px-6 py-3 font-bold tracking-widest text-sm text-white self-start overflow-hidden bg-black/50">
              <span className="relative z-10 transition-colors duration-300 group-hover:text-black">
                {content.buttonText}
              </span>
              <span className="absolute inset-0 bg-[#ffcc00] transform translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            </button>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
