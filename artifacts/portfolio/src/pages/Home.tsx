import React from 'react';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { Experience } from '../components/Experience';
import { Awards } from '../components/Awards';
import { Education } from '../components/Education';
import { Projects } from '../components/Projects';
import { Volunteering } from '../components/Volunteering';
import { Contact } from '../components/Contact';

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Navbar />
      <main>
        <Hero />
        <Experience />
        <Awards />
        <Education />
        <Projects />
        <Volunteering />
        <Contact />
      </main>
    </div>
  );
}
