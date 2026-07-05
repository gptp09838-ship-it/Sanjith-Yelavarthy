import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from './SectionHeader';
import { ExternalLink, Github, Code2 } from 'lucide-react';
import mddsImg1 from '@assets/FBC314E2-6016-4311-BD57-12DEC0A5D685_1783273856970.jpeg';
import mddsImg2 from '@assets/IMG_0678_1783273856971.jpeg';
import newsDashImg from '@assets/1b65484d-b876-42cf-92fd-fca201d19df3_1783274856297.jpg';

const projects = [
  {
    title: "NewsDash",
    date: "Jul 2025 – Present",
    desc: "Congressional App Challenge winning app representing IL-03 District. Engineered a data pipeline and intuitive interface to aggregate, analyze, and present real-time news data.",
    tech: ["React", "JavaScript", "REST APIs", "Data Visualization", "News Aggregation"],
    githubLink: "https://github.com/CODERTG2/NewsDash",
    articleLink: "https://www.congressionalappchallenge.us/25-il03/",
    images: [newsDashImg],
  },
  {
    title: "MDDS",
    date: "Jul 2025 – Oct 2025",
    desc: "Developed during my time as an AI/ML Student Developer at Abbott. A medical device data system leveraging machine learning pipelines and retrieval-augmented generation to process and analyze device performance metrics — presented at the ODi Conference at Mayer Brown.",
    tech: ["Python", "Machine Learning", "RAG", "AI/ML", "Healthcare Tech", "Data Analysis"],
    githubLink: "https://github.com/CODERTG2/MDDS",
    articleLink: null,
    images: [mddsImg1, mddsImg2],
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-24 relative border-y border-border/50 bg-card/30">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeader title="Projects" subtitle="Engineering & Development" />

        <div className="mt-12 flex flex-col gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group relative bg-card border border-card-border p-[1px] rounded-sm hover:border-primary/50 transition-colors duration-500"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary/8 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-sm"></div>

              <div className="relative bg-background p-8 md:p-10 rounded-sm z-10">
                <div className="flex flex-col md:flex-row gap-8 items-start md:items-center justify-between">
                  <div className="flex-1 space-y-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm border border-primary/20 bg-primary/5 text-primary font-mono text-xs uppercase tracking-widest">
                      <Code2 size={14} />
                      {i === 0 ? 'Featured Project' : 'Project'}
                    </div>

                    <h3 className="text-3xl font-bold text-white tracking-tight">{project.title}</h3>
                    <p className="font-mono text-sm text-muted-foreground uppercase tracking-widest">{project.date}</p>

                    <p className="text-gray-300 text-base leading-relaxed max-w-2xl">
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

                  <div className="w-full md:w-auto flex flex-row md:flex-col gap-3 md:min-w-[11rem]">
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-mono text-sm font-bold uppercase tracking-wider rounded-sm hover:bg-primary/90 hover:shadow-[0_0_20px_rgba(0,240,255,0.4)] transition-all w-full"
                    >
                      <Github size={16} /> View Project
                    </a>
                    {project.articleLink && (
                      <a
                        href={project.articleLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 px-6 py-3 bg-transparent border border-primary/40 text-primary font-mono text-sm font-bold uppercase tracking-wider rounded-sm hover:border-primary hover:bg-primary/10 transition-all w-full"
                      >
                        <ExternalLink size={16} /> View Article
                      </a>
                    )}
                  </div>
                </div>

                {/* Presentation images for MDDS */}
                {project.images.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4"
                  >
                    {project.images.map((img, idx) => (
                      <div
                        key={idx}
                        className="rounded-sm overflow-hidden border border-border/60 hover:border-primary/40 transition-colors"
                      >
                        <img
                          src={img}
                          alt={`${project.title} presentation ${idx + 1}`}
                          className="w-full h-52 object-cover object-center"
                        />
                      </div>
                    ))}
                  </motion.div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
