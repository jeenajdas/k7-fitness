"use client";

import { motion, Variants } from "framer-motion";
import {
  Dumbbell,
  Activity,
  Flame,
  Move,
  ArrowRight,
  UserCheck,
} from "lucide-react";

const programs = [
  {
    icon: (
      <Dumbbell
        size={40}
        className="text-primary transition-transform group-hover:scale-110"
      />
    ),
    title: "Weight Training",
    description:
      "Build muscle mass and strength with our comprehensive free weights and modern machines.",
    href: "#",
  },
  {
    icon: (
      <Activity
        size={40}
        className="text-primary transition-transform group-hover:scale-110"
      />
    ),
    title: "Cardio",
    description:
      "Improve stamina and heart health with treadmills, ellipticals, and high-intensity sessions.",
    href: "#",
  },
  {
    icon: (
      <Flame
        size={40}
        className="text-primary transition-transform group-hover:scale-110"
      />
    ),
    title: "HIIT",
    description:
      "High-Intensity Interval Training to burn maximum calories in minimum time.",
    href: "#",
  },
  {
    icon: (
      <Move
        size={40}
        className="text-primary transition-transform group-hover:scale-110"
      />
    ),
    title: "Yoga",
    description:
      "Enhance flexibility, core strength, and mental clarity in our dedicated zen studio.",
    href: "#",
  },
  {
    icon: (
      <Activity
        size={40}
        className="text-primary transition-transform group-hover:scale-110"
      />
    ),
    title: "Zumba",
    description:
      "Dance your way to fitness with energetic music and fun choreographed moves.",
    href: "#",
  },
  {
    icon: (
      <UserCheck
        size={40}
        className="text-primary transition-transform group-hover:scale-110"
      />
    ),
    title: "Personal Training",
    description:
      "Get 1-on-1 personalized attention, exact diet plans, and guaranteed results.",
    href: "#",
  },
];

export function Programs() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="programs" className="py-24 bg-background relative z-10">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-bold tracking-widest uppercase mb-4 text-sm"
          >
            Our Training Programs
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-heading uppercase text-white mb-6"
          >
            Find What Moves You
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-muted text-lg"
          >
            Whether you&apos;re a beginner or a seasoned athlete, we have the
            right program to help you crush your fitness goals.
          </motion.p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {programs.map((program, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="group bg-surface-light border border-white/5 p-8 rounded-sm hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(255,61,0,0.15)] hover:border-primary/50 transition-all duration-300 flex flex-col h-full"
            >
              <div className="mb-6 bg-background inline-flex p-4 rounded-full border border-white/5 group-hover:border-primary/30 transition-colors">
                {program.icon}
              </div>
              <h4 className="text-2xl font-bold text-white mb-4 uppercase">
                {program.title}
              </h4>
              <p className="text-muted flex-grow mb-8">{program.description}</p>
              <a
                href={program.href}
                className="text-primary font-bold uppercase tracking-wider text-sm flex items-center gap-2 group/link mt-auto"
              >
                Learn More{" "}
                <ArrowRight
                  size={16}
                  className="group-hover/link:translate-x-1 transition-transform"
                />
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
