import { motion } from "framer-motion";
import {
  FiGithub,
  FiLinkedin,
  FiInstagram,
  FiMail,
  FiArrowUpRight,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { profile, socials } from "../data/profile";
import { SectionLabel } from "./About";
import TitleBlock from "./TitleBlock";

const iconMap = {
  github: FiGithub,
  linkedin: FiLinkedin,
  instagram: FiInstagram,
  whatsapp: FaWhatsapp,
  email: FiMail,
};

export default function Footer() {
  return (
    <footer
      id="contact"
      className="relative py-24 sm:py-32 border-t border-cyan/10 bg-navy-2/30 blueprint-grid"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionLabel index="05" title="Mari Terhubung" />

        <div className="grid lg:grid-cols-[1fr_auto] gap-12 mt-10 items-start">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-paper text-2xl sm:text-3xl text-display font-semibold max-w-xl leading-snug">
              Terbuka untuk kolaborasi, proyek freelance, atau kesempatan
              magang.
            </p>

            <a
              href={socials.find((s) => s.icon === "email")?.url || "#"}
              className="inline-flex items-center gap-2 mt-6 text-orange text-lg hover:underline underline-offset-4"
            >
              Kirim email <FiArrowUpRight />
            </a>

            <ul className="flex flex-wrap gap-3 mt-10">
              {socials.map((s) => {
                const Icon = iconMap[s.icon] || FiMail;
                return (
                  <li key={s.label}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 border border-cyan/25 px-4 py-2.5 text-sm text-ink hover:border-orange hover:text-orange transition-colors"
                    >
                      <Icon className="text-base" />
                      {s.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="w-full max-w-xs"
          >
            <TitleBlock compact />
          </motion.div>
        </div>


      </div>
    </footer>
  );
}
