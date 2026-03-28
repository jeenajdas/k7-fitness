"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Basic",
    price: "1,499",
    period: "/month",
    features: [
      "Access to gym equipment",
      "General guidance",
      "Locker facilities",
      "Basic diet chart",
    ],
    popular: false,
  },
  {
    name: "Pro",
    price: "2,499",
    period: "/month",
    features: [
      "Everything in Basic",
      "Personalized training program",
      "Customized diet & nutrition",
      "Weekly body composition analysis",
      "Dedicated trainer support",
    ],
    popular: true,
  },
  {
    name: "Elite",
    price: "5,999",
    period: "/3 months",
    features: [
      "Everything in Pro",
      "Save ₹1,500 over 3 months",
      "Free K7 Fitness t-shirt",
      "Priority equipment usage",
      "Free 1-on-1 PT session (monthly)",
    ],
    popular: false,
  },
];

export function Pricing() {
  return (
    <section
      id="pricing"
      className="py-24 bg-background relative z-10 border-b border-t border-white/5"
    >
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-bold tracking-widest uppercase mb-4 text-sm"
          >
            Membership Plans
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-heading uppercase text-white mb-6"
          >
            Invest In Yourself
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-muted text-lg"
          >
            Budget-friendly plans tailored to your fitness journey. No hidden
            fees.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center max-w-6xl mx-auto">
          {plans.map((plan, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className={`relative bg-surface-light border rounded-sm p-8 flex flex-col h-full ${
                plan.popular
                  ? "border-primary shadow-[0_0_30px_rgba(255,61,0,0.2)] md:-translate-y-4 md:scale-105 z-10"
                  : "border-white/10 hover:border-white/30"
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white font-bold px-4 py-1 uppercase tracking-widest text-xs rounded-sm whitespace-nowrap">
                  Most Popular
                </div>
              )}

              <h4 className="text-2xl font-bold uppercase text-white mb-2">
                {plan.name}
              </h4>
              <div className="flex items-end mb-8 border-b border-white/10 pb-8">
                <span className="text-sm font-bold text-muted mb-2 mr-1">
                  ₹
                </span>
                <span className="text-5xl font-heading text-white">
                  {plan.price}
                </span>
                <span className="text-muted ml-2 mb-2">{plan.period}</span>
              </div>

              <ul className="space-y-4 mb-10 flex-grow">
                {plan.features.map((feat, i) => (
                  <li key={i} className="flex items-start text-white/80">
                    <Check
                      size={20}
                      className="text-primary mr-3 shrink-0 mt-0.5"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#join"
                className={`w-full block text-center uppercase tracking-widest font-bold py-4 rounded-sm transition-all focus:outline-none ${
                  plan.popular
                    ? "bg-primary text-white hover:bg-primary/90 hover:scale-105"
                    : "bg-background border border-white/20 text-white hover:bg-white/10"
                }`}
              >
                Choose {plan.name}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
