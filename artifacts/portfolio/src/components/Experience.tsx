import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from './SectionHeader';
import { Briefcase, MapPin, Calendar } from 'lucide-react';

const experiences = [
  { role: "Energy Summit Intern", company: "Constellation", date: "Jul 2026 – Present", location: "Baltimore MD, on-site" },
  { role: "Light Pollution Researcher", company: "Adler Planetarium", date: "Jul 2026 – Present", location: "Chicago IL, on-site" },
  { role: "Young Scholars Program – Math", company: "University of Illinois Chicago", date: "Jul 2026 – Present", location: "Chicago IL, on-site" },
  { role: "Industry PoC Presenter", company: "Mayer Brown (ODi Conference)", date: "Oct 2025", location: "Chicago IL, on-site" },
  { role: "AI/ML Student Developer", company: "Abbott", date: "Jul – Oct 2025", location: "Chicago IL, on-site" },
  { role: "iD Lab AI Camp", company: "DePaul iD Lab", date: "Jul – Aug 2025", location: "Chicago IL, on-site" },
  { role: "Discover Computing: Generative AI", company: "Discovery Partners Institute", date: "Jun 2025", location: "Chicago IL, on-site" },
];

export function Experience() {
  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeader title="Experience" subtitle="Professional & Academic Roles" />
        <div className="relative border-l border-primary/30 ml-4 md:ml-8 mt-12">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="mb-10 ml-8 md:ml-12 relative group"
            >
              <div className="absolute -left-[41px] md:-left-[57px] top-1.5 h-4 w-4 rounded-sm border border-primary bg-background group-hover:bg-primary group-hover:shadow-[0_0_15px_rgba(0,150,180,0.6)] dark:group-hover:shadow-[0_0_15px_rgba(0,240,255,0.8)] transition-all duration-300 transform rotate-45" />
              <div className="absolute -left-[41px] md:-left-[57px] top-1.5 h-4 w-4 rounded-sm border border-primary bg-primary animate-ping opacity-0 group-hover:opacity-20 transition-opacity duration-300 transform rotate-45" />

              <div className="p-6 md:p-8 rounded-sm bg-card border border-card-border card-glow relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                <h3 className="text-xl md:text-2xl font-bold text-foreground mb-2">{exp.role}</h3>
                <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-6 text-muted-foreground font-mono text-sm mb-4">
                  <div className="flex items-center gap-2 text-primary font-semibold">
                    <Briefcase size={16} />
                    <span>{exp.company}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar size={16} />
                    <span>{exp.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={16} />
                    <span>{exp.location}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
