"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";
import { ZoomIn } from "lucide-react";

const images = [
  "/hero.png",
  "/about.png",
  "/trainer1.png",
  "/trainer2.png",
  "/transformation.png",
  "/trainer3.png",
];

export function Gallery() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
  };

  return (
    <section id="gallery" className="py-24 bg-background relative z-10">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-bold tracking-widest uppercase mb-4 text-sm"
          >
            The Atmosphere
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-heading uppercase text-white mb-6"
          >
            Inside K7 Fitness
          </motion.h3>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4"
        >
          {images.map((img, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="relative rounded-sm overflow-hidden group cursor-pointer break-inside-avoid shadow-lg"
            >
              <Image
                src={img}
                alt={`Gallery image ${index + 1}`}
                width={600}
                height={index % 2 === 0 ? 400 : 600}
                className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/80 transition-colors duration-300 z-10 flex items-center justify-center">
                <ZoomIn
                  size={48}
                  className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 scale-50 group-hover:scale-100 transform"
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
