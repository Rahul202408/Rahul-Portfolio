import { Building2, Calendar, CheckCircle2, ExternalLink, MapPin } from "lucide-react";
import Reveal from "./Reveal";
import { experiences } from "../data/portfolioData";

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-5 md:px-10 border-t border-cyan-500/15">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-300 text-xs font-mono-code font-semibold mb-4">
            <Building2 className="w-3.5 h-3.5" /> WORK EXPERIENCE
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white">
            PROFESSIONAL{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-orange-500">
              EXPERIENCE
            </span>
          </h2>
          <p className="mt-3 text-slate-400 text-base md:text-lg max-w-2xl mx-auto">
            Hands-on production engineering building responsive React web interfaces.
          </p>
        </div>

        <div className="space-y-6">
          {experiences.map((exp, idx) => (
            <Reveal key={exp.id} delay={idx * 100}>
              <div className="hud-card rounded-3xl p-6 md:p-8 border border-amber-400/25 hover:border-amber-400/55">
                <div className="grid lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-8 lg:border-l-2 border-amber-400/60 lg:pl-6">
                    <div className="flex flex-wrap items-center gap-2.5 mb-3">
                      <span className="px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs font-mono-code font-semibold">
                        {exp.type}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-mono-code text-slate-300">
                        <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                        {exp.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-mono-code text-slate-400">
                        <MapPin className="w-3.5 h-3.5 text-purple-400" />
                        {exp.location}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-bold text-white mb-1.5">
                      {exp.role}
                    </h3>

                    <p className="inline-flex items-center gap-2 text-cyan-400 font-semibold text-sm mb-4">
                      <Building2 className="w-4 h-4 text-amber-400" />
                      {exp.company}
                    </p>

                    <p className="text-slate-300 text-sm md:text-base leading-relaxed mb-5 font-light">
                      {exp.summary}
                    </p>

                    <ul className="space-y-2 mb-6">
                      {exp.highlights.map((item, hIdx) => (
                        <li key={hIdx} className="flex items-start gap-2.5 text-slate-300 text-sm">
                          <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2">
                      {exp.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded-lg bg-black/45 border border-white/10 text-cyan-300 text-xs font-mono-code"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-4 flex flex-col gap-4 pt-5 lg:pt-0 border-t lg:border-t-0 border-white/10">
                    <div className="p-4 rounded-2xl bg-black/45 border border-white/10">
                      <span className="text-[11px] font-mono-code uppercase tracking-wider text-slate-400 block mb-1">
                        Mentorship &amp; Verification
                      </span>
                      <strong className="text-white text-sm block">{exp.mentor}</strong>
                      <span className="text-xs text-slate-400 font-mono-code block mt-1">
                        Enrollment: {exp.enrollment}
                      </span>
                    </div>

                    {exp.certificateLink && (
                      <a
                        href={exp.certificateLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-black font-display font-bold text-xs uppercase tracking-wider hover:brightness-110 transition flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20"
                      >
                        View Internship Letter <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
