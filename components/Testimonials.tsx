"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "Manoj Muni",
    text: "Get best trainers here. Trainers are very friendly. Recently I have joined here and within one month i have reduced 3kg weight. So come to this gym for best result.",
    stars: 5,
  },
  {
    name: "Ankita Kumari",
    text: "The best unisex gym also with best trainer as well as budget friendly. Must join because you get 100% results. They provide training and diet both.",
    stars: 5,
  },
  {
    name: "Rithik Kumar",
    text: "Gym is hygienic good trainer good guidance good place enjoys the workout.",
    stars: 5,
  },
  {
    name: "Rahul S.",
    text: "Best gym in Hosapalaya. Flexible timing makes it easy to attend after work. Highly recommend the weight training sessions.",
    stars: 5,
  },
  {
    name: "Priya T.",
    text: "Amazing atmosphere and very supportive staff. The equipment is modern and always available without long wait times.",
    stars: 4,
  },
];
const infiniteReviews = [...reviews, ...reviews, ...reviews];

export function Testimonials() {
  return (
    <section
      id="reviews"
      className="py-24 bg-surface-light relative z-10 overflow-hidden"
    >
      <div className="container mx-auto px-4 md:px-8 mb-16 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-primary font-bold tracking-widest uppercase mb-4 text-sm"
        >
          Real Results
        </motion.h2>
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-6xl font-heading uppercase text-white mb-6"
        >
          What Our Members Say
        </motion.h3>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex items-center justify-center gap-2 mb-4"
        >
          <span className="text-4xl font-heading text-white bg-white/5 px-4 py-2 rounded-sm border border-white/10">
            5.0
          </span>
          <div className="flex flex-col items-start ml-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={20}
                  className="text-secondary fill-secondary"
                />
              ))}
            </div>
            <span className="text-sm text-muted">26+ Google Reviews</span>
          </div>
        </motion.div>
      </div>

      <div className="w-full relative flex whitespace-nowrap overflow-hidden py-10">
        <div className="absolute left-0 top-0 w-32 md:w-64 h-full bg-gradient-to-r from-surface-light to-transparent z-20 pointer-events-none" />
        <div className="absolute right-0 top-0 w-32 md:w-64 h-full bg-gradient-to-l from-surface-light to-transparent z-20 pointer-events-none" />

        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 35,
          }}
          className="flex gap-6 px-4"
        >
          {infiniteReviews.map((review, idx) => (
            <div
              key={idx}
              className="w-[350px] md:w-[450px] bg-background border border-white/10 p-8 rounded-sm shrink-0 whitespace-normal hover:border-primary/50 transition-colors"
            >
              <div className="flex text-secondary mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className={
                      i < review.stars
                        ? "fill-secondary text-secondary"
                        : "text-muted"
                    }
                  />
                ))}
              </div>
              <p className="text-white text-lg italic tracking-wide mb-6 leading-relaxed">
                &quot;{review.text}&quot;
              </p>
              <p className="text-primary font-bold uppercase tracking-widest">
                — {review.name}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
