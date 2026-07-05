import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from './SectionHeader';
import { ExternalLink, Github, Code2, Rocket, Sparkles } from 'lucide-react';
import mddsImg1 from '@assets/FBC314E2-6016-4311-BD57-12DEC0A5D685_1783273856970.jpeg';
import mddsImg2 from '@assets/IMG_0678_1783273856971.jpeg';

const projects = [
  {
    title: "Untitled Startup",
    date: "2026 – In Progress",
    desc: "After visiting Microsoft, Morningstar, CCC Intelligent Solutions, and other Chicago tech companies, I saw a clear gap: enterprise AI adoption is still blocked by hallucinations and insecure external data. This startup-in-progress is building specialized RAG engines that run on a company's own database, ensuring every answer comes from internal insights, reducing hallucinations, and letting employees safely accelerate their work.",
    tech: ["RAG", "LLMs", "Vector Databases", "Enterprise AI", "B2B SaaS"],
    githubLink: null,
    articleLink: null,
    images: [],
    wip: true,
  },
  {
    title: "NewsDash",
    date: "Jul 2025 – Present",
    desc: "Developed an advanced Retrieval-Augmented Generation (RAG) system for intelligent news analysis, combining semantic search, query decomposition, embedding-based retrieval, and iterative answer refinement to generate accurate, source-cited responses. Engineered a multi-layer retrieval pipeline with semantic caching, parallel processing, automated quality evaluation, and Model Context Protocol (MCP) integration, enabling conversational follow-up reasoning and seamless interoperability with AI assistants.",
    tech: ["React", "JavaScript", "RAG", "AI/ML", "REST APIs", "Data Visualization", "News Aggregation"],
    githubLink: "https://github.com/CODERTG2/NewsDash",
    articleLink: "https://www.congressionalappchallenge.us/25-il03/",
    images: [],
  },
  {
    title: "MDDS",
    date: "Jul 2025 – Oct 2025",
    desc: "Developed during my time as an AI/ML Student Developer at Abbott. An AI-powered medical research platform that combines FAISS vector search, biomedical language models, knowledge graphs, and real-time scientific literature retrieval to support complex diagnostic device research. Designed an intelligent multi-agent search architecture featuring adaptive search-mode selection, semantic caching, automated citation generation, and RAGAS-based answer evaluation to deliver reliable, research-grade responses from both indexed datasets and live academic sources.",
    tech: ["Python", "Machine Learning", "RAG", "AI/ML", "Healthcare Tech", "Data Analysis"],
    githubLink: "https://github.com/CODERTG2/MDDS",
    articleLink: null,
    images: [mddsImg1, mddsImg2],
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-24 relative border-y border-border/60 bg-muted/30">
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
              className={`group relative bg-card border rounded-sm hover:border-primary/40 transition-colors duration-500 overflow-hidden ${
                project.wip ? 'border-primary/40 shadow-[0_0_24px_rgba(0,150,180,0.08)] dark:shadow-[0_0_24px_rgba(0,240,255,0.08)]' : 'border-card-border'
              }`}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <div className="relative p-8 md:p-10 z-10">
                <div className="flex flex-col md:flex-row gap-8 items-start md:items-center justify-between">
                  <div className="flex-1 space-y-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm border border-primary/25 bg-primary/8 text-primary font-mono text-xs uppercase tracking-widest">
                      {project.wip ? <Rocket size={14} /> : <Code2 size={14} />}
                      {project.wip ? 'Startup In Progress' : i === 0 ? 'Featured Project' : 'Project'}
                    </div>

                    <h3 className="text-3xl font-bold text-foreground tracking-tight">{project.title}</h3>
                    <p className="font-mono text-sm text-muted-foreground uppercase tracking-widest">{project.date}</p>

                    <p className="text-muted-foreground text-base leading-relaxed max-w-2xl">
                      {project.desc}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-2">
                      {project.tech.map(tech => (
                        <span key={tech} className="px-3 py-1 text-xs font-mono text-primary bg-primary/8 rounded-sm border border-primary/25">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="w-full md:w-auto flex flex-row md:flex-col gap-3 md:min-w-[11rem]">
                    {project.githubLink ? (
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-mono text-sm font-bold uppercase tracking-wider rounded-sm hover:opacity-90 transition-all w-full"
                      >
                        <Github size={16} /> View Project
                      </a>
                    ) : project.wip ? (
                      <div className="flex items-center justify-center gap-2 px-6 py-3 bg-primary/10 border border-primary/30 text-primary font-mono text-sm font-bold uppercase tracking-wider rounded-sm w-full cursor-default">
                        <Sparkles size={16} /> Coming Soon
                      </div>
                    ) : null}
                    {project.articleLink && (
                      <a
                        href={project.articleLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 px-6 py-3 bg-transparent border border-primary/40 text-primary font-mono text-sm font-bold uppercase tracking-wider rounded-sm hover:border-primary hover:bg-primary/8 transition-all w-full"
                      >
                        <ExternalLink size={16} /> View Article
                      </a>
                    )}
                  </div>
                </div>

                {project.images.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4"
                  >
                    {project.images.map((img, idx) => (
                      <div key={idx} className="rounded-sm overflow-hidden border border-border/60 hover:border-primary/40 transition-colors">
                        <img src={img} alt={`${project.title} presentation ${idx + 1}`} className="w-full h-52 object-cover object-center" />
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
