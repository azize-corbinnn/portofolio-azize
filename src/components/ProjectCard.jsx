import { motion } from "framer-motion";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";

export default function ProjectCard({ project, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 2) * 0.08 }}
      className="group border border-cyan/20 bg-navy-2/40 hover:border-orange/50 transition-colors"
    >
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        className="block relative aspect-[16/10] overflow-hidden border-b border-cyan/20"
      >
        <img
          src={project.image}
          alt={`Tangkapan layar ${project.title}`}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <span className="absolute top-3 left-3 bg-navy/80 text-mono text-orange text-xs px-2 py-1 border border-orange/30">
          {project.no}
        </span>
      </a>

      <div className="p-6">
        <p className="text-mono text-cyan text-[11px] tracking-wider mb-2">
          {project.category.toUpperCase()}
        </p>
        <h3 className="text-display text-lg sm:text-xl font-semibold text-paper leading-snug">
          {project.title}
        </h3>
        <p className="text-ink-dim text-sm mt-3 leading-relaxed">
          {project.description}
        </p>

        <ul className="flex flex-wrap gap-2 mt-5">
          {project.stack.map((s) => (
            <li
              key={s}
              className="text-mono text-[11px] text-ink-dim border border-cyan/20 px-2 py-1"
            >
              {s}
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-5 mt-6 pt-5 border-t border-cyan/10">
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-paper hover:text-orange transition-colors"
          >
            Lihat Live <FiArrowUpRight />
          </a>
          {project.repo && project.repo !== "#" && (
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-ink-dim hover:text-orange transition-colors"
            >
              <FiGithub /> Repo
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
