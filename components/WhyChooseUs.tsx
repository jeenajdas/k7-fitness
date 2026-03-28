"use client";

import { motion, Variants } from "framer-motion";
import { BadgeCheck, Clock, Apple, DollarSign } from "lucide-react";

const features = [
  {
    icon: <BadgeCheck size={32} className="text-secondary" />,
    title: "Certified Trainers",
    desc: "Our trainers are certified professionals who design scientifically backed workouts for your body type.",
  },
  {
    icon: <Clock size={32} className="text-secondary" />,
    title: "Flexible Timings",
    desc: "Open from early morning to late 10:30 PM. We fit into your schedule, whenever you want to train.",
  },
  {
    icon: <Apple size={32} className="text-secondary" />,
    title: "Diet Guidance",
    desc: "Free nutrition advice and tailored diet plans included in your membership to maximize results.",
  },
  {
    icon: <DollarSign size={32} className="text-secondary" />,
    title: "Budget-Friendly",
    desc: "Premium experience and unisex gym facilities that won't break your bank. Great value for money.",
  },
];

export function WhyChooseUs() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section className="py-24 bg-surface-light relative z-10 border-t border-white/5 border-b">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row gap-12 lg:items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="lg:w-1/3"
          >
            <h2 className="text-primary font-bold tracking-widest uppercase mb-4 text-sm">
              Why Choose K7
            </h2>
            <h3 className="text-4xl md:text-5xl font-heading uppercase text-white mb-6">
              More Than Just A Gym
            </h3>
            <p className="text-muted text-lg">
              We provide everything you need to succeed. Our members achieve a
              100% success rate when following our professional guidance.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-8"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={cardVariants}
                className="flex gap-6 group p-6 rounded-sm bg-surface border border-transparent hover:border-white/10 transition-colors"
              >
                <div className="bg-white/5 p-4 rounded-full h-fit group-hover:bg-primary/20 transition-colors">
                  {feature.icon}
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white mb-2">
                    {feature.title}
                  </h4>
                  <p className="text-muted leading-relaxed">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
