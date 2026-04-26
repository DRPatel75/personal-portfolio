import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Education from './components/Education';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate a brief loading screen
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="bg-[var(--color-dark-bg)] min-h-screen flex items-center justify-center font-poppins">
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 border-4 border-slate-700 border-t-[var(--color-brand-blue)] rounded-full animate-spin"></div>
          <h2 className="text-white mt-6 text-2xl font-bold uppercase tracking-widest animate-pulse">
            Loading...
          </h2>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[var(--color-dark-bg)] min-h-screen text-slate-200 font-inter">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Education />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
