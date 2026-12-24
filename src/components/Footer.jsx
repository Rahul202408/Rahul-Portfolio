import { ArrowUp, Terminal } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative z-10 py-8 px-5 md:px-10 border-t border-cyan-500/15 bg-[#040610]">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center text-cyan-400">
            <Terminal className="w-4 h-4" />
          </div>
          <span className="font-display font-bold text-white text-sm tracking-wider">
            TEJURA<span className="text-cyan-400">.RAHUL</span>
          </span>
        </div>

        <p className="text-slate-400 text-xs font-mono-code text-center">
          © {new Date().getFullYear()} Tejura Rahul // Flutter &amp; React Engineer
        </p>

        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll back to top"
          className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-cyan-400 hover:border-cyan-400 transition"
          title="Back to Top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      </div>
    </footer>
  );
}
