import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";
import { personalInfo } from "../data/portfolioData";

const navLinks = [
  { name: "About", href: "#about", id: "about" },
  { name: "Experience", href: "#experience", id: "experience" },
  { name: "Skills", href: "#skills", id: "skills" },
  { name: "Projects", href: "#projects", id: "projects" },
  { name: "Certificates", href: "#certificates", id: "certificates" },
  { name: "Contact", href: "#contact", id: "contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      setScrollProgress(Math.min(100, Math.max(0, (y / maxScroll) * 100)));
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.getElementById(l.id))
      .filter(Boolean);
    if (!sections.length || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 ${
        scrolled
          ? "bg-[#090d1a]/90 backdrop-blur-lg border-b border-slate-800/80 shadow-lg shadow-slate-950/35"
          : "bg-[#090d1a]/65 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex justify-between items-center">
        <a href="#home" className="flex items-center gap-2.5 group">
          <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 via-violet-500 to-rose-500 text-white font-heading font-extrabold text-sm flex items-center justify-center shadow-md shadow-violet-500/25 group-hover:scale-105 transition-transform">
            {personalInfo.shortName}
          </span>
          <span className="font-heading font-bold text-white tracking-tight text-base sm:text-lg">
            {personalInfo.name}
          </span>
        </a>

        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.name}
                href={link.href}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-white/10 text-cyan-300"
                    : "text-slate-300 hover:text-white hover:bg-white/5"
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="p-2 rounded-lg text-slate-400 hover:text-cyan-300 hover:bg-cyan-500/10 transition-colors"
          >
            <GithubIcon className="w-4 h-4" />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="p-2 rounded-lg text-slate-400 hover:text-violet-300 hover:bg-violet-500/10 transition-colors"
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>
          <a
            href="#contact"
            className="ml-1 px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 text-white text-sm font-semibold hover:brightness-110 transition shadow-md shadow-blue-500/20"
          >
            Contact Me
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileMenuOpen}
          className="md:hidden p-2 rounded-lg border border-slate-700/80 text-slate-200 hover:bg-slate-800/70 transition-colors"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Subtle Scroll Progress Line */}
      <div aria-hidden="true" className="h-[2px] w-full bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-cyan-400 via-violet-500 to-rose-500 transition-[width] duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0e1428] border-b border-slate-800 px-5 py-4 animate-fadeIn">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                  activeSection === link.id
                    ? "bg-white/10 text-cyan-300"
                    : "text-slate-200 hover:text-cyan-300 hover:bg-white/5"
                }`}
              >
                {link.name}
              </a>
            ))}
            <div className="flex items-center gap-2 pt-2 mt-1 border-t border-slate-800">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2 rounded-lg bg-white/5 text-slate-200 text-xs font-medium flex items-center justify-center gap-1.5"
              >
                <GithubIcon className="w-3.5 h-3.5 text-cyan-400" /> GitHub
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2 rounded-lg bg-white/5 text-slate-200 text-xs font-medium flex items-center justify-center gap-1.5"
              >
                <LinkedinIcon className="w-3.5 h-3.5 text-violet-400" /> LinkedIn
              </a>
            </div>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 py-2.5 text-center rounded-lg bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 text-white text-sm font-semibold hover:brightness-110 transition"
            >
              Contact Me
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
