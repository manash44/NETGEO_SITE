"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { StoryContent } from "@/types";
import { Menu, Share2, Play, ImageIcon } from "lucide-react";

interface SplitFeatureProps {
  content: StoryContent;
}

const tabs = [
  { id: "details", label: "Details", icon: Menu },
  { id: "social", label: "Social", icon: Share2 },
  { id: "video", label: "Video", icon: Play },
  { id: "images", label: "Images", icon: ImageIcon },
];

export default function SplitFeature({ content }: SplitFeatureProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState("details");
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);

  return (
    <section ref={containerRef} className="relative w-full min-h-screen bg-white flex flex-col md:flex-row overflow-hidden">
      {/* Left side: Image */}
      <div className="w-full md:w-1/2 h-[50vh] md:h-screen relative overflow-hidden">
        <motion.div style={{ y: imageY }} className="absolute inset-0 h-[115%]">
          <Image
            src="/elk.png"
            alt={content.title}
            fill
            className="object-cover object-center"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </motion.div>
        
        {/* Overlay Text */}
        <div className="absolute bottom-8 left-8 right-8 bg-[#171717]/90 backdrop-blur p-8 border-l-4 border-[#ffcc00]">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-white mb-4 uppercase">
            {content.title}
          </h2>
          <p className="text-gray-400 text-sm leading-relaxed mb-6 line-clamp-3 md:line-clamp-none">
            {content.description}
          </p>
          <button className="text-xs tracking-widest text-[#ffcc00] font-bold uppercase hover:text-white transition-colors">
            {content.buttonText}
          </button>
        </div>
      </div>

      {/* Right side: Information */}
      <div className="w-full md:w-1/2 flex flex-col bg-[#f3f4f6]">
        {/* Header */}
        <div className="p-8 md:p-12 pb-4">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-[#171717] mb-2 uppercase">
            {content.category}
          </h2>
          {content.country && (
            <span className="inline-block bg-black text-[#ffcc00] font-bold px-4 py-1 tracking-widest text-sm mb-8">
              {content.country}
            </span>
          )}
        </div>

        {/* Tabs Interface */}
        <div className="flex border-y border-gray-300">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 py-4 flex flex-col items-center justify-center transition-colors ${
                  isActive ? "bg-white text-black" : "text-gray-400 hover:bg-gray-200"
                }`}
              >
                <Icon size={20} className="mb-2" />
                <span className="text-[10px] uppercase tracking-widest font-bold">{tab.label}</span>
                {isActive && (
                  <motion.div layoutId="activeTab" className="absolute bottom-0 w-full h-1 bg-[#ffcc00]" />
                )}
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <div className="flex-1 bg-white p-8 md:p-12 relative min-h-[300px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="text-sm text-gray-600 leading-relaxed"
            >
              {activeTab === "details" && (
                <div className="space-y-4">
                  <p className="font-bold text-black uppercase tracking-wider">
                    {content.details?.split('-')[0]}
                  </p>
                  <p>{content.details?.split('-')[1] || content.description}</p>
                </div>
              )}
              {activeTab === "social" && <p>Share this stunning location with friends and fellow explorers.</p>}
              {activeTab === "video" && <p>Watch exclusive behind-the-scenes documentary footage.</p>}
              {activeTab === "images" && <p>View full gallery of the British Columbia wilderness.</p>}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Map Section */}
        <div className="h-48 md:h-64 relative border-t border-gray-200 overflow-hidden">
          <Image
            src="/map.png"
            alt="Map of British Columbia"
            fill
            className="object-cover object-center opacity-80 mix-blend-multiply"
          />
          {/* Subtle Map Marker */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
          >
            <div className="w-4 h-4 bg-[#ffcc00] rounded-full border-2 border-black shadow-lg" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
