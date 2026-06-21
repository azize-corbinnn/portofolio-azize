import { motion } from "framer-motion";
import { profile } from "../data/profile";
import TitleBlock from "./TitleBlock";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden blueprint-grid"
    >
      {/* corner crosshairs, like a technical drawing sheet */}
      <Crosshair className="top-20 left-4 sm:left-8" />
      <Crosshair className="bottom-8 right-4 sm:right-8" />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 w-full grid lg:grid-cols-[1fr_auto] gap-12 items-end relative z-10">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-mono text-cyan text-xs sm:text-sm tracking-[0.2em] mb-5"
          >
            FRONTEND DEVELOPER
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="text-display font-semibold text-paper text-[12vw] leading-[0.95] sm:text-6xl md:text-7xl tracking-tight"
          >
            {profile.name}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex items-center gap-3 mt-4"
          >
            <span className="dash-rule w-10 sm:w-16" />
            <p className="text-mono text-orange text-sm sm:text-base">
              {profile.roleSecondary}
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-ink-dim mt-6 max-w-xl text-base sm:text-lg leading-relaxed"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap gap-4 mt-8"
          >
            <a
              href="#projects"
              className="px-5 py-3 bg-orange text-navy font-semibold text-sm hover:bg-orange-dim transition-colors"
            >
              Lihat Proyek
            </a>
            <a
              href="#contact"
              className="px-5 py-3 border border-cyan/40 text-paper text-sm hover:border-cyan transition-colors"
            >
              Hubungi Saya
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="hidden lg:block w-72"
        >
          <TitleBlock />
        </motion.div>
      </div>
    </section>
  );
}

function Crosshair({ className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`absolute w-6 h-6 text-cyan/40 ${className}`}
      aria-hidden="true"
    >
      <line x1="12" y1="0" x2="12" y2="24" stroke="currentColor" strokeWidth="1" />
      <line x1="0" y1="12" x2="24" y2="12" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}
