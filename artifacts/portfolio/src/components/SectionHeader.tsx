import { motion } from 'framer-motion';
import React from 'react';

export function SectionHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-12 md:mb-16">
      <motion.h2
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="text-3xl md:text-5xl font-bold font-sans tracking-tight text-foreground mb-2 uppercase"
      >
        <span className="text-primary mr-2 font-mono font-normal text-xl md:text-3xl">/&gt;</span>
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-muted-foreground font-mono text-sm md:text-base ml-8 md:ml-12 uppercase tracking-widest"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
