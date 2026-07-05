import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Code, Cpu, LineChart } from 'lucide-react';
import profileImg from '@assets/IMG_0362_1783273829529.JPG';

const skillCategories = [
  {
    title: "Languages",
    skills: ["C++", "Java", "JavaScript", "HTML/CSS"],
  },
  {
    title: "AI & Data",
    skills: ["Machine Learning", "AI", "RAG", "Quantitative Analytics"],
  },
  {
    title: "Engineering",
    skills: ["CAD", "3D Modeling", "Robotics", "Simulations"],
  },
  {
    title: "Other",
    skills: ["Web Design", "Mathematics", "Teaching", "Leadership"],
  },
];

export function Hero() {
  return (
    <section id="top" className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-grid z-0 opacity-40"></div>
      <div className="absolute inset-0 hero-glow z-0"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background z-0"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full pt-24 pb-20">
        <div className="flex flex-col lg:flex-row items-start gap-12 lg:gap-16">

          {/* Left — main intro */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="flex-1 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/5 text-primary font-mono text-xs md:text-sm uppercase tracking-widest">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              Class of 2027 · Waubonsie Valley High School
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white tracking-tighter leading-tight">
              SANJITH<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-primary/80">
                YELAVARTHY
              </span>
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-muted-foreground font-mono text-sm md:text-base">
              <div className="flex items-center gap-2"><Code size={16} className="text-primary" /> Computer Science</div>
              <span className="hidden md:inline text-border">·</span>
              <div className="flex items-center gap-2"><Cpu size={16} className="text-primary" /> Engineering</div>
              <span className="hidden md:inline text-border">·</span>
              <div className="flex items-center gap-2"><LineChart size={16} className="text-primary" /> Data Science</div>
            </div>

            <p className="max-w-xl text-lg md:text-xl text-gray-400 font-light leading-relaxed border-l-2 border-primary pl-6">
              "My main interests are engineering, computer science, data science, and business. I combine my passions and apply them in the real world."
            </p>

            <div className="pt-4 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="px-8 py-3 bg-primary text-primary-foreground font-semibold rounded-sm hover:bg-primary/90 transition-all uppercase tracking-wider font-mono text-sm shadow-[0_0_20px_rgba(0,240,255,0.3)] hover:shadow-[0_0_30px_rgba(0,240,255,0.5)]"
              >
                View Work
              </a>
              <a
                href="#experience"
                className="px-8 py-3 bg-card border border-card-border text-white font-semibold rounded-sm hover:border-primary/50 transition-all uppercase tracking-wider font-mono text-sm card-glow"
              >
                Experience
              </a>
            </div>
          </motion.div>

          {/* Right — photo + skills panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
            className="w-full lg:w-72 xl:w-80 shrink-0 flex flex-col gap-4"
          >
            {/* Profile photo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="p-[1px] rounded-sm bg-gradient-to-b from-primary/40 via-border/20 to-transparent"
            >
              <div className="rounded-sm overflow-hidden bg-background">
                <img
                  src={profileImg}
                  alt="Sanjith Yelavarthy"
                  className="w-full object-cover object-top"
                  style={{ maxHeight: '220px' }}
                />
              </div>
            </motion.div>

            {/* Skills panel */}
            <div className="p-[1px] rounded-sm bg-gradient-to-b from-primary/30 via-border/30 to-transparent">
              <div className="bg-background/90 backdrop-blur-md rounded-sm p-6 border-l-2 border-primary/40">
                <div className="font-mono text-xs text-primary uppercase tracking-widest mb-5 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                  Skills & Tech
                </div>

                <div className="flex flex-col gap-5">
                  {skillCategories.map((cat, idx) => (
                    <motion.div
                      key={cat.title}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 + idx * 0.1, duration: 0.4 }}
                    >
                      <div className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-2">
                        {cat.title}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {cat.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-2.5 py-1 text-xs bg-card border border-border text-gray-300 rounded-sm hover:border-primary/50 hover:text-white transition-colors"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ChevronDown size={20} className="text-primary" />
        </motion.div>
      </motion.div>
    </section>
  );
}
