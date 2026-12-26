import { lazy, Suspense, useState } from "react";
import {
  ArrowRight,
  Award,
  Briefcase,
  Download,
  ExternalLink,
  Globe,
  MapPin,
  Smartphone,
} from "lucide-react";
import FadeIn from "./FadeIn";
import StarBorder from "./StarBorder";
import { certificates, personalInfo, projects } from "../data/portfolioData";

const CrystalizedBall = lazy(() => import("./CrystalizedBall"));
const ElectricBorder = lazy(() => import("./ElectricBorder"));

const orbPresets = [
  { id: "nebula", label: "Nebula", dot: "bg-violet-400" },
  { id: "plasma", label: "Plasma", dot: "bg-fuchsia-400" },
  { id: "aurora", label: "Aurora", dot: "bg-emerald-400" },
  { id: "solar", label: "Solar", dot: "bg-amber-400" },
];

export default function Hero() {
  const [orbPreset, setOrbPreset] = useState("nebula");

  const flutterApps = projects.filter((p) => p.category === "Flutter");
  const reactApps = projects.filter((p) => p.category === "React");

  const statCards = [
    {
      label: "Play Store Apps",
      value: flutterApps.length,
      icon: Smartphone,
      electricColor: "#22d3ee",
      cardClass: "bg-cyan-500/10 border-cyan-400/20",
      iconClass: "text-cyan-300",
      labelClass: "text-cyan-200/80",
    },
    {
      label: "Internship",
      value: "6 Mo",
      icon: Briefcase,
      electricColor: "#fbbf24",
      cardClass: "bg-amber-500/10 border-amber-400/20",
      iconClass: "text-amber-300",
      labelClass: "text-amber-200/80",
    },
    {
      label: "Web Apps",
      value: reactApps.length,
      icon: Globe,
      electricColor: "#a78bfa",
      cardClass: "bg-violet-500/10 border-violet-400/20",
      iconClass: "text-violet-300",
      labelClass: "text-violet-200/80",
    },
    {
      label: "Certificates",
      value: certificates.length,
      icon: Award,
      electricColor: "#34d399",
      cardClass: "bg-emerald-500/10 border-emerald-400/20",
      iconClass: "text-emerald-300",
      labelClass: "text-emerald-200/80",
    },
  ];

  return (
    <section id="home" className="pt-10 sm:pt-16 pb-20 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Left Intro */}
        <FadeIn className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-emerald-500/15 to-cyan-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-medium mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            {personalInfo.availability}
          </div>

          <p className="text-sm font-semibold text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-rose-400 to-violet-400 text-gradient-animate animate-hero-text mb-2">
            {personalInfo.role}
          </p>

          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.08]">
            <span className="inline-block animate-hero-text">Hi, I&apos;m</span>{" "}
            <span className="relative inline-block animate-hero-text-delay">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-violet-400 to-rose-400 text-gradient-animate">
                {personalInfo.name}
              </span>
              <span
                aria-hidden="true"
                className="block h-1 mt-1.5 rounded-full bg-gradient-to-r from-cyan-400 via-violet-500 to-rose-500 animate-underline-sweep"
              />
            </span>
          </h1>

          <p className="mt-5 text-slate-300 text-base sm:text-lg max-w-xl leading-relaxed">
            {personalInfo.tagline}
          </p>

          <div className="flex flex-wrap items-center gap-3 mt-8">
            <a
              href="#projects"
              className="px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 text-white text-sm font-semibold hover:brightness-110 transition inline-flex items-center gap-2 shadow-lg shadow-violet-500/20"
            >
              View Projects
              <ArrowRight className="w-4 h-4" />
            </a>

            <StarBorder
              as="a"
              href={personalInfo.resumePdf}
              download="Tejura_Rahul_Resume.pdf"
              color="#38bdf8"
              trailColor="#a78bfa"
              borderColor="rgba(167, 139, 250, 0.35)"
              backgroundColor="rgba(255, 255, 255, 0.05)"
              textColor="#f1f5f9"
              radius={12}
              thickness={1.25}
              duration={3.5}
              stars={2}
              sparkle
              className="!px-5 !py-3 text-sm font-medium hover:brightness-110 transition"
            >
              <Download className="w-4 h-4 text-cyan-400" />
              Download Resume
            </StarBorder>

            <a
              href={personalInfo.resumeHtml}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-3 rounded-xl text-slate-300 hover:text-amber-300 text-sm font-medium transition inline-flex items-center gap-1.5"
            >
              Preview CV
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 mt-9">
            {statCards.map((stat) => {
              const Icon = stat.icon;
              const content = (
                <div className={`p-3 rounded-xl border h-full ${stat.cardClass}`}>
                  <Icon className={`w-4 h-4 mb-1 ${stat.iconClass}`} />
                  <span className="font-heading text-xl font-bold text-white block">
                    {stat.value}
                  </span>
                  <span className={`text-[11px] ${stat.labelClass}`}>{stat.label}</span>
                </div>
              );

              return (
                <Suspense key={stat.label} fallback={content}>
                  <ElectricBorder
                    color={stat.electricColor}
                    borderRadius={12}
                    strands={2}
                    thickness={1.15}
                    glow={0.55}
                    chaos={0.45}
                    arcs={0.7}
                  >
                    {content}
                  </ElectricBorder>
                </Suspense>
              );
            })}
          </div>

          <div className="mt-7 pt-5 border-t border-slate-800/80 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-rose-400" />
              {personalInfo.location}
            </span>
            <span className="text-slate-600">•</span>
            <span className="text-slate-400">{personalInfo.education}</span>
          </div>
        </FadeIn>

        {/* Right Interactive Crystalized Ball */}
        <FadeIn delay={140} className="lg:col-span-6">
          <div className="relative flex flex-col items-center">
            <div className="relative w-full h-[360px] sm:h-[440px] lg:h-[490px]">
              <Suspense fallback={null}>
                <CrystalizedBall
                  preset={orbPreset}
                  size={0.84}
                  particleCount={14000}
                  interactive={true}
                  hoverStrength={0.75}
                />
              </Suspense>
            </div>

            {/* Subtle color preset switcher */}
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 backdrop-blur-md">
              {orbPresets.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setOrbPreset(item.id)}
                  aria-label={`Switch orb style to ${item.label}`}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-medium inline-flex items-center gap-1.5 transition ${
                    orbPreset === item.id
                      ? "bg-white/10 text-white"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${item.dot}`} />
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
