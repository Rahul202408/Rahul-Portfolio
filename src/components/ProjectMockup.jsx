import { Smartphone, Globe, Search, ShoppingBag, Compass, Sparkles } from "lucide-react";

export default function ProjectMockup({ project }) {
  if (project.image) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#0b132b] via-[#070b1a] to-[#040610] flex items-center justify-center p-4 relative overflow-hidden">
        <div className="absolute w-32 h-32 rounded-full bg-cyan-500/15 blur-2xl pointer-events-none" />
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="relative z-10 w-28 h-28 rounded-2xl object-cover shadow-2xl border border-white/15 group-hover:scale-110 transition duration-500"
        />
      </div>
    );
  }

  switch (project.id) {
    case 12:
      return (
        <div className="w-full h-full bg-gradient-to-br from-purple-600/25 via-cyan-500/15 to-[#060918] p-4 flex items-center justify-center">
          <div className="w-48 rounded-xl bg-[#090e21] border border-purple-400/35 shadow-lg p-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-bold text-white flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-cyan-400" /> ClipCraft AI
              </span>
              <span className="px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 text-[8px] font-mono-code">
                9:16 REEL
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-10 h-14 rounded-lg bg-gradient-to-b from-purple-500/30 to-cyan-500/30 border border-white/15 flex items-center justify-center text-[8px] font-mono-code text-white">
                AI
              </div>
              <div className="flex-1 space-y-1.5">
                <div className="h-1.5 w-full rounded bg-cyan-400/60" />
                <div className="h-1.5 w-4/5 rounded bg-purple-400/60" />
                <span className="inline-block text-[8px] font-mono-code text-emerald-400">
                  ✓ Auto-Captions Ready
                </span>
              </div>
            </div>
          </div>
        </div>
      );

    case 1:
      return (
        <div className="w-full h-full bg-gradient-to-br from-amber-500/20 via-orange-500/10 to-[#060918] p-4 flex items-center justify-center">
          <div className="w-36 rounded-2xl bg-[#090e21] border border-amber-400/30 shadow-lg p-3 text-center">
            <span className="text-[9px] font-mono-code uppercase tracking-wider text-amber-300 block">
              Daily Jaap
            </span>
            <div className="my-2 w-14 h-14 mx-auto rounded-full bg-gradient-to-tr from-orange-500 to-amber-400 text-black font-display font-bold text-lg flex items-center justify-center shadow-md shadow-amber-500/30">
              108
            </div>
            <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
              <div className="h-full w-4/5 rounded-full bg-amber-400" />
            </div>
          </div>
        </div>
      );

    case 2:
      return (
        <div className="w-full h-full bg-gradient-to-br from-emerald-500/20 via-cyan-500/10 to-[#060918] p-4 flex items-center justify-center">
          <div className="w-44 rounded-2xl bg-[#090e21] border border-emerald-400/30 shadow-lg p-3">
            <div className="flex justify-between items-center mb-2.5">
              <span className="text-[9px] font-mono-code text-slate-400">MONTHLY</span>
              <span className="text-xs font-bold text-emerald-400">₹12,450</span>
            </div>
            <div className="flex items-end gap-1.5 h-12 pt-1">
              {[40, 75, 55, 95, 65, 80, 50].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t-sm bg-emerald-400/85"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>
        </div>
      );

    case 3:
      return (
        <div className="w-full h-full bg-gradient-to-br from-purple-500/20 via-indigo-500/10 to-[#060918] p-4 flex items-center justify-center">
          <div className="w-44 rounded-2xl bg-[#090e21] border border-purple-400/30 shadow-lg p-3 text-center">
            <span className="text-[9px] font-mono-code text-purple-300 font-semibold block mb-2">
              LVL 04 • SCORE 920
            </span>
            <div className="flex justify-center gap-1 mb-2">
              {["F", "L", "U", "T", "T", "E", "R"].map((ch, idx) => (
                <span
                  key={idx}
                  className="w-4 h-5 rounded bg-purple-500/20 border border-purple-400/40 text-[10px] font-bold flex items-center justify-center text-white"
                >
                  {ch}
                </span>
              ))}
            </div>
            <span className="text-[9px] text-slate-400">Tap letters to spell</span>
          </div>
        </div>
      );

    case 4:
      return (
        <div className="w-full h-full bg-gradient-to-br from-cyan-500/20 via-sky-500/10 to-[#060918] p-4 flex items-center justify-center">
          <div className="w-48 rounded-xl bg-[#090e21] border border-cyan-400/30 shadow-lg overflow-hidden">
            <div className="px-2.5 py-1.5 border-b border-white/10 flex justify-between items-center">
              <span className="text-[9px] font-bold text-white">COMFY.</span>
              <ShoppingBag className="w-3 h-3 text-cyan-400" />
            </div>
            <div className="p-2.5 grid grid-cols-2 gap-2">
              <div className="h-12 rounded-lg bg-white/5 p-1.5 flex flex-col justify-end">
                <div className="h-1.5 w-8 rounded bg-slate-500/50" />
              </div>
              <div className="h-12 rounded-lg bg-cyan-500/15 border border-cyan-400/25 p-1.5 flex flex-col justify-end">
                <div className="h-1.5 w-10 rounded bg-cyan-400/70" />
              </div>
            </div>
          </div>
        </div>
      );

    case 5:
      return (
        <div className="w-full h-full bg-gradient-to-br from-sky-500/20 via-blue-500/10 to-[#060918] p-4 flex items-center justify-center">
          <div className="w-48 rounded-xl bg-[#090e21] border border-sky-400/30 shadow-lg p-3">
            <div className="flex items-center gap-2 mb-2">
              <Compass className="w-4 h-4 text-sky-400" />
              <span className="text-[10px] font-bold text-white">BACKROADS</span>
            </div>
            <div className="h-10 rounded-lg bg-gradient-to-r from-sky-500/25 to-cyan-500/20 p-2 flex items-center justify-between">
              <span className="text-[9px] font-semibold text-white">Explore Tours</span>
              <span className="px-1.5 py-0.5 rounded bg-sky-400 text-black text-[8px] font-bold">
                BOOK
              </span>
            </div>
          </div>
        </div>
      );

    case 6:
      return (
        <div className="w-full h-full bg-gradient-to-br from-emerald-500/15 via-purple-500/10 to-[#060918] p-4 flex items-center justify-center">
          <div className="w-48 rounded-xl bg-[#090e21] border border-emerald-400/30 shadow-lg p-2.5">
            <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-black/50 mb-2">
              <Search className="w-2.5 h-2.5 text-slate-400" />
              <span className="text-[9px] text-slate-400">Search photos...</span>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              <div className="h-9 rounded bg-cyan-500/25" />
              <div className="h-9 rounded bg-purple-500/25" />
              <div className="h-9 rounded bg-emerald-500/25" />
            </div>
          </div>
        </div>
      );

    default:
      return (
        <div className="w-full h-full bg-[#090e21] flex flex-col items-center justify-center p-4">
          <div className="w-11 h-11 rounded-xl bg-cyan-500/15 text-cyan-400 flex items-center justify-center mb-2">
            {project.category === "Flutter" ? (
              <Smartphone className="w-5 h-5" />
            ) : project.category === "React" ? (
              <Globe className="w-5 h-5" />
            ) : (
              <Sparkles className="w-5 h-5" />
            )}
          </div>
          <span className="text-[11px] font-mono-code text-slate-300">
            {project.status || project.category}
          </span>
        </div>
      );
  }
}
