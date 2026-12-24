import { useEffect } from "react";
import { X, ExternalLink, Layers, CheckCircle2 } from "lucide-react";
import { GithubIcon } from "./SocialIcons";

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/80 backdrop-blur-md animate-fadeIn"
    >
      <div
        className="relative w-full max-w-2xl hud-card rounded-3xl p-6 md:p-8 border border-cyan-400/35 shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-5 right-5 p-2 rounded-xl bg-white/10 text-slate-300 hover:text-white hover:bg-cyan-500/20 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="px-3 py-1 rounded-lg bg-cyan-500/15 text-cyan-300 text-xs font-mono-code font-semibold border border-cyan-400/30">
            {project.category}
          </span>
          {project.status && (
            <span className="px-3 py-1 rounded-lg bg-black/50 text-slate-300 text-xs font-mono-code border border-white/10">
              {project.status}
            </span>
          )}
        </div>

        <h2
          id="project-modal-title"
          className="font-display text-2xl md:text-3xl font-bold text-white mb-3 pr-10"
        >
          {project.title}
        </h2>

        <p className="text-slate-300 text-sm md:text-base leading-relaxed mb-6">
          {project.description}
        </p>

        <div className="mb-6">
          <h4 className="text-xs font-mono-code text-cyan-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5" /> Tech Stack
          </h4>
          <div className="flex flex-wrap gap-2">
            {(project.tags || []).map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-lg bg-black/45 border border-white/10 text-slate-200 text-xs font-mono-code"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="mb-7 p-5 rounded-2xl bg-black/45 border border-white/10">
          <h4 className="text-xs font-mono-code text-purple-400 uppercase tracking-wider mb-3">
            Mission Highlights
          </h4>
          <ul className="space-y-2.5">
            {(project.features || []).map((feature, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-slate-300 text-sm">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap gap-3 pt-4 border-t border-white/10">
          {project.link && project.link !== "#" && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-600 text-black font-display font-bold uppercase tracking-wider hover:brightness-110 transition flex items-center gap-2 text-xs"
            >
              {project.category === "Flutter" ? "Open on Play Store" : "View Live Demo"}
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-xl bg-white/10 border border-white/15 text-white font-semibold hover:border-cyan-400 transition flex items-center gap-2 text-xs"
            >
              GitHub Profile
              <GithubIcon className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
