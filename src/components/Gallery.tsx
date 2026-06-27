"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const galleryImages = [
  { src: "/hero.png", title: "Majestic Peaks", category: "NATURE" },
  { src: "/birds.png", title: "Flight", category: "WILDLIFE" },
  { src: "/elk.png", title: "The Wild", category: "BRITISH COLUMBIA" },
  { src: "/hero.png", title: "Alpine Glow", category: "LANDSCAPE" },
];

export default function Gallery() {
  return (
    <section className="bg-black py-24 px-4 md:px-8">
      <div className="container mx-auto">
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between">
          <div>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-white uppercase mb-4">
              Explore Gallery
            </h2>
            <div className="w-24 h-2 bg-[#ffcc00]" />
          </div>
          <button className="text-gray-400 hover:text-white uppercase tracking-widest text-sm font-bold mt-8 md:mt-0 transition-colors">
            View All +
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`relative group overflow-hidden ${
                i === 0 || i === 3 ? "md:col-span-2 aspect-[16/9]" : "aspect-[4/5]"
              }`}
            >
              <Image
                src={img.src}
                alt={img.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <span className="text-[#ffcc00] font-bold tracking-widest text-xs mb-2">
                  {img.category}
                </span>
                <h3 className="text-white text-2xl font-bold tracking-tight uppercase">
                  {img.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
