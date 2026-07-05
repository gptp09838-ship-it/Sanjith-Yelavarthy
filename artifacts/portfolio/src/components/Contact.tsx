import React from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowRight } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="py-32 relative overflow-hidden bg-background">
      <div className="absolute inset-0 bg-grid opacity-30"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-64 bg-primary/10 blur-[100px] rounded-full pointer-events-none"></div>
      
      <div className="max-w-3xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="border border-primary/20 bg-card/50 backdrop-blur-md p-10 md:p-16 rounded-sm shadow-[0_0_50px_rgba(0,240,255,0.05)]"
        >
          <div className="w-16 h-16 mx-auto bg-primary/10 border border-primary/30 rounded-full flex items-center justify-center mb-8">
            <Mail className="w-8 h-8 text-primary" />
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 uppercase tracking-tight">Initiate Contact</h2>
          <p className="text-muted-foreground text-lg mb-10 max-w-xl mx-auto leading-relaxed">
            Whether it's an engineering challenge, a research opportunity, or a venture requiring precise execution — my inbox is open.
          </p>
          
          <a 
            href="mailto:sanjithy123@gmail.com"
            className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground font-mono font-bold text-sm md:text-base uppercase tracking-widest rounded-sm hover:bg-white hover:text-background transition-all shadow-[0_0_20px_rgba(0,240,255,0.4)] hover:shadow-[0_0_40px_rgba(255,255,255,0.6)] group"
          >
            sanjithy123@gmail.com
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>

      <footer className="absolute bottom-0 left-0 w-full py-6 text-center border-t border-border/50 bg-background/80 backdrop-blur-sm z-20">
        <p className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
          &copy; {new Date().getFullYear()} Sanjith Yelavarthy. System Online.
        </p>
      </footer>
    </section>
  );
}
