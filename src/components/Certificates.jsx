import { lazy, Suspense, useState, useEffect } from "react";
import { Award, ExternalLink, X } from "lucide-react";
import FadeIn from "./FadeIn";
import { certificates } from "../data/portfolioData";

const SwarmCursor = lazy(() => import("./SwarmCursor"));

const certPalettes = [
  {
    top: "from-cyan-400 to-blue-500",
    badge: "bg-cyan-500/15 text-cyan-300 border-cyan-400/25",
    issuer: "text-cyan-400",
  },
  {
    top: "from-violet-400 to-fuchsia-500",
    badge: "bg-violet-500/15 text-violet-300 border-violet-400/25",
    issuer: "text-violet-300",
  },
  {
    top: "from-emerald-400 to-teal-500",
    badge: "bg-emerald-500/15 text-emerald-300 border-emerald-400/25",
    issuer: "text-emerald-300",
  },
  {
    top: "from-amber-400 to-orange-500",
    badge: "bg-amber-500/15 text-amber-300 border-amber-400/25",
    issuer: "text-amber-300",
  },
  {
    top: "from-rose-400 to-pink-500",
    badge: "bg-rose-500/15 text-rose-300 border-rose-400/25",
    issuer: "text-rose-300",
  },
];

export default function Certificates() {
  const [previewCert, setPreviewCert] = useState(null);

  useEffect(() => {
    if (!previewCert) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setPreviewCert(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [previewCert]);

  return (
    <section id="certificates" className="relative border-t border-slate-800/80">
      <Suspense
        fallback={
          <div className="py-20 px-5 sm:px-8">
            <div className="max-w-6xl mx-auto" />
          </div>
        }
      >
        <SwarmCursor
          color="#34d399"
          accentColor="#a78bfa"
          count={650}
          size={2.6}
          spread={95}
          swirl={0.65}
          clickEffect="burst"
          idle="roam"
          className="py-20 px-5 sm:px-8"
        >
          <div className="max-w-6xl mx-auto">
            <FadeIn variant="heading" className="mb-10">
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400 block mb-2">
                Credentials
              </span>
              <h2 className="font-heading text-3xl font-bold text-white">
                Verified{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-cyan-400 to-violet-400 text-gradient-animate">
                  Certificates
                </span>
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-400">
                Hackathon achievements and technical certifications across cloud, AI, and web.
              </p>
            </FadeIn>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {certificates.map((cert, idx) => {
                const palette = certPalettes[idx % certPalettes.length];

                return (
                  <FadeIn key={cert.id} delay={(idx % 3) * 80} className="h-full">
                    <div
                      data-swarm-target
                      className="surface-card rounded-2xl overflow-hidden flex flex-col justify-between h-full"
                    >
                      <div className={`h-1 w-full bg-gradient-to-r ${palette.top}`} />
                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <span
                              className={`px-2.5 py-1 rounded-md border text-[11px] font-medium inline-flex items-center gap-1.5 ${palette.badge}`}
                            >
                              <Award className="w-3.5 h-3.5" />
                              {cert.badge}
                            </span>
                            {cert.certId && (
                              <span className="text-[11px] text-slate-400">
                                #{cert.certId}
                              </span>
                            )}
                          </div>

                          <h3 className="font-heading text-lg font-bold text-white mb-1">
                            {cert.title}
                          </h3>

                          <p className={`text-xs font-medium mb-3 ${palette.issuer}`}>
                            {cert.issuer} • <span className="text-slate-400">{cert.date}</span>
                          </p>

                          <p className="text-slate-400 text-sm leading-relaxed mb-5">
                            {cert.description}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => setPreviewCert(cert)}
                          className="w-full py-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-400/40 text-slate-200 hover:text-cyan-300 text-xs font-medium transition-colors inline-flex items-center justify-center gap-1.5"
                        >
                          View Details
                          <ExternalLink className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </FadeIn>
                );
              })}
            </div>
          </div>
        </SwarmCursor>
      </Suspense>

      {previewCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          onClick={() => setPreviewCert(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg bg-[#0f172a] rounded-2xl overflow-hidden border border-slate-700/80 shadow-2xl"
          >
            <div className="h-1.5 w-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-violet-500" />
            <div className="p-6 sm:p-7">
              <button
                type="button"
                onClick={() => setPreviewCert(null)}
                aria-label="Close certificate details"
                className="absolute top-6 right-5 p-2 rounded-lg bg-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="px-2.5 py-1 rounded-md bg-violet-500/15 text-violet-300 border border-violet-400/25 text-xs font-medium">
                  {previewCert.badge}
                </span>
                {previewCert.certId && (
                  <span className="text-xs text-slate-400">
                    ID: <strong className="text-slate-200">{previewCert.certId}</strong>
                  </span>
                )}
              </div>

              <h3
                id="cert-modal-title"
                className="font-heading text-xl font-bold text-white mb-1 pr-8"
              >
                {previewCert.title}
              </h3>

              <p className="text-cyan-400 font-medium text-sm mb-4">
                {previewCert.issuer} ({previewCert.date})
              </p>

              <p className="text-slate-300 text-sm leading-relaxed mb-6 p-4 rounded-xl bg-slate-950/60 border border-slate-800">
                {previewCert.description}
              </p>

              {previewCert.link && previewCert.link !== "#" && (
                <a
                  href={previewCert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 text-white text-xs font-semibold hover:brightness-110 transition inline-flex items-center justify-center gap-2"
                >
                  Open Certificate
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
