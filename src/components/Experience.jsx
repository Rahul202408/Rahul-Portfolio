import { Building2, Calendar, CheckCircle2, ExternalLink, MapPin } from "lucide-react";
import FadeIn from "./FadeIn";
import { experiences } from "../data/portfolioData";

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-5 sm:px-8 border-t border-slate-800/80">
      <div className="max-w-6xl mx-auto">
        <FadeIn variant="heading" className="mb-10">
          <span className="text-xs font-semibold uppercase tracking-wider text-amber-400 block mb-2">
            Work Experience
          </span>
          <h2 className="font-heading text-3xl font-bold text-white">
            Professional{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-orange-400 to-rose-400 text-gradient-animate">
              Experience
            </span>
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-400">
            Hands-on production engineering building responsive React web interfaces.
          </p>
        </FadeIn>

        <div className="space-y-6">
          {experiences.map((exp, idx) => (
            <FadeIn key={exp.id} delay={idx * 90}>
              <div className="surface-card rounded-2xl overflow-hidden">
              <div className="h-1 w-full bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500" />
              <div className="p-6 sm:p-8 grid lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-8">
                  <div className="flex flex-wrap items-center gap-2.5 mb-3">
                    <span className="px-2.5 py-1 rounded-md bg-amber-500/15 text-amber-300 border border-amber-400/25 text-xs font-medium">
                      {exp.type}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs text-slate-300">
                      <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                      {exp.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                      <MapPin className="w-3.5 h-3.5 text-rose-400" />
                      {exp.location}
                    </span>
                  </div>

                  <h3 className="font-heading text-2xl font-bold text-white">
                    {exp.role}
                  </h3>

                  <p className="inline-flex items-center gap-2 text-cyan-300 font-medium text-sm mt-1 mb-4">
                    <Building2 className="w-4 h-4 text-amber-400" />
                    {exp.company}
                  </p>

                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-5">
                    {exp.summary}
                  </p>

                  <ul className="space-y-2.5 mb-6">
                    {exp.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-slate-200 text-xs font-medium"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-4 flex flex-col gap-4 pt-5 lg:pt-0 border-t lg:border-t-0 border-slate-800">
                  <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800">
                    <span className="text-[11px] uppercase tracking-wider text-slate-400 block mb-1">
                      Mentorship &amp; Verification
                    </span>
                    <strong className="text-white text-sm block">{exp.mentor}</strong>
                    <span className="text-xs text-slate-400 block mt-1">
                      Enrollment: {exp.enrollment}
                    </span>
                  </div>

                  {exp.certificateLink && (
                    <a
                      href={exp.certificateLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 text-white font-semibold text-xs uppercase tracking-wider hover:brightness-110 transition flex items-center justify-center gap-2 shadow-lg shadow-orange-500/20"
                    >
                      View Internship Letter
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
