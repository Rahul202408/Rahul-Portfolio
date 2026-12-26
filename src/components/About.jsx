import { Code2, Layers, Rocket } from "lucide-react";
import FadeIn from "./FadeIn";
import { personalInfo } from "../data/portfolioData";

const pillars = [
  {
    icon: Code2,
    border: "border-t-2 border-t-cyan-400",
    iconColor: "text-cyan-300 bg-cyan-500/15",
    title: "Mobile & Web Engineering",
    desc: "Building cross-platform Flutter apps for Android alongside fast, responsive React.js web apps.",
  },
  {
    icon: Layers,
    border: "border-t-2 border-t-violet-400",
    iconColor: "text-violet-300 bg-violet-500/15",
    title: "Clean UI & Architecture",
    desc: "Modular components, readable state management, and practical interfaces built for real users.",
  },
  {
    icon: Rocket,
    border: "border-t-2 border-t-emerald-400",
    iconColor: "text-emerald-300 bg-emerald-500/15",
    title: "Production Shipping",
    desc: "From offline-first SQLite and Firebase backends all the way to Google Play Store and Netlify.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 px-5 sm:px-8 border-t border-slate-800/80">
      <div className="max-w-6xl mx-auto">
        <FadeIn variant="heading" className="grid lg:grid-cols-12 gap-8 items-start mb-10">
          <div className="lg:col-span-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400 block mb-2">
              About Me
            </span>
            <h2 className="font-heading text-3xl font-bold text-white">
              Developer focused on{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-violet-400 to-rose-400 text-gradient-animate">
                shipping real products.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-8 space-y-4">
            <p className="text-slate-300 text-base leading-relaxed">
              I&apos;m <strong className="font-semibold text-white">{personalInfo.name}</strong>,
              a Computer Science engineer from Rajkot, Gujarat. I enjoy turning practical ideas into
              dependable software — from offline-first Flutter apps on Google Play Store to modern
              React.js web applications.
            </p>
            <p className="text-slate-400 text-base leading-relaxed">
              Across 8 published Android apps and a 6-month React.js internship, I&apos;ve learned to
              balance clean design, smooth performance, and maintainable code.
            </p>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-5">
          {pillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <FadeIn key={item.title} delay={idx * 80} className="h-full">
                <div className={`surface-card rounded-2xl p-6 h-full ${item.border}`}>
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${item.iconColor}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-heading text-base font-bold text-white mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
