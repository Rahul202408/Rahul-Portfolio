import { useState } from "react";
import TiltCard from "./TiltCard";
import Reveal from "./Reveal";
import ProjectModal from "./ProjectModal";
import ProjectMockup from "./ProjectMockup";
import { ExternalLink, Info, Star } from "lucide-react";
import { projects } from "../data/portfolioData";

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = ["All", "Flutter", "React"];

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="py-20 px-5 md:px-10 border-t border-cyan-500/15">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-400 text-xs font-mono-code font-semibold mb-4">
            <Star className="w-3.5 h-3.5" /> FEATURED WORKS
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white">
            FEATURED{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
              PROJECTS
            </span>
          </h2>
          <p className="mt-3 text-slate-400 text-base md:text-lg max-w-2xl mx-auto mb-8">
            Published Google Play Store apps and live React web applications.
          </p>

          <div className="inline-flex gap-1.5 p-1.5 rounded-xl bg-[#0b1022] border border-cyan-500/20">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveFilter(cat)}
                className={`px-5 py-2 rounded-lg text-xs font-mono-code font-semibold transition ${
                  activeFilter === cat
                    ? "bg-gradient-to-r from-cyan-400 to-purple-500 text-black font-bold"
                    : "text-slate-300 hover:text-cyan-300 hover:bg-white/5"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, idx) => {
            const isFlutter = project.category === "Flutter";

            return (
              <Reveal key={project.id} delay={idx * 90}>
                <TiltCard maxTilt={7} className="h-full">
                  <article className="hud-card rounded-3xl p-5 h-full flex flex-col justify-between group">
                    <div>
                      <div className="relative h-44 rounded-2xl border border-white/10 overflow-hidden mb-5">
                        <ProjectMockup project={project} />

                        <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-lg bg-black/75 border border-cyan-400/30 text-cyan-300 text-[10px] font-mono-code font-semibold backdrop-blur-sm">
                          {project.category}
                        </span>

                        {project.featured && (
                          <span className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-lg bg-black/75 border border-amber-400/35 text-amber-300 text-[10px] font-mono-code font-semibold flex items-center gap-1 backdrop-blur-sm">
                            <Star className="w-3 h-3 fill-amber-300" /> Featured
                          </span>
                        )}
                      </div>

                      <h3 className="font-display text-lg font-bold text-white mb-2 group-hover:text-cyan-300 transition">
                        {project.title}
                      </h3>

                      <p className="text-slate-400 text-sm leading-relaxed mb-4 line-clamp-3">
                        {project.description}
                      </p>
                    </div>

                    <div>
                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {project.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded-md bg-black/45 border border-white/10 text-slate-300 text-[11px] font-mono-code"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-2.5 pt-4 border-t border-white/10">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="flex-1 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-400/40 text-slate-200 hover:text-white text-xs font-semibold transition flex items-center justify-center gap-1.5"
                        >
                          <Info className="w-3.5 h-3.5 text-cyan-400" /> Details
                        </button>

                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-600 text-black font-bold text-xs hover:brightness-110 transition flex items-center justify-center gap-1.5"
                        >
                          {isFlutter ? "Play Store" : "View Live"}
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
