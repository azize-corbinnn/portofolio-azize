import { motion } from "framer-motion";
import { skillGroups } from "../data/skills";
import { SectionLabel } from "./About";

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32 border-t border-cyan/10 bg-navy-2/30">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionLabel index="03" title="Kemampuan" />

        <div className="grid md:grid-cols-3 gap-6 mt-12">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.code}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: gi * 0.08 }}
              className="border border-cyan/20 p-6 bg-navy/60"
            >
              <div className="flex items-baseline justify-between mb-1">
                <h3 className="text-display text-xl font-semibold text-paper">
                  {group.title}
                </h3>
                <span className="text-mono text-cyan/60 text-xs">{group.code}</span>
              </div>
              <p className="text-ink-dim text-sm mb-6">{group.note}</p>

              <ul className="space-y-4">
                {group.skills.map((s) => (
                  <li key={s.name}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="text-ink">{s.name}</span>
                      <span className="text-mono text-ink-dim text-xs">{s.level}%</span>
                    </div>
                    <div className="h-1.5 bg-navy-3/60 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${s.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="h-full bg-orange"
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
