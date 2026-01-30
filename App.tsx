
import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { Services } from './components/Services';
import { ExperienceSection } from './components/ExperienceSection';
import { Certifications } from './components/Certifications';
import { Achievements } from './components/Achievements';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const sections = ['home', 'work', 'service', 'experience', 'certs', 'achievements', 'contact'];
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop - 200 && scrollPosition < offsetTop + offsetHeight - 200) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white selection:bg-black selection:text-white">
      
      <Navbar activeSection={activeSection} />

      <main className="relative">
        <section id="home" className="min-h-screen">
          <Hero />
        </section>

        <section id="work">
          <Projects />
        </section>

        <section id="service">
          <Services />
        </section>

        <section id="experience">
          <ExperienceSection />
        </section>

        <section id="certs">
          <Certifications />
        </section>

        <section id="achievements">
          <Achievements />
        </section>

        <section id="contact" className="px-8 md:px-12 pb-12">
          <Footer />
        </section>
      </main>

      {/* Progress Indicator */}
      <div className="fixed right-12 top-0 h-full w-[1px] bg-zinc-100 z-0 pointer-events-none hidden lg:block">
        <div 
          className="bg-zinc-900 transition-all duration-300" 
          style={{ 
            height: `${(typeof window !== 'undefined' ? (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100 : 0)}%`,
            width: '100%'
          }} 
        />
      </div>
    </div>
  );
};

export default App;
