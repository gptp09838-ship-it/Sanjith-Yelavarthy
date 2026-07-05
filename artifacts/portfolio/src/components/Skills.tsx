import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from './SectionHeader';

const skillCategories = [
  {
    title: "Core Technologies",
    skills: ["C++", "Java", "Python", "JavaScript", "HTML/CSS", "React"]
  },
  {
    title: "AI & Data Science",
    skills: ["Machine Learning", "Artificial Intelligence", "Retrieval-Augmented Generation (RAG)", "Quantitative Analytics"]
  },
  {
    title: "Engineering & Design",
    skills: ["Computer Simulations", "3D Modeling", "Animation", "Computer-Aided Design (CAD)", "Engineering Design", "Robotics"]
  },
  {
    title: "Other Competencies",
    skills: ["Web Design", "Mathematics", "Teaching", "Leadership"]
  }
];

export function Skills() {
  return (
    <section id="skills" className="py-24 relative bg-background">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,_var(--tw-gradient-stops))] from-primary/5 via-background/0 to-background/0"></div>
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <SectionHeader title="Skills & Tech" subtitle="Capabilities Matrix" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          {skillCategories.map((category, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="bg-card border border-card-border p-6 md:p-8 rounded-sm card-glow"
            >
              <h3 className="text-lg font-mono font-bold text-white uppercase tracking-wider mb-6 flex items-center gap-3">
                <span className="text-primary text-sm">0{idx + 1}.</span> {category.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, i) => (
                  <motion.div
                    key={skill}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="px-4 py-2 bg-background border border-border rounded-sm group hover:border-primary hover:shadow-[0_0_15px_rgba(0,240,255,0.2)] transition-all cursor-crosshair relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-primary/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                    <span className="relative z-10 text-sm font-sans text-gray-300 group-hover:text-white transition-colors">{skill}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
