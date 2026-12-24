import { useState } from "react";
import TiltCard from "./TiltCard";
import {
  ArrowRight,
  Download,
  ExternalLink,
  Smartphone,
  Globe,
  Terminal,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";
import { personalInfo, projects } from "../data/portfolioData";

export default function Hero() {
  const [activeTab, setActiveTab] = useState("flutter");

  const flutterApps = projects.filter((p) => p.category === "Flutter");
  const reactApps = projects.filter((p) => p.category === "React");

  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-16 flex items-center px-5 md:px-10 overflow-hidden"
    >
      {/* Ambient Neon Glows */}
      <div className="absolute top-20 left-1/3 w-[520px] h-[520px] bg-cyan-500/15 blur-[160px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[420px] h-[420px] bg-purple-600/15 blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-7xl w-full mx-auto grid lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10">
        {/* Left HUD Column */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-xs font-mono-code mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            SYSTEM_READY // {personalInfo.availability}
          </div>

          <p className="text-sm font-mono-code tracking-widest text-purple-300 uppercase mb-2">
            &gt;_ {personalInfo.role}
          </p>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.03]">
            TEJURA{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-400 to-purple-500 neon-text-cyan">
              RAHUL
            </span>
          </h1>

          <p className="mt-5 text-slate-300 text-base sm:text-lg max-w-xl leading-relaxed font-light">
            Architecting high-performance{" "}
            <strong className="text-cyan-300 font-semibold">Flutter Mobile Apps</strong> live on
            Google Play Store and interactive{" "}
            <strong className="text-purple-300 font-semibold">React.js Web Platforms</strong>.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 mt-8">
            <a
              href="#projects"
              className="group px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-600 text-black font-display font-bold text-sm uppercase tracking-wider shadow-xl shadow-cyan-500/25 hover:brightness-110 transition flex items-center gap-2"
            >
              Launch Quests
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition" />
            </a>

            <a
              href={personalInfo.resumePdf}
              download="Tejura_Rahul_Resume.pdf"
              className="px-5 py-3.5 rounded-xl bg-white/5 border border-cyan-400/35 text-cyan-300 hover:bg-cyan-400/10 font-semibold text-sm transition flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              Download CV
            </a>

            <a
              href={personalInfo.resumeHtml}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-3.5 rounded-xl text-slate-300 hover:text-white font-medium text-sm transition flex items-center gap-1.5"
            >
              Preview CV <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* HUD Stat Counters */}
          <div className="grid grid-cols-3 gap-4 mt-10 pt-7 border-t border-cyan-500/20">
            <div>
              <span className="font-display text-2xl sm:text-3xl font-bold text-cyan-400 block">
                08
              </span>
              <span className="text-[11px] font-mono-code text-slate-400 uppercase">
                Play Store Apps
              </span>
            </div>
            <div>
              <span className="font-display text-2xl sm:text-3xl font-bold text-purple-400 block">
                6 MO
              </span>
              <span className="text-[11px] font-mono-code text-slate-400 uppercase">
                React Internship
              </span>
            </div>
            <div>
              <span className="font-display text-2xl sm:text-3xl font-bold text-emerald-400 block">
                12+
              </span>
              <span className="text-[11px] font-mono-code text-slate-400 uppercase">
                Live Missions
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: 3D Gamified Mission Console */}
        <div className="lg:col-span-6">
          <TiltCard maxTilt={5}>
            <div className="hud-card rounded-3xl overflow-hidden border border-cyan-400/30">
              {/* Console Top Bar */}
              <div className="px-4 py-3 bg-black/50 border-b border-cyan-500/20 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setActiveTab("flutter")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono-code font-semibold flex items-center gap-1.5 transition ${
                      activeTab === "flutter"
                        ? "bg-cyan-400 text-black shadow-md shadow-cyan-500/25"
                        : "text-slate-300 hover:text-cyan-300 hover:bg-white/5"
                    }`}
                  >
                    <Smartphone className="w-3.5 h-3.5" />
                    PLAY_STORE
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab("react")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono-code font-semibold flex items-center gap-1.5 transition ${
                      activeTab === "react"
                        ? "bg-purple-500 text-white shadow-md shadow-purple-500/25"
                        : "text-slate-300 hover:text-purple-300 hover:bg-white/5"
                    }`}
                  >
                    <Globe className="w-3.5 h-3.5" />
                    REACT_WEB
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab("profile")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono-code font-semibold flex items-center gap-1.5 transition ${
                      activeTab === "profile"
                        ? "bg-emerald-400 text-black shadow-md shadow-emerald-500/25"
                        : "text-slate-300 hover:text-emerald-300 hover:bg-white/5"
                    }`}
                  >
                    <Terminal className="w-3.5 h-3.5" />
                    PLAYER.JSON
                  </button>
                </div>

                <span className="text-[10px] font-mono-code text-cyan-400/80 hidden sm:inline">
                  HUD_CONSOLE.v3
                </span>
              </div>

              {/* Console Body */}
              <div className="p-5 sm:p-6 min-h-[310px] flex flex-col justify-between">
                {activeTab === "flutter" && (
                  <div className="space-y-2.5 animate-fadeIn">
                    <div className="flex justify-between items-center text-[11px] font-mono-code text-cyan-400 mb-1">
                      <span>ACTIVE_ANDROID_DEPLOYMENTS</span>
                      <span>[{flutterApps.length} LIVE]</span>
                    </div>
                    <div className="space-y-2.5 max-h-[250px] overflow-y-auto pr-1">
                      {flutterApps.map((app) => (
                        <a
                          key={app.id}
                          href={app.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between gap-4 p-3 rounded-2xl bg-black/40 border border-white/10 hover:border-cyan-400/60 transition group"
                        >
                          <div className="min-w-0">
                            <h3 className="text-sm font-bold text-white group-hover:text-cyan-300 transition truncate">
                              {app.title}
                            </h3>
                            <p className="text-xs font-mono-code text-slate-400 truncate mt-0.5">
                              {app.tags.slice(0, 3).join(" • ")}
                            </p>
                          </div>
                          <span className="px-2.5 py-1 rounded-lg bg-cyan-500/15 border border-cyan-400/30 text-[11px] font-mono-code font-semibold text-cyan-300 flex items-center gap-1 flex-shrink-0">
                            LAUNCH <ArrowUpRight className="w-3 h-3" />
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === "react" && (
                  <div className="space-y-2.5 animate-fadeIn">
                    <div className="flex justify-between items-center text-[11px] font-mono-code text-purple-400 mb-1">
                      <span>WEB_PORTAL_DEPLOYMENTS</span>
                      <span>[{reactApps.length} LIVE]</span>
                    </div>
                    <div className="space-y-2.5 max-h-[250px] overflow-y-auto pr-1">
                      {reactApps.map((app) => (
                        <a
                          key={app.id}
                          href={app.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between gap-4 p-3 rounded-2xl bg-black/40 border border-white/10 hover:border-purple-400/60 transition group"
                        >
                          <div className="min-w-0">
                            <h3 className="text-sm font-bold text-white group-hover:text-purple-300 transition truncate">
                              {app.title}
                            </h3>
                            <p className="text-xs font-mono-code text-slate-400 truncate mt-0.5">
                              {app.tags.slice(0, 3).join(" • ")}
                            </p>
                          </div>
                          <span className="px-2.5 py-1 rounded-lg bg-purple-500/15 border border-purple-400/30 text-[11px] font-mono-code font-semibold text-purple-300 flex items-center gap-1 flex-shrink-0">
                            OPEN <ArrowUpRight className="w-3 h-3" />
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === "profile" && (
                  <pre className="p-4 rounded-2xl bg-black/55 border border-emerald-400/25 text-xs sm:text-sm font-mono-code text-emerald-300 overflow-x-auto leading-relaxed animate-fadeIn">
{`{
  "player": "Tejura Rahul",
  "class": "Flutter & React Engineer",
  "base": "Rajkot, Gujarat, India",
  "guild": "Applified (6 Mo Intern)",
  "playStoreQuests": 8,
  "arsenal": [
    "Flutter", "Dart", "React.js",
    "Firebase", "SQLite", "Tailwind"
  ],
  "status": "READY_FOR_HIRE"
}`}
                  </pre>
                )}

                <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono-code">
                  <span className="text-slate-400 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    Verified Production Builds
                  </span>
                  <a href="#contact" className="text-cyan-400 hover:underline font-bold">
                    INIT_COMMS →
                  </a>
                </div>
              </div>
            </div>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}
