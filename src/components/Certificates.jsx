import { useState, useEffect } from "react";
import { Award, ExternalLink, X } from "lucide-react";
import Reveal from "./Reveal";
import { certificates } from "../data/portfolioData";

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
    <section id="certificates" className="py-20 px-5 md:px-10 border-t border-cyan-500/15">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-400/30 text-purple-300 text-xs font-mono-code font-semibold mb-4">
            <Award className="w-3.5 h-3.5" /> CREDENTIALS
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white">
            VERIFIED{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
              CERTIFICATES
            </span>
          </h2>
          <p className="mt-3 text-slate-400 text-base md:text-lg max-w-2xl mx-auto">
            Hackathon achievements and technical certifications across cloud, AI, and web.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {certificates.map((cert, idx) => (
            <Reveal key={cert.id} delay={idx * 90}>
              <div className="hud-card rounded-2xl p-6 h-full flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start gap-2 mb-4">
                    <span className="px-2.5 py-1 rounded-lg bg-purple-500/15 text-purple-300 border border-purple-400/30 text-[11px] font-mono-code font-semibold inline-flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5" /> {cert.badge}
                    </span>
                    {cert.certId && (
                      <span className="text-[11px] font-mono-code text-slate-400">
                        #{cert.certId}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-lg font-bold text-white mb-1.5 leading-snug">
                    {cert.title}
                  </h3>

                  <p className="text-cyan-400 text-xs font-semibold mb-3">
                    {cert.issuer} •{" "}
                    <span className="text-slate-400 font-mono-code">{cert.date}</span>
                  </p>

                  <p className="text-slate-400 text-sm leading-relaxed mb-6">
                    {cert.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setPreviewCert(cert)}
                  className="w-full py-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-cyan-500/15 hover:border-cyan-400/40 text-slate-200 hover:text-cyan-300 text-xs font-semibold transition flex items-center justify-center gap-2 group"
                >
                  Inspect Badge
                  <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition" />
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {previewCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          onClick={() => setPreviewCert(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl hud-card rounded-3xl p-7 border border-cyan-400/35 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setPreviewCert(null)}
              aria-label="Close certificate details"
              className="absolute top-5 right-5 p-2 rounded-xl bg-white/10 text-slate-300 hover:text-white transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex flex-wrap items-center gap-2.5 mb-3">
              <span className="px-3 py-1 rounded-lg bg-purple-500/15 text-purple-300 text-xs font-mono-code font-semibold border border-purple-400/30">
                {previewCert.badge}
              </span>
              {previewCert.certId && (
                <span className="text-xs font-mono-code text-slate-400">
                  ID: <strong className="text-cyan-300">{previewCert.certId}</strong>
                </span>
              )}
            </div>

            <h3 id="cert-modal-title" className="font-display text-2xl font-bold text-white mb-1.5 pr-8">
              {previewCert.title}
            </h3>

            <p className="text-cyan-400 font-semibold text-sm mb-5">
              Issued by {previewCert.issuer} ({previewCert.date})
            </p>

            <div className="p-4 rounded-2xl bg-black/45 border border-white/10 mb-6">
              <p className="text-slate-300 text-sm leading-relaxed">
                {previewCert.description}
              </p>
            </div>

            {previewCert.link && previewCert.link !== "#" && (
              <a
                href={previewCert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-600 text-black font-display font-bold uppercase tracking-wider text-center hover:brightness-110 transition flex items-center justify-center gap-2 text-xs"
              >
                Open Official Certificate <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
