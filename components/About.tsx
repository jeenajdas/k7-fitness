"use client";

import { motion, Variants } from "framer-motion";
import { Dumbbell, ShieldCheck, HeartPulse } from "lucide-react";
import Image from "next/image";

export function About() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const childVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section id="about" className="py-24 bg-surface relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative h-[600px] w-full rounded-sm overflow-hidden group"
          >
            <Image
              src="/about.png"
              alt="Person working out at K7 Fitness"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-transparent to-transparent z-10" />
            <div className="absolute bottom-8 left-8 z-20">
              <div className="bg-primary px-4 py-2 text-white font-bold tracking-widest uppercase text-sm inline-block mb-2">
                Est. 2018
              </div>
              <p className="text-white text-3xl font-heading uppercase">
                Bengaluru&apos;s Finest
              </p>
            </div>
          </motion.div>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.h2
              variants={childVariants}
              className="text-primary font-bold tracking-widest uppercase mb-4 text-sm bg-primary/10 inline-block px-4 py-1 rounded-sm"
            >
              About K7 Fitness
            </motion.h2>
            <motion.h3
              variants={childVariants}
              className="text-5xl md:text-7xl font-heading uppercase text-white mb-6 leading-tight"
            >
              Building Champions <br /> Not Just Bodies
            </motion.h3>
            <motion.p
              variants={childVariants}
              className="text-muted text-lg leading-relaxed mb-10"
            >
              At K7 FITNESS, we bring out the place where you can learn, get
              motivated, transform & explore opportunities. Join our supportive,
              welcoming gym community in the heart of Bengaluru. We provide
              top-notch training and diet plans without any extra cost.
            </motion.p>

            <div className="space-y-6">
              {[
                {
                  icon: <Dumbbell className="text-primary" size={32} />,
                  title: "Premium Equipment",
                  desc: "State-of-the-art machines and free weights.",
                },
                {
                  icon: <ShieldCheck className="text-secondary" size={32} />,
                  title: "Certified Trainers",
                  desc: "Friendly experts guiding your every step.",
                },
                {
                  icon: <HeartPulse className="text-primary" size={32} />,
                  title: "100% Guaranteed Results",
                  desc: "Follow our process and transform your life.",
                },
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  variants={childVariants}
                  className="flex gap-6 items-start"
                >
                  <div className="bg-white/5 p-4 rounded-sm border border-white/10 group-hover:border-primary/50 transition-colors">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2">
                      {feature.title}
                    </h4>
                    <p className="text-muted">{feature.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
