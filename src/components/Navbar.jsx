import { useState, useEffect } from "react";
import { Menu, X, Terminal, Zap } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";
import { personalInfo } from "../data/portfolioData";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "ABOUT", href: "#about" },
    { name: "EXPERIENCE", href: "#experience" },
    { name: "SKILLS", href: "#skills" },
    { name: "PROJECTS", href: "#projects" },
    { name: "CERTIFICATES", href: "#certificates" },
    { name: "CONTACT", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "py-3 bg-[#040610]/90 backdrop-blur-xl border-b border-cyan-500/25 shadow-lg shadow-cyan-500/10"
          : "py-4 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10 flex justify-between items-center">
        <a href="#home" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-purple-600 p-[1.5px] shadow-lg shadow-cyan-500/25 group-hover:scale-105 transition">
            <div className="w-full h-full bg-[#060918] rounded-[10px] flex items-center justify-center">
              <Terminal className="w-5 h-5 text-cyan-400" />
            </div>
          </div>
          <div>
            <span className="font-display font-bold text-white tracking-wider text-base sm:text-lg block leading-none">
              TEJURA<span className="text-cyan-400 neon-text-cyan">.RAHUL</span>
            </span>
            <span className="text-[10px] font-mono-code text-emerald-400 flex items-center gap-1 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              SYS_ONLINE
            </span>
          </div>
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-1 bg-[#0b1022]/80 border border-cyan-500/20 rounded-xl px-3 py-1.5 backdrop-blur-md"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="px-3 py-1.5 text-xs font-mono-code font-semibold text-slate-300 hover:text-cyan-300 hover:bg-cyan-500/10 rounded-lg transition"
            >
              {link.name}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-2.5">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="p-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-400/50 text-slate-300 hover:text-cyan-400 transition"
          >
            <GithubIcon className="w-4 h-4" />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="p-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-400/50 text-slate-300 hover:text-cyan-400 transition"
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-display font-bold text-xs tracking-wider uppercase shadow-lg shadow-cyan-500/25 hover:brightness-110 transition"
          >
            <Zap className="w-3.5 h-3.5" />
            Hire_Me
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileMenuOpen}
          className="lg:hidden p-2.5 rounded-xl bg-white/5 border border-cyan-500/30 text-cyan-400"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#070b1a]/95 border-b border-cyan-500/25 backdrop-blur-2xl px-6 py-5 animate-fadeIn">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 text-sm font-mono-code font-semibold text-slate-200 hover:text-cyan-400 hover:bg-cyan-500/10 rounded-xl transition"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 w-full text-center py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-display font-bold text-sm uppercase"
            >
              Start_Mission
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
