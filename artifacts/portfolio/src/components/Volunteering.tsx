import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from './SectionHeader';
import { Heart, Users, HeartHandshake, ShieldCheck, ExternalLink } from 'lucide-react';

const volRoles = [
  {
    role: "Board Member / Event Organizer",
    org: "Shelltr Relief CO.",
    date: "Apr 2025 – Present",
    category: "Social Services",
    link: "https://shelltr.org/",
    icon: <Users size={24} className="text-primary" />
  },
  {
    role: "Website Developer and Manager",
    org: "Sews4Smiles",
    date: "Jun 2026 – Present",
    category: "Health",
    link: "https://www.sew4smiles.org/",
    icon: <Heart size={24} className="text-primary" />
  },
  {
    role: "Leadership Volunteer – Camp Invention",
    org: "National Inventors Hall of Fame",
    date: "Jun 2025",
    category: "Education",
    link: "https://www.invent.org/",
    icon: <ShieldCheck size={24} className="text-primary" />
  },
  {
    role: "Digital Game and App Development Session Lead",
    org: "APS Training Academy",
    date: "Jun 2024 – Jul 2024",
    category: "Education",
    link: "https://www.apstrainingacademy.org/",
    icon: <HeartHandshake size={24} className="text-primary" />
  },
  {
    role: "Mathematics Tutor",
    org: "OneInMath",
    date: "Jan 2024 – May 2024",
    category: "Education",
    link: "https://oneinmath.com/",
    icon: <HeartHandshake size={24} className="text-primary" />
  }
];

function VolCard({ vol, i }: { vol: typeof volRoles[number]; i: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: i * 0.1, duration: 0.5 }}
      className="bg-card border border-card-border p-6 rounded-sm flex gap-6 items-start group hover:border-primary/40 transition-colors w-full"
    >
      <div className="p-4 bg-background border border-border rounded-sm group-hover:border-primary/50 group-hover:bg-primary/5 transition-colors shrink-0">
        {vol.icon}
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="font-bold text-white text-lg leading-tight mb-1">{vol.role}</h3>
        <a
          href={vol.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-mono text-sm text-primary hover:text-primary/80 transition-colors mb-3 group/link"
        >
          {vol.org}
          <ExternalLink size={12} className="opacity-60 group-hover/link:opacity-100 transition-opacity" />
        </a>
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-muted-foreground uppercase tracking-widest">
          <span className="px-2 py-1 bg-background border border-border rounded-sm">{vol.category}</span>
          <span>{vol.date}</span>
        </div>
      </div>
    </motion.div>
  );
}

export function Volunteering() {
  const firstRow = volRoles.slice(0, 4);
  const lastRow = volRoles.slice(4);

  return (
    <section id="volunteering" className="py-24 relative">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeader title="Volunteering" subtitle="Community Impact & Leadership" />

        {/* First 4 in 2-col grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
          {firstRow.map((vol, i) => (
            <VolCard key={i} vol={vol} i={i} />
          ))}
        </div>

        {/* Last item centered */}
        <div className="flex justify-center mt-6">
          {lastRow.map((vol, i) => (
            <div key={i} className="w-full md:w-[calc(50%-0.75rem)]">
              <VolCard vol={vol} i={i + 4} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
