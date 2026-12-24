import { useState } from "react";
import { Cpu, Smartphone, Globe, Database, Wrench } from "lucide-react";
import Reveal from "./Reveal";
import { skillCategories } from "../data/portfolioData";

const categoryIcons = {
  All: <Cpu className="w-3.5 h-3.5" />,
  Mobile: <Smartphone className="w-3.5 h-3.5" />,
  Frontend: <Globe className="w-3.5 h-3.5" />,
  "Backend & Data": <Database className="w-3.5 h-3.5" />,
  "Tools & Workflow": <Wrench className="w-3.5 h-3.5" />,
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("All");
  const tabs = ["All", ...skillCategories.map((c) => c.name)];

  const visibleSkills =
    activeCategory === "All"
      ? skillCategories.flatMap((c) =>
          c.items.map((item) => ({ ...item, category: c.name }))
        )
      : (skillCategories.find((c) => c.name === activeCategory)?.items || []).map(
          (item) => ({ ...item, category: activeCategory })
        );

  return (
    <section id="skills" className="py-20 px-5 md:px-10 border-t border-cyan-500/15">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-400 text-xs font-mono-code font-semibold mb-4">
            <Cpu className="w-3.5 h-3.5" /> TECH STACK
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white">
            SKILLS &amp;{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
              TOOLS
            </span>
          </h2>
          <p className="mt-3 text-slate-400 text-base md:text-lg max-w-2xl mx-auto mb-8">
            Technologies I use in production to ship mobile and web applications.
          </p>

          <div className="inline-flex flex-wrap justify-center gap-1.5 p-1.5 rounded-xl bg-[#0b1022] border border-cyan-500/20">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveCategory(tab)}
                className={`px-3.5 py-2 rounded-lg text-xs font-mono-code font-semibold flex items-center gap-1.5 transition ${
                  activeCategory === tab
                    ? "bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-bold shadow-md shadow-cyan-500/20"
                    : "text-slate-300 hover:text-cyan-300 hover:bg-white/5"
                }`}
              >
                {categoryIcons[tab]}
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleSkills.map((skill, idx) => (
            <Reveal key={skill.name} delay={idx * 75}>
              <div className="hud-card rounded-2xl p-6 h-full flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start gap-3 mb-3">
                    <h3 className="font-display text-lg font-bold text-white">{skill.name}</h3>
                    <span className="px-2.5 py-1 rounded-lg bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 text-[11px] font-mono-code font-semibold whitespace-nowrap">
                      {skill.badge}
                    </span>
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed">{skill.desc}</p>
                </div>

                <div className="mt-5 pt-3.5 border-t border-white/10 flex items-center justify-between">
                  <span className="text-[11px] font-mono-code text-slate-500 uppercase tracking-wider">
                    {skill.category}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#06b6d4]" />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
