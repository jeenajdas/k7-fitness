import { Camera, Globe, Play, MessageCircle } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-background pt-20 pb-10 border-t border-white/10 relative z-20">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-6 inline-block">
              <span className="font-heading text-4xl tracking-wider text-white">
                K7<span className="text-primary">FITNESS</span>
              </span>
            </a>
            <p className="text-muted mb-6 leading-relaxed">
              We bring out the place where you can learn, get motivated,
              transform & explore opportunities. Join the supportive, welcoming
              #gymcommunity.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="bg-surface p-3 rounded-sm border border-white/10 hover:border-primary text-muted hover:text-white transition-all hover:-translate-y-1"
              >
                <Camera size={20} />
              </a>
              <a
                href="#"
                className="bg-surface p-3 rounded-sm border border-white/10 hover:border-primary text-muted hover:text-white transition-all hover:-translate-y-1"
              >
                <Globe size={20} />
              </a>
              <a
                href="#"
                className="bg-surface p-3 rounded-sm border border-white/10 hover:border-primary text-muted hover:text-white transition-all hover:-translate-y-1"
              >
                <Play size={20} />
              </a>
              <a
                href="#"
                className="bg-surface p-3 rounded-sm border border-white/10 hover:border-primary text-muted hover:text-white transition-all hover:-translate-y-1"
              >
                <MessageCircle size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest mb-6 border-b border-primary/30 pb-2 inline-block">
              Quick Links
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="#about"
                  className="text-muted hover:text-primary transition-colors hover:translate-x-1 inline-block"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#programs"
                  className="text-muted hover:text-primary transition-colors hover:translate-x-1 inline-block"
                >
                  Programs
                </a>
              </li>
              <li>
                <a
                  href="#trainers"
                  className="text-muted hover:text-primary transition-colors hover:translate-x-1 inline-block"
                >
                  Trainers
                </a>
              </li>
              <li>
                <a
                  href="#pricing"
                  className="text-muted hover:text-primary transition-colors hover:translate-x-1 inline-block"
                >
                  Pricing Plans
                </a>
              </li>
              <li>
                <a
                  href="#gallery"
                  className="text-muted hover:text-primary transition-colors hover:translate-x-1 inline-block"
                >
                  Gallery
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest mb-6 border-b border-primary/30 pb-2 inline-block">
              Programs
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="#"
                  className="text-muted hover:text-primary transition-colors hover:translate-x-1 inline-block"
                >
                  Weight Training
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-muted hover:text-primary transition-colors hover:translate-x-1 inline-block"
                >
                  Cardio / HIIT
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-muted hover:text-primary transition-colors hover:translate-x-1 inline-block"
                >
                  Personal Training
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-muted hover:text-primary transition-colors hover:translate-x-1 inline-block"
                >
                  Yoga & Zumba
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-muted hover:text-primary transition-colors hover:translate-x-1 inline-block"
                >
                  Diet Guidance
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest mb-6 border-b border-primary/30 pb-2 inline-block">
              Visit Us
            </h4>
            <ul className="space-y-4 text-muted">
              <li>Bengaluru, Karnataka 560068</li>
              <li>Hosapalaya, Muneshwara Nagar</li>
              <li>Call: 078929 34661</li>
              <li className="mt-4 bg-surface-light border border-white/5 p-4 rounded-sm">
                <span className="block text-white font-bold mb-1 uppercase tracking-wider text-xs">
                  Today&apos;s Hours
                </span>
                <span className="text-primary font-bold">
                  Open until 10:30 PM
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-sm text-muted">
          <p>
            &copy; {new Date().getFullYear()} K7 FITNESS. All Rights Reserved.
          </p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
