"use client";

import { motion } from "framer-motion";
import { Camera, MessageCircle, Globe } from "lucide-react";
import Image from "next/image";

const trainers = [
  {
    name: "Manoj Muni",
    role: "Head Coach",
    image: "/trainer1.png",
    bio: "Friendly and highly experienced. Manoj has transformed 500+ lives.",
  },
  {
    name: "Ankita Kumari",
    role: "Dietitian & Trainer",
    image: "/trainer2.png",
    bio: "Expert in nutrition plans and functional training for maximum fat loss.",
  },
  {
    name: "Rithik Kumar",
    role: "Strength Coach",
    image: "/trainer3.png",
    bio: "Powerlifting specialist who ensures proper form and steady progression.",
  },
];

export function Trainers() {
  return (
    <section
      id="trainers"
      className="py-24 bg-background relative z-10 border-b border-white/5"
    >
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-bold tracking-widest uppercase mb-4 text-sm"
          >
            Meet The Experts
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-heading uppercase text-white mb-6"
          >
            Your Coaches
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-muted text-lg"
          >
            Train with the best. Our friendly and dedicated professionals are
            here to guide you every step of the way.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-4 md:px-0">
          {trainers.map((trainer, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group relative rounded-sm overflow-hidden bg-surface-light hover:shadow-[0_0_25px_rgba(255,61,0,0.2)] transition-shadow h-[450px]"
            >
              <div className="absolute inset-0 top-0 h-[350px] overflow-hidden">
                <Image
                  src={trainer.image}
                  alt={trainer.name}
                  fill
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-light via-surface-light/50 to-transparent translate-y-20" />
              </div>
              <div className="absolute inset-0 bg-primary/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center p-8 text-center z-20 translate-y-4 group-hover:translate-y-0">
                <p className="text-white text-lg font-medium mb-6 italic">
                  &quot;{trainer.bio}&quot;
                </p>
                <div className="flex gap-4">
                  <a
                    href="#"
                    className="bg-white/20 p-3 rounded-full hover:bg-white transition-colors hover:text-primary text-white"
                  >
                    <Camera size={24} />
                  </a>
                  <a
                    href="#"
                    className="bg-white/20 p-3 rounded-full hover:bg-white transition-colors hover:text-primary text-white"
                  >
                    <MessageCircle size={24} />
                  </a>
                  <a
                    href="#"
                    className="bg-white/20 p-3 rounded-full hover:bg-white transition-colors hover:text-primary text-white"
                  >
                    <Globe size={24} />
                  </a>
                </div>
              </div>
              <div className="absolute bottom-0 w-full p-6 bg-surface-light z-10 border-t border-primary/20">
                <h4 className="text-2xl font-bold text-white uppercase">
                  {trainer.name}
                </h4>
                <p className="text-primary font-medium tracking-wide">
                  {trainer.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
