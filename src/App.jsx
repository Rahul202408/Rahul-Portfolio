import { lazy, Suspense } from "react";
import ScrollProgress from "./components/ScrollProgress";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Certificates from "./components/Certificates";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const ThreeBackground = lazy(() => import("./components/ThreeBackground"));

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#040610] text-slate-100">
      <ScrollProgress />

      {/* Interactive 3D Crystalline Glacial World */}
      <Suspense fallback={null}>
        <ThreeBackground />
      </Suspense>

      {/* Subtle Cyber Grid Overlay */}
      <div
        aria-hidden="true"
        className="fixed inset-0 bg-cyber-grid pointer-events-none z-0"
      />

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
