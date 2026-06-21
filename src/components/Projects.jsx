import { projects } from "../data/projects";
import { SectionLabel } from "./About";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 sm:py-32 border-t border-cyan/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionLabel index="04" title="Proyek Terpilih" />
        <p className="text-ink-dim mt-4 max-w-xl">
          Beberapa proyek nyata yang sudah saya kerjakan, dari website pemesanan
          jasa interior hingga aplikasi mobile.
        </p>

        <div className="grid sm:grid-cols-2 gap-6 mt-12">
          {projects.map((p, i) => (
            <ProjectCard key={p.no} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
