import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="py-32 relative overflow-hidden bg-background">
      <div className="absolute inset-0 bg-grid opacity-30"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-64 bg-primary/8 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="max-w-2xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center gap-6"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-foreground uppercase tracking-tight">Contact</h2>

          <p className="font-mono text-primary tracking-widest text-sm">sanjithy123@gmail.com</p>

          <a
            href="mailto:sanjithy123@gmail.com"
            className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground font-mono font-bold text-sm uppercase tracking-widest rounded-sm hover:opacity-90 transition-all shadow-[0_0_20px_rgba(0,150,180,0.2)] dark:shadow-[0_0_20px_rgba(0,240,255,0.4)] hover:shadow-[0_0_40px_rgba(0,150,180,0.35)] dark:hover:shadow-[0_0_40px_rgba(255,255,255,0.6)] group"
          >
            Get in Touch
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>

      <footer className="absolute bottom-0 left-0 w-full py-6 text-center border-t border-border/50 bg-background/80 backdrop-blur-sm z-20">
        <p className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
          &copy; {new Date().getFullYear()} Sanjith Yelavarthy
        </p>
      </footer>
    </section>
  );
}
