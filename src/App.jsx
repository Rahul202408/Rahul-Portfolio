import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Certificates from "./components/Certificates";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#090d1a] text-slate-100 overflow-x-hidden">
      {/* Soft multi-color ambient glows */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-36 left-1/4 w-[480px] h-[480px] rounded-full bg-cyan-500/12 blur-[140px] animate-float-slow" />
        <div className="absolute top-20 right-1/5 w-[420px] h-[420px] rounded-full bg-purple-500/12 blur-[140px] animate-float-slow" />
        <div className="absolute bottom-10 left-10 w-[360px] h-[360px] rounded-full bg-rose-500/10 blur-[140px]" />
        <div className="absolute bottom-1/3 right-10 w-[340px] h-[340px] rounded-full bg-emerald-500/10 blur-[140px]" />
      </div>

      <Navbar />

      <main className="relative z-10">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Certificates />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
