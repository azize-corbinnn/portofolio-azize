import { motion } from "framer-motion";
import { profile } from "../data/profile";

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32 border-t border-cyan/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionLabel index="02" title="Tentang Saya" />

        <div className="grid lg:grid-cols-[320px_1fr] gap-12 lg:gap-16 mt-10 items-start">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative aspect-square w-full max-w-xs mx-auto lg:mx-0 border border-cyan/30 blueprint-grid-fine">
              <img
                src={profile.photo}
                alt={`Foto ${profile.name}`}
                className="w-full h-full object-cover grayscale-[15%]"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                  e.currentTarget.nextElementSibling.style.display = "flex";
                }}
              />
              <div
                className="hidden absolute inset-0 items-center justify-center text-mono text-ink-dim text-xs text-center px-6"
                style={{ display: "none" }}
              >
              </div>

            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="text-paper text-lg sm:text-xl leading-relaxed whitespace-pre-line">
              {profile.about}
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mt-10">
              <InfoCard label="Pendidikan" value={profile.education.campus}>
                {profile.education.status}
              </InfoCard>
              <InfoCard label="Fokus Saat Ini" value="Pengembangan Aplikasi">
                Web & mobile app menggunakan React ecosystem
              </InfoCard>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function InfoCard({ label, value, children }) {
  return (
    <div className="border border-cyan/20 p-5 bg-navy-2/40">
      <p className="text-mono text-cyan text-[11px] tracking-wider mb-1.5">
        {label.toUpperCase()}
      </p>
      <p className="text-paper font-display font-semibold">{value}</p>
      <p className="text-ink-dim text-sm mt-1">{children}</p>
    </div>
  );
}

export function SectionLabel({ index, title }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-mono text-orange text-sm"></span>
      <span className="dash-rule flex-1 max-w-[40px]" />
      <h2 className="text-display text-2xl sm:text-3xl font-semibold text-paper tracking-tight">
        {title}
      </h2>
    </div>
  );
}
