"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function Results() {
  return (
    <section className="py-24 bg-surface relative z-10 border-t border-b border-white/5 overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2"
          >
            <h2 className="text-primary font-bold tracking-widest uppercase mb-4 text-sm">
              Real Results
            </h2>
            <h3 className="text-4xl md:text-6xl font-heading uppercase text-white mb-6 leading-tight">
              Transform Your <br /> Body Today
            </h3>
            <p className="text-muted text-lg leading-relaxed mb-8">
              We track your progress every step of the way. From your first
              workout to your ultimate goal, witness the dramatic changes that
              only a dedicated plan and expert coaching can provide.
            </p>
            <div className="flex gap-4">
              <div className="bg-surface-light border border-white/10 p-6 rounded-sm w-1/2 group hover:border-primary/50 transition-colors">
                <div className="text-4xl font-heading text-white group-hover:text-primary transition-colors">
                  100%
                </div>
                <div className="text-muted text-sm uppercase tracking-wider">
                  Success Rate*
                </div>
              </div>
              <div className="bg-surface-light border border-white/10 p-6 rounded-sm w-1/2 group hover:border-primary/50 transition-colors">
                <div className="text-4xl font-heading text-white group-hover:text-primary transition-colors">
                  90+
                </div>
                <div className="text-muted text-sm uppercase tracking-wider">
                  Day Challenge
                </div>
              </div>
            </div>
            <p className="text-xs text-muted/50 mt-4">
              *For members following diet and exercise strictly.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:w-1/2 relative min-h-[500px] w-full"
          >
            <div className="absolute inset-0 rounded-sm overflow-hidden border-2 border-primary/20 shadow-[0_0_40px_rgba(255,61,0,0.15)] group">
              <Image
                src="/transformation.png"
                alt="Member Before and After"
                fill
                className="object-cover object-center transition-transform duration-1000 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent z-10" />
              <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-4 py-1 border border-white/20 text-white font-bold tracking-widest text-xs uppercase z-20">
                Before
              </div>
              <div className="absolute top-4 right-4 bg-primary px-4 py-1 text-white font-bold tracking-widest text-xs uppercase z-20 shadow-[0_0_15px_rgba(255,61,0,0.5)]">
                After 12 Weeks
              </div>

              <div className="absolute bottom-6 left-6 z-20">
                <h4 className="text-white font-heading text-3xl tracking-wider mb-1">
                  Manoj Muni
                </h4>
                <p className="text-primary tracking-widest uppercase text-sm font-bold">
                  - 3kg In Month One
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
