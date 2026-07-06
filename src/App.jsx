import { lazy, Suspense, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Agentation } from "agentation";
import { AnimatePresence } from "framer-motion";
import { useLenis } from "./hooks/useLenis";
import ScrollProgress from "./components/layout/ScrollProgress";
import Navbar from "./components/layout/CardNav";
import Footer from "./components/layout/Footer";
import MouseGlow from "./components/effects/MouseGlow";
import ClickSpark from "./components/effects/ClickSpark";
import SplashScreen from "./components/splash/SplashScreen";
import Hero from "./components/sections/Hero";

const About = lazy(() => import("./components/sections/About"));
const Skills = lazy(() => import("./components/sections/Skills"));
const Projects = lazy(() => import("./components/sections/Projects"));
const Achievements = lazy(() => import("./components/sections/Achievements"));
const Certifications = lazy(() => import("./components/sections/Certifications"));
const Resume = lazy(() => import("./components/sections/Resume"));
const Contact = lazy(() => import("./components/sections/Contact"));

function SectionLoader() {
  return <div className="py-24" aria-hidden="true" />;
}

function HomePage() {
  useLenis();
  return (
    <>
      <ScrollProgress />
      <MouseGlow />
      <Navbar />
      {import.meta.env.DEV && <Agentation />}
      <ClickSpark sparkColor="#7C3AED" sparkSize={8} sparkRadius={20} sparkCount={6} duration={500}>
      <main>
        <Hero />
        <Suspense fallback={<SectionLoader />}>
          <About />
          <Skills />
          <Projects />
          <Achievements />
          <Certifications />
          <Resume />
          <Contact />
        </Suspense>
      </main>
      </ClickSpark>
      <Footer />
    </>
  );
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <BrowserRouter>
      <AnimatePresence>
        {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
      </AnimatePresence>
      <Routes>
        <Route path="/" element={<HomePage />} />
      </Routes>
    </BrowserRouter>
  );
}
