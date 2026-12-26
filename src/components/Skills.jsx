import { Database, Globe, Smartphone, Wrench } from "lucide-react";
import FadeIn from "./FadeIn";
import LogoLoop from "./LogoLoop";
import { skillCategories } from "../data/portfolioData";

const categoryMeta = {
  Mobile: {
    icon: Smartphone,
    accent: "text-cyan-300 bg-cyan-500/15",
    badge: "bg-cyan-500/15 text-cyan-300 border-cyan-400/25",
    topBar: "from-cyan-400 to-blue-500",
  },
  Frontend: {
    icon: Globe,
    accent: "text-violet-300 bg-violet-500/15",
    badge: "bg-violet-500/15 text-violet-300 border-violet-400/25",
    topBar: "from-violet-400 to-fuchsia-500",
  },
  "Backend & Data": {
    icon: Database,
    accent: "text-emerald-300 bg-emerald-500/15",
    badge: "bg-emerald-500/15 text-emerald-300 border-emerald-400/25",
    topBar: "from-emerald-400 to-teal-500",
  },
  "Tools & Workflow": {
    icon: Wrench,
    accent: "text-amber-300 bg-amber-500/15",
    badge: "bg-amber-500/15 text-amber-300 border-amber-400/25",
    topBar: "from-amber-400 to-rose-500",
  },
};

const techLogos = [
  {
    title: "Flutter",
    hoverColor: "#38bdf8",
    node: (
      <svg viewBox="0 0 24 24" className="w-[1em] h-[1em] text-sky-400" fill="currentColor">
        <path d="M14.314 0L2.3 12 6 15.7 21.684.013h-7.357zm.014 11.072L7.857 17.53l6.47 6.47H21.7l-6.46-6.468 6.46-6.46h-7.37z" />
      </svg>
    ),
  },
  {
    title: "Dart",
    hoverColor: "#60a5fa",
    node: (
      <svg viewBox="0 0 24 24" className="w-[1em] h-[1em] text-blue-400" fill="currentColor">
        <path d="M4.105 4.105S9.158 1.58 11.684.316a3.08 3.08 0 0 1 1.481-.315c.766.047 1.677.788 1.677.788L24 9.948v9.789h-4.263V24H9.789l-9-9C.303 14.5 0 13.795 0 13.105c0-.319.18-.818.316-1.105l3.789-7.895zm.679.679v11.787c.002.543.021 1.024.498 1.508L10.204 23h8.533v-4.263L4.784 4.784zm12.055-.678c-.899-.896-1.809-1.78-2.74-2.643-.302-.267-.567-.468-1.07-.462-.37.014-.87.195-.87.195L6.341 4.105h10.498z" />
      </svg>
    ),
  },
  {
    title: "React",
    hoverColor: "#22d3ee",
    node: (
      <svg viewBox="0 0 24 24" className="w-[1em] h-[1em] text-cyan-400" fill="currentColor">
        <path d="M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365 3.043-.942 5.013-2.444 5.013-4.028 0-1.59-1.99-3.096-5.043-4.03.704-3.113.39-5.588-.988-6.38-.32-.184-.69-.275-1.102-.275zm-.011 1.464c.23 0 .436.046.612.147.82.473 1.078 2.416.517 4.983a23.096 23.096 0 0 0-2.695-.611 23.56 23.56 0 0 0-1.716-2.495c1.318-1.203 2.556-2.024 3.282-2.024zm-9.73.02c.726 0 1.964.812 3.282 2.008a23.56 23.56 0 0 0-1.716 2.51 23.1 23.1 0 0 0-2.696.612c-.562-2.553-.306-4.496.517-4.97.175-.102.382-.16.613-.16zm4.89 3.058c.674.682 1.345 1.472 1.98 2.345a25.252 25.252 0 0 0-3.959 0 24.94 24.94 0 0 0 1.98-2.345zM4.763 9.21c-.163.84-.258 1.71-.282 2.587-.004.14-.004.28-.004.416a24.3 24.3 0 0 0 .286 2.587c-1.992-.722-3.32-1.766-3.32-2.796 0-1.028 1.33-2.07 3.32-2.794zm14.47 0c1.992.724 3.32 1.766 3.32 2.794 0 1.03-1.328 2.074-3.32 2.796.192-.855.286-1.724.286-2.587 0-.135 0-.275-.004-.416a24.29 24.29 0 0 0-.282-2.587zM12 9.406c.96 0 1.888.06 2.77.17a23.09 23.09 0 0 1 1.43 2.428 23.09 23.09 0 0 1-1.43 2.428 23.09 23.09 0 0 1-5.54 0A23.09 23.09 0 0 1 7.8 12.004a23.09 23.09 0 0 1 1.43-2.428 23.09 23.09 0 0 1 2.77-.17zm-1.98 6.404a25.252 25.252 0 0 0 3.96 0 24.94 24.94 0 0 0-1.98 2.345 24.94 24.94 0 0 0-1.98-2.345zm-3.093.837c.315.862.7 1.71 1.152 2.523-1.318 1.203-2.556 2.024-3.282 2.024-.23 0-.436-.046-.612-.147-.82-.473-1.078-2.416-.517-4.983a23.1 23.1 0 0 0 2.696.612zm9.73 0a23.1 23.1 0 0 0 2.696-.612c.562 2.553.306 4.496-.517 4.97-.175.102-.382.16-.613.16-.726 0-1.964-.812-3.282-2.008a23.56 23.56 0 0 0 1.716-2.51z" />
      </svg>
    ),
  },
  {
    title: "JavaScript",
    hoverColor: "#facc15",
    node: (
      <svg viewBox="0 0 24 24" className="w-[1em] h-[1em] text-yellow-400" fill="currentColor">
        <path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z" />
      </svg>
    ),
  },
  {
    title: "Tailwind CSS",
    hoverColor: "#38bdf8",
    node: (
      <svg viewBox="0 0 24 24" className="w-[1em] h-[1em] text-sky-400" fill="currentColor">
        <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" />
      </svg>
    ),
  },
  {
    title: "Firebase",
    hoverColor: "#fbbf24",
    node: (
      <svg viewBox="0 0 24 24" className="w-[1em] h-[1em] text-amber-400" fill="currentColor">
        <path d="M3.89 15.672L6.255.461A.542.542 0 0 1 7.27.288l2.543 4.771zm16.794 3.692l-2.25-14a.54.54 0 0 0-.919-.295L3.316 19.365l7.856 4.427a1.621 1.621 0 0 0 1.588 0zM14.3 7.147l-1.82-3.482a.542.542 0 0 0-.96 0L3.53 17.984z" />
      </svg>
    ),
  },
  {
    title: "MongoDB",
    hoverColor: "#34d399",
    node: (
      <svg viewBox="0 0 24 24" className="w-[1em] h-[1em] text-emerald-400" fill="currentColor">
        <path d="M17.193 9.555c-1.264-5.58-4.252-7.414-4.573-8.115-.28-.394-.53-.954-.735-1.44-.036.495-.055.685-.523 1.184-.723.566-4.438 3.682-4.74 10.02-.282 5.912 4.27 9.435 4.888 9.884l.07.05A73.49 73.49 0 0 1 11.91 24h.481c.114-1.032.284-2.056.51-3.07.417-.296.604-.463.85-.693a11.342 11.342 0 0 0 3.639-8.464c.01-.814-.103-1.662-.197-2.218zm-5.336 8.195s0-8.291.275-8.29c.213 0 .49 10.695.49 10.695-.381-.045-.765-1.76-.765-2.405z" />
      </svg>
    ),
  },
  {
    title: "GitHub",
    hoverColor: "#e2e8f0",
    node: (
      <svg viewBox="0 0 24 24" className="w-[1em] h-[1em] text-slate-200" fill="currentColor">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
      </svg>
    ),
  },
  {
    title: "Figma",
    hoverColor: "#fb7185",
    node: (
      <svg viewBox="0 0 24 24" className="w-[1em] h-[1em] text-rose-400" fill="currentColor">
        <path d="M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.02 3.019 3.02h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h3.117V8.981H8.148zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.047 4.539-4.563 4.539zm-.024-7.51a3.023 3.023 0 0 0-3.019 3.019c0 1.665 1.365 3.019 3.044 3.019 1.705 0 3.093-1.376 3.093-3.068v-2.97H8.148zm7.704 0h-.098c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h.098c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.49-4.49 4.49zm-.097-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h.098c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-.098z" />
      </svg>
    ),
  },
  {
    title: "Android",
    hoverColor: "#4ade80",
    node: (
      <svg viewBox="0 0 24 24" className="w-[1em] h-[1em] text-green-400" fill="currentColor">
        <path d="M17.523 15.3414c-.5511 0-.9993-.4486-.9993-.9997s.4483-.9993.9993-.9993c.5511 0 .9993.4483.9993.9993.0001.5511-.4482.9997-.9993.9997m-11.046 0c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.5511 0 .9993.4483.9993.9993 0 .5511-.4483.9997-.9993.9997m11.4045-6.02l1.9973-3.4592a.416.416 0 00-.1521-.5676.416.416 0 00-.5676.1521l-2.0223 3.503C15.5902 8.2439 13.8533 7.8508 12 7.8508s-3.5902.3931-5.1367 1.0989L4.841 5.4467a.4161.4161 0 00-.5677-.1521.4157.4157 0 00-.1521.5676l1.9973 3.4592C2.6889 11.1867.3432 14.6589 0 18.761h24c-.3435-4.1021-2.6892-7.5743-6.1185-9.4396" />
      </svg>
    ),
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-5 sm:px-8 border-t border-slate-800/80">
      <div className="max-w-6xl mx-auto">
        <FadeIn variant="heading" className="mb-8">
          <span className="text-xs font-semibold uppercase tracking-wider text-violet-400 block mb-2">
            Tech Stack
          </span>
          <h2 className="font-heading text-3xl font-bold text-white">
            Skills &amp;{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-violet-400 to-emerald-400 text-gradient-animate">
              Tools
            </span>
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-400">
            Technologies I use in production to ship mobile and web applications.
          </p>
        </FadeIn>

        {/* Interactive Tech Logo Loop */}
        <FadeIn delay={60} className="mb-10">
          <div className="rounded-2xl bg-slate-950/50 border border-slate-800/80 py-4 px-2">
            <LogoLoop
              logos={techLogos}
              speed={70}
              direction="left"
              logoHeight={28}
              gap={44}
              hoverSpeed={0}
              scaleOnHover
              fadeOut
              labels="inline"
              draggable
              ariaLabel="Technology stack logos"
              className="text-slate-200"
            />
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-6">
          {skillCategories.map((category, idx) => {
            const meta = categoryMeta[category.name] || categoryMeta.Mobile;
            const Icon = meta.icon;

            return (
              <FadeIn key={category.name} delay={idx * 80} className="h-full">
                <div className="surface-card rounded-2xl overflow-hidden h-full">
                  <div className={`h-1 w-full bg-gradient-to-r ${meta.topBar}`} />
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-5 pb-3 border-b border-slate-800">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center ${meta.accent}`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="font-heading text-lg font-bold text-white">
                        {category.name}
                      </h3>
                    </div>

                    <div className="space-y-4">
                      {category.items.map((skill) => (
                        <div key={skill.name}>
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="font-semibold text-slate-100 text-sm">
                              {skill.name}
                            </span>
                            <span
                              className={`px-2.5 py-0.5 rounded-md border text-[11px] font-medium whitespace-nowrap ${meta.badge}`}
                            >
                              {skill.badge}
                            </span>
                          </div>
                          <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                            {skill.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
