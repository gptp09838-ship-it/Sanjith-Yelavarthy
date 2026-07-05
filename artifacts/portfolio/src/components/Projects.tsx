import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from './SectionHeader';
import { ExternalLink, Github, Code2 } from 'lucide-react';

const projects = [
  {
    title: "NewsDash",
    date: "Jul 2025 – Present",
    desc: "Congressional App Challenge winning app representing IL-03 District. Engineered a robust data pipeline and intuitive interface to aggregate, analyze, and present real-time news data.",
    tech: ["React", "APIs", "Data Visualization", "JavaScript"],
    link: "https://www.congressionalappchallenge.us/25-il03/",
    featured: true
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-24 relative border-y border-border/50 bg-card/30">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeader title="Projects" subtitle="Engineering & Development" />
        
        <div className="mt-12">
          {projects.map((project, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group relative bg-card border border-card-border p-1 rounded-sm hover:border-primary/50 transition-colors duration-500"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-sm"></div>
              
              <div className="relative bg-background p-8 md:p-10 rounded-sm flex flex-col md:flex-row gap-8 items-center justify-between z-10">
                <div className="flex-1 space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm border border-primary/20 bg-primary/5 text-primary font-mono text-xs uppercase tracking-widest">
                    <Code2 size={14} /> Featured Project
                  </div>
                  
                  <h3 className="text-3xl font-bold text-white tracking-tight">{project.title}</h3>
                  <p className="font-mono text-sm text-muted-foreground uppercase tracking-widest">{project.date}</p>
                  
                  <p className="text-gray-300 text-base md:text-lg leading-relaxed max-w-2xl">
                    {project.desc}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tech.map(tech => (
                      <span key={tech} className="px-3 py-1 text-xs font-mono text-primary bg-primary/10 rounded-sm border border-primary/20">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="w-full md:w-auto flex flex-row md:flex-col gap-4 mt-4 md:mt-0">
                  <a 
                    href={project.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 px-6 py-4 bg-primary text-primary-foreground font-mono text-sm font-bold uppercase tracking-wider rounded-sm hover:bg-primary/90 hover:shadow-[0_0_20px_rgba(0,240,255,0.4)] transition-all w-full md:w-48"
                  >
                    View Project <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
