import { useRef, useState } from "react";
import { ExternalLink, Globe, Info, Smartphone, Star } from "lucide-react";
import FadeIn from "./FadeIn";
import ProjectModal from "./ProjectModal";
import UserCursor from "./UserCursor";
import { projects } from "../data/portfolioData";

const categories = ["All", "Flutter", "React"];

const cardPalettes = [
  {
    headerBg: "from-violet-600/25 via-fuchsia-500/15 to-cyan-500/15",
    iconBox: "bg-violet-500/20 border-violet-400/30 text-violet-300",
    btn: "from-violet-500 to-fuchsia-500",
    cursor: "#c084fc",
  },
  {
    headerBg: "from-amber-500/25 via-orange-500/15 to-rose-500/15",
    iconBox: "bg-amber-500/20 border-amber-400/30 text-amber-300",
    btn: "from-amber-400 to-orange-500",
    cursor: "#fbbf24",
  },
  {
    headerBg: "from-emerald-500/25 via-teal-500/15 to-cyan-500/15",
    iconBox: "bg-emerald-500/20 border-emerald-400/30 text-emerald-300",
    btn: "from-emerald-400 to-teal-500",
    cursor: "#34d399",
  },
  {
    headerBg: "from-cyan-500/25 via-sky-500/15 to-indigo-500/15",
    iconBox: "bg-cyan-500/20 border-cyan-400/30 text-cyan-300",
    btn: "from-cyan-400 to-blue-500",
    cursor: "#38bdf8",
  },
  {
    headerBg: "from-rose-500/25 via-pink-500/15 to-purple-500/15",
    iconBox: "bg-rose-500/20 border-rose-400/30 text-rose-300",
    btn: "from-rose-400 to-pink-500",
    cursor: "#fb7185",
  },
  {
    headerBg: "from-blue-500/25 via-indigo-500/15 to-violet-500/15",
    iconBox: "bg-blue-500/20 border-blue-400/30 text-blue-300",
    btn: "from-blue-400 to-indigo-500",
    cursor: "#60a5fa",
  },
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const [cursorState, setCursorState] = useState({
    label: "Rahul • Projects",
    color: "#38bdf8",
  });
  const gridRef = useRef(null);

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  const countFor = (cat) =>
    cat === "All"
      ? projects.length
      : projects.filter((p) => p.category === cat).length;

  return (
    <section id="projects" className="py-20 px-5 sm:px-8 border-t border-slate-800/80">
      <div className="max-w-6xl mx-auto">
        <FadeIn
          variant="heading"
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-10"
        >
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-rose-400 block mb-2">
              Portfolio
            </span>
            <h2 className="font-heading text-3xl font-bold text-white">
              Featured{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-violet-400 to-rose-400 text-gradient-animate">
                Projects
              </span>
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-400">
              Published Google Play Store apps and live React web applications.
            </p>
          </div>

          <div className="inline-flex gap-1 p-1 rounded-xl bg-slate-900/90 border border-slate-800 self-start">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveFilter(cat)}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium transition ${
                  activeFilter === cat
                    ? "bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 text-white font-semibold shadow-sm"
                    : "text-slate-300 hover:text-white hover:bg-white/5"
                }`}
              >
                {cat} ({countFor(cat)})
              </button>
            ))}
          </div>
        </FadeIn>

        <div
          ref={gridRef}
          onMouseLeave={() =>
            setCursorState({ label: "Rahul • Projects", color: "#38bdf8" })
          }
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <UserCursor
            containerRef={gridRef}
            label={cursorState.label}
            color={cursorState.color}
          />

          {filteredProjects.map((project, idx) => {
            const isFlutter = project.category === "Flutter";
            const palette = cardPalettes[idx % cardPalettes.length];

            return (
              <FadeIn
                key={`${activeFilter}-${project.id}`}
                delay={(idx % 3) * 80}
                className="h-full"
              >
                <article
                  onMouseEnter={() =>
                    setCursorState({
                      label: project.title,
                      color: palette.cursor,
                    })
                  }
                  className="surface-card rounded-2xl overflow-hidden flex flex-col justify-between group h-full"
                >
                  <div>
                    <div
                      className={`relative h-40 flex items-center justify-center border-b border-slate-800/80 bg-gradient-to-br ${palette.headerBg}`}
                    >
                      {project.image ? (
                        <img
                          src={project.image}
                          alt={project.title}
                          loading="lazy"
                          className="w-24 h-24 rounded-2xl object-cover shadow-xl border border-white/15 group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div
                          className={`w-14 h-14 rounded-2xl flex items-center justify-center border ${palette.iconBox}`}
                        >
                          {isFlutter ? (
                            <Smartphone className="w-6 h-6" />
                          ) : (
                            <Globe className="w-6 h-6" />
                          )}
                        </div>
                      )}

                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-slate-950/75 border border-white/15 text-slate-100 text-[11px] font-medium backdrop-blur-xs">
                        {project.category}
                      </span>

                      {project.featured && (
                        <span className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-amber-500/20 border border-amber-400/35 text-amber-200 text-[11px] font-medium inline-flex items-center gap-1 backdrop-blur-xs">
                          <Star className="w-3 h-3 fill-amber-300 text-amber-300" /> Featured
                        </span>
                      )}
                    </div>

                    <div className="p-5 pb-0">
                      <h3 className="font-heading text-lg font-bold text-white group-hover:text-cyan-300 transition-colors mb-1">
                        {project.title}
                      </h3>

                      <p className="text-xs font-medium text-slate-400 mb-3">
                        {project.status}
                      </p>

                      <p className="text-slate-300 text-sm leading-relaxed mb-4 line-clamp-3">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  <div className="p-5 pt-0">
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-slate-300 text-xs"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-2.5 pt-4 border-t border-slate-800/80">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        onMouseEnter={() =>
                          setCursorState({
                            label: "View Details",
                            color: palette.cursor,
                          })
                        }
                        onMouseLeave={() =>
                          setCursorState({
                            label: project.title,
                            color: palette.cursor,
                          })
                        }
                        className="flex-1 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-400/40 text-slate-200 hover:text-white text-xs font-medium transition-colors flex items-center justify-center gap-1.5"
                      >
                        <Info className="w-3.5 h-3.5 text-cyan-400" />
                        Details
                      </button>

                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        onMouseEnter={() =>
                          setCursorState({
                            label: isFlutter ? "Open Play Store ↗" : "Open Live Demo ↗",
                            color: palette.cursor,
                          })
                        }
                        onMouseLeave={() =>
                          setCursorState({
                            label: project.title,
                            color: palette.cursor,
                          })
                        }
                        className={`flex-1 py-2.5 rounded-xl bg-gradient-to-r ${palette.btn} text-white font-semibold text-xs hover:brightness-110 transition flex items-center justify-center gap-1.5 shadow-sm`}
                      >
                        {isFlutter ? "Play Store" : "Live Demo"}
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </article>
              </FadeIn>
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
