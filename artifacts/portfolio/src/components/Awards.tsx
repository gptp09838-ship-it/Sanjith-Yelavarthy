import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from './SectionHeader';
import { Trophy, Star, Medal, Award } from 'lucide-react';

const awards = [
  {
    title: "National Finalist – American Rocketry Challenge",
    issuer: "Aerospace Industries Association",
    date: "May 2026",
    desc: "Top 40 out of 1,100+ teams nationally. Qualified Top 100, advanced to national finals in The Plains, VA.",
    icon: <Trophy className="w-6 h-6 text-primary" />,
  },
  {
    title: "USACO Gold",
    issuer: "USA Computing Olympiad",
    date: "Mar 2026",
    desc: "Top ~8% internationally in competitive olympiad programming.",
    icon: <CodeIcon />,
  },
  {
    title: "2025 Congressional App Challenge Winner",
    issuer: "U.S. House of Representatives",
    date: "Dec 2025",
    desc: "Winner nominated by IL-03 District. Our work was displayed in the U.S. Capitol Building for one year and received copyright recognition through the ARTS Act.",
    icon: <Medal className="w-6 h-6 text-primary" />,
  },
  {
    title: "AIME Qualifier",
    issuer: "Mathematical Association of America",
    date: "Dec 2025",
    desc: "Achieved an AMC 12B score of 120/150 — top ~5% internationally in olympiad mathematics. Recognized by Jane Street for AIME qualification.",
    icon: <Award className="w-6 h-6 text-primary" />,
  },
  {
    title: "2nd Place BPA National Finalist – Computer Modeling",
    issuer: "Business Professionals of America",
    date: "May 2025",
    desc: "2nd out of 1,500 nationally at the National Leadership Conference in Orlando, FL.",
    icon: <Star className="w-6 h-6 text-primary" />,
  },
];

function CodeIcon() {
  return (
    <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 18 22 12 16 6"></polyline>
      <polyline points="8 6 2 12 8 18"></polyline>
    </svg>
  );
}

function AwardCard({ award, i }: { award: typeof awards[number]; i: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: i * 0.08, duration: 0.45 }}
      className="p-[1px] rounded-sm bg-gradient-to-br from-border/60 to-transparent hover:from-primary/40 transition-all duration-400 w-full"
    >
      <div className="h-full w-full bg-card p-6 rounded-sm flex flex-col gap-4 relative overflow-hidden group">
        <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-primary/6 rounded-full blur-2xl transition-transform duration-500 group-hover:scale-150"></div>

        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center h-10 w-10 rounded-sm bg-background border border-border shrink-0 group-hover:border-primary/50 group-hover:shadow-[0_0_14px_rgba(0,150,180,0.15)] dark:group-hover:shadow-[0_0_14px_rgba(0,240,255,0.2)] transition-all duration-300">
            {award.icon}
          </div>
          <div className="font-mono text-xs text-primary uppercase tracking-wider font-semibold">
            {award.date}
          </div>
        </div>

        <div className="z-10 flex flex-col gap-2">
          <h3 className="text-base font-bold text-foreground leading-snug">{award.title}</h3>
          <div className="font-mono text-xs text-primary/80 uppercase tracking-wide">{award.issuer}</div>
          <p className="text-sm text-muted-foreground leading-relaxed">{award.desc}</p>
        </div>
      </div>
    </motion.div>
  );
}

export function Awards() {
  const firstRow = awards.slice(0, 3);
  const secondRow = awards.slice(3);

  return (
    <section id="awards" className="py-24 relative bg-muted/40 border-y border-border/60">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/4 via-transparent to-transparent"></div>
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <SectionHeader title="Achievements" subtitle="National Recognition & Elite Performance" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-12">
          {firstRow.map((award, i) => <AwardCard key={i} award={award} i={i} />)}
        </div>
        <div className="flex justify-center gap-5 mt-5">
          {secondRow.map((award, i) => (
            <div key={i} className="w-full md:w-[calc(33.333%-0.834rem)]">
              <AwardCard award={award} i={i + 3} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
