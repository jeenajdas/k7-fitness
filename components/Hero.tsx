"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import Image from "next/image";

const Counter = ({ from, to, duration, label, suffix = "" }: any) => {
  const [count, setCount] = useState(from);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      let startTime: number;
      const step = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min(
          (timestamp - startTime) / (duration * 1000),
          1,
        );
        setCount(Math.floor(progress * (to - from) + from));
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [isInView, from, to, duration]);

  return (
    <div ref={ref} className="text-center group flex-1 min-w-[120px]">
      <div className="text-4xl md:text-5xl lg:text-6xl font-heading text-white group-hover:text-primary transition-colors drop-shadow-md">
        {count}
        {suffix}
      </div>
      <div className="text-xs md:text-sm text-muted uppercase tracking-widest mt-2">
        {label}
      </div>
    </div>
  );
};

export function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section className="relative h-screen min-h-[800px] flex items-center justify-center overflow-hidden">
      <motion.div
        style={{ y: y1 }}
        className="absolute inset-0 z-0 scale-110 origin-top"
      >
        <Image
          src="/hero.png"
          alt="Dark gym interior"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-black/50 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-black/40 to-black/80 z-10" />
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="container mx-auto px-4 md:px-8 relative z-20 pt-20 flex flex-col h-full justify-center"
      >
        <div className="max-w-5xl mx-auto text-center mt-[-10vh]">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <h1 className="text-5xl md:text-8xl lg:text-[7rem] font-heading leading-[0.9] uppercase text-white tracking-wide">
              LEARN. MOTIVATE. <br className="hidden md:block" />
              <span className="text-primary">TRANSFORM.</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="text-lg md:text-xl text-gray-300 mt-8 max-w-3xl mx-auto leading-relaxed font-light"
          >
            We bring out the place where you can learn, get motivated, transform
            & explore opportunities. Join the supportive, welcoming{" "}
            <span className="text-white font-bold tracking-widest">
              #GYMCOMMUNITY
            </span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-6 mt-12 justify-center"
          >
            <a
              href="#join"
              className="group relative inline-flex items-center justify-center px-10 py-4 font-bold text-white uppercase tracking-widest bg-primary overflow-hidden rounded-sm hover:-translate-y-1 hover:shadow-[0_10px_40px_rgba(255,61,0,0.4)] transition-all"
            >
              <span className="relative z-10 flex items-center gap-2">
                Join K7 Fitness{" "}
                <ArrowRight
                  size={20}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </span>
              <div className="absolute inset-0 h-full w-full bg-white/20 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
            </a>
            <a
              href="#programs"
              className="group inline-flex items-center justify-center px-10 py-4 font-bold text-white uppercase tracking-widest border border-white/20 hover:border-white hover:bg-white/5 rounded-sm hover:-translate-y-1 transition-all backdrop-blur-sm"
            >
              <Play
                size={20}
                className="mr-3 group-hover:text-primary transition-colors text-white"
              />{" "}
              Explore Programs
            </a>
          </motion.div>
        </div>
      </motion.div>
      <div className="absolute bottom-0 left-0 w-full z-30 translate-y-1/2 px-4 md:px-8">
        <div className="container mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
            className="backdrop-blur-xl bg-surface/80 border border-white/10 p-8 md:p-12 rounded-sm shadow-2xl flex flex-wrap gap-8 md:gap-4 justify-between items-center relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
            <Counter
              from={0}
              to={5}
              duration={2}
              label="Star Rating"
              suffix=".0"
            />
            <div className="hidden md:block w-px h-16 bg-white/10" />
            <Counter
              from={0}
              to={200}
              duration={2.5}
              label="Active Members"
              suffix="+"
            />
            <div className="hidden md:block w-px h-16 bg-white/10" />
            <Counter
              from={0}
              to={10}
              duration={2}
              label="Expert Trainers"
              suffix="+"
            />
            <div className="hidden md:block w-px h-16 bg-white/10" />
            <Counter
              from={0}
              to={26}
              duration={2}
              label="Google Reviews"
              suffix="+"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
