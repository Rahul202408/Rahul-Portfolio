import { Code2, Cpu, Rocket, ShieldCheck, MapPin, GraduationCap } from "lucide-react";
import Reveal from "./Reveal";
import { personalInfo } from "../data/portfolioData";

export default function About() {
  const highlights = [
    {
      icon: <Code2 className="w-5 h-5 text-cyan-400" />,
      title: "Cross-Platform Core",
      desc: "Reliable Flutter mobile apps for Android & iOS alongside responsive React web portals.",
    },
    {
      icon: <Cpu className="w-5 h-5 text-purple-400" />,
      title: "Interactive HUD & UI",
      desc: "Accessible, high-contrast 3D & cyber interfaces with smooth micro-interactions.",
    },
    {
      icon: <Rocket className="w-5 h-5 text-sky-400" />,
      title: "Performance Tuned",
      desc: "Modular, maintainable code with clean state management and offline-first storage.",
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-emerald-400" />,
      title: "End-to-End Shipping",
      desc: "From wireframes and local SQLite databases all the way to Play Store & Netlify.",
    },
  ];

  return (
    <section id="about" className="py-20 px-5 md:px-10 border-t border-cyan-500/15">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-400 text-xs font-mono-code font-semibold mb-4">
            <Code2 className="w-3.5 h-3.5" /> ABOUT ME
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white">
            WHO AM{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
              I
            </span>
          </h2>
          <p className="mt-3 text-slate-400 text-base md:text-lg max-w-2xl mx-auto">
            Computer Science Engineer focused on shipping high-impact mobile and web products.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 mb-6">
          <Reveal direction="left" delay={60} className="lg:col-span-7">
            <div className="hud-card rounded-3xl p-7 h-full flex flex-col justify-between">
              <p className="text-slate-300 text-base md:text-lg leading-relaxed font-light">
                I&apos;m <strong className="text-cyan-300 font-semibold">{personalInfo.name}</strong>,
                a developer based in Rajkot, Gujarat. I specialize in turning ideas into fast,
                real-world software — from offline-first Flutter apps published on the Google Play
                Store to responsive React.js web applications.
              </p>
              <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap gap-6 text-xs font-mono-code text-slate-300">
                <span className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-cyan-400" />
                  {personalInfo.location}
                </span>
                <span className="flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-purple-400" />
                  {personalInfo.education}
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal direction="right" delay={140} className="lg:col-span-5">
            <div className="hud-card rounded-3xl p-7 h-full flex flex-col justify-between">
              <div>
                <h3 className="text-xs font-mono-code uppercase tracking-wider text-purple-400 mb-3 font-semibold">
                  ENGINEERING_FOCUS
                </h3>
                <p className="text-slate-300 text-sm md:text-base leading-relaxed font-light">
                  Whether shipping utility apps like{" "}
                  <span className="text-cyan-300 font-medium">Anusthan Jaap</span> and{" "}
                  <span className="text-cyan-300 font-medium">Daily Expense Tracker</span> or building
                  e-commerce frontends in React, I prioritize clean architecture and smooth UX.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {["#Flutter", "#ReactJS", "#PlayStore", "#Firebase", "#3D_UI"].map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-lg bg-black/40 border border-cyan-500/20 text-cyan-300 text-xs font-mono-code"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {highlights.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 90}>
              <div className="hud-card rounded-2xl p-5 h-full">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="font-display text-base font-bold text-white mb-1.5">{item.title}</h3>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">{item.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
