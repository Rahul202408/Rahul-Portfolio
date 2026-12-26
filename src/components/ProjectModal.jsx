import { useEffect } from "react";
import { X, ExternalLink, CheckCircle2 } from "lucide-react";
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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn"
    >
      <div
        className="relative w-full max-w-xl bg-[#0f172a] rounded-2xl overflow-hidden border border-slate-700/80 shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-1.5 w-full bg-gradient-to-r from-cyan-400 via-violet-500 to-rose-500" />
        <div className="p-6 sm:p-8">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute top-6 right-5 p-2 rounded-lg bg-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="px-2.5 py-1 rounded-md bg-cyan-500/15 text-cyan-300 text-xs font-medium border border-cyan-400/25">
              {project.category}
            </span>
            {project.status && (
              <span className="px-2.5 py-1 rounded-md bg-violet-500/15 text-violet-300 border border-violet-400/20 text-xs">
                {project.status}
              </span>
            )}
          </div>

          <h2
            id="project-modal-title"
            className="font-heading text-2xl font-bold text-white mb-3 pr-8"
          >
            {project.title}
          </h2>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
            {project.description}
          </p>

          <div className="mb-6">
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2.5">
              Tech Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {(project.tags || []).map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-slate-200 text-xs font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="mb-6 p-4 sm:p-5 rounded-xl bg-slate-950/60 border border-slate-800">
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
              Key Features
            </h4>
            <ul className="space-y-2.5">
              {(project.features || []).map((feature, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-slate-300 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-3 pt-4 border-t border-slate-800">
            {project.link && project.link !== "#" && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 text-white text-xs font-semibold hover:brightness-110 transition inline-flex items-center gap-2"
              >
                {project.category === "Flutter" ? "Open on Play Store" : "View Live Demo"}
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-slate-100 hover:border-cyan-400/50 text-xs font-medium transition-colors inline-flex items-center gap-2"
              >
                GitHub Profile
                <GithubIcon className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
