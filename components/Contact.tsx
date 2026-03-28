"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";

export function Contact() {
  return (
    <section
      id="join"
      className="py-24 bg-surface-light relative z-10 border-b border-white/5"
    >
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-bold tracking-widest uppercase mb-4 text-sm"
          >
            Start Your Journey
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-heading uppercase text-white mb-6"
          >
            Ready To Commit?
          </motion.h3>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 bg-background border border-white/5 rounded-sm p-4 md:p-12 shadow-2xl">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2 flex flex-col justify-center"
          >
            <h4 className="text-2xl font-bold uppercase text-white mb-8">
              Send an Inquiry
            </h4>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-muted uppercase tracking-wider mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    className="w-full bg-surface border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors focus:ring-1 focus:ring-primary"
                    placeholder="John Doe"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-muted uppercase tracking-wider mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    className="w-full bg-surface border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors focus:ring-1 focus:ring-primary"
                    placeholder="98765 43210"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-muted uppercase tracking-wider mb-2">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full bg-surface border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors focus:ring-1 focus:ring-primary"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-muted uppercase tracking-wider mb-2">
                  Program Selection
                </label>
                <select className="w-full bg-surface border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors appearance-none focus:ring-1 focus:ring-primary">
                  <option value="general">General Membership</option>
                  <option value="pt">Personal Training</option>
                  <option value="weightFlow">Weight Training</option>
                  <option value="cardio">Cardio / HIIT</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-muted uppercase tracking-wider mb-2">
                  Message
                </label>
                <textarea
                  rows={4}
                  className="w-full bg-surface border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors focus:ring-1 focus:ring-primary resize-none"
                  placeholder="I'd like to join from next week..."
                />
              </div>

              <button
                type="submit"
                className="w-full group bg-primary text-white font-bold uppercase tracking-widest py-4 rounded-sm flex items-center justify-center gap-3 hover:bg-primary/90 transition-all hover:scale-[1.02] active:scale-95"
              >
                <span>Submit Inquiry</span>
                <Send
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </button>
            </form>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:w-1/2 flex flex-col space-y-8"
          >
            <div className="bg-surface p-8 border border-white/10 rounded-sm flex-grow">
              <h4 className="text-2xl font-bold uppercase text-white mb-8 border-b border-primary/20 pb-4 inline-block">
                Contact Info
              </h4>

              <ul className="space-y-6">
                <li className="flex items-start">
                  <div className="bg-primary/10 p-3 rounded-full mr-4 text-primary shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h5 className="text-white font-bold mb-1 uppercase tracking-wider text-sm">
                      Location
                    </h5>
                    <p className="text-muted leading-relaxed">
                      6 2nd floor, 4&amp;5, 2nd Cross Rd, near Sri Raghavendra
                      swamy temple, Kudlu Gate, Krishna Reddy Industrial Area,
                      Hosapalaya, Muneshwara Nagar, Bengaluru, Karnataka 560068
                    </p>
                  </div>
                </li>

                <li className="flex items-start">
                  <div className="bg-primary/10 p-3 rounded-full mr-4 text-primary shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h5 className="text-white font-bold mb-1 uppercase tracking-wider text-sm">
                      Phone
                    </h5>
                    <p className="text-muted leading-relaxed hover:text-white transition-colors">
                      <a href="tel:07892934661">078929 34661</a>
                    </p>
                  </div>
                </li>

                <li className="flex items-start">
                  <div className="bg-primary/10 p-3 rounded-full mr-4 text-primary shrink-0">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h5 className="text-white font-bold mb-1 uppercase tracking-wider text-sm">
                      Hours
                    </h5>
                    <p className="text-muted leading-relaxed">
                      Mon - Sun: Early Morning - 10:30 PM
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
