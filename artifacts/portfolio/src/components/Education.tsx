import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from './SectionHeader';
import { GraduationCap, BookOpen, Users } from 'lucide-react';

const apCourses = [
  "Biology", "Calculus BC", "Chemistry", "Computer Science A", "English Language",
  "English Literature", "Human Geography", "Macroeconomics", "Physics C: E&M",
  "Physics C: Mechanics", "Psychology", "Statistics", "US Government", "US History"
];

const collegeCourses = [
  "Calculus III (MATH241)", "Google IT Professional", "Google Python", "Harvard CS50x", "Harvard STAT110x"
];

const activities = [
  { name: "Computer Science Club", role: "President" },
  { name: "SkillsUSA", role: "President" },
  { name: "VEX Robotics", role: "Vice President" },
  { name: "American Rocketry Challenge", role: "Lead CAD" },
  { name: "Business Professionals of America", role: "Competitor" },
  { name: "Science Olympiad", role: "Competitor" },
  { name: "Math Team", role: "Competitor" },
];

export function Education() {
  return (
    <section id="education" className="py-24 relative">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeader title="Education" subtitle="Academic Foundation" />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12">
          {/* Main School Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1 bg-card border border-card-border p-8 rounded-sm card-glow relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-primary/8 rounded-full blur-2xl"></div>
            <GraduationCap className="w-10 h-10 text-primary mb-6" />
            <h3 className="text-2xl font-bold text-foreground mb-2 leading-tight">Waubonsie Valley<br />High School</h3>

            <div className="flex flex-col gap-1 mb-8">
              <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">Class of 2027</span>
              <span className="font-mono text-lg text-primary uppercase tracking-widest font-bold">Grade 12 · Senior</span>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-1">Unweighted GPA</p>
                <p className="text-4xl font-light text-foreground font-mono tracking-tighter">3.98</p>
              </div>
              <div className="h-px w-full bg-border/60"></div>
              <div>
                <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-1">Weighted GPA</p>
                <p className="text-4xl font-light text-foreground font-mono tracking-tighter">4.70</p>
              </div>
            </div>
          </motion.div>

          {/* Courses & Activities */}
          <div className="lg:col-span-2 space-y-8">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-card border border-card-border p-8 rounded-sm card-glow"
            >
              <div className="flex items-center gap-3 mb-6">
                <BookOpen className="w-6 h-6 text-primary" />
                <h4 className="text-xl font-bold text-foreground uppercase tracking-wider">Advanced Coursework</h4>
              </div>

              <div className="mb-6">
                <h5 className="text-sm font-mono text-muted-foreground uppercase tracking-widest mb-3">AP Courses</h5>
                <div className="flex flex-wrap gap-2">
                  {apCourses.map(course => (
                    <span key={course} className="px-3 py-1 bg-background border border-border text-foreground font-mono text-xs rounded-sm hover:border-primary/50 hover:text-primary transition-colors cursor-default">
                      AP {course}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h5 className="text-sm font-mono text-muted-foreground uppercase tracking-widest mb-3">College & Certifications</h5>
                <div className="flex flex-wrap gap-2">
                  {collegeCourses.map(course => (
                    <span key={course} className="px-3 py-1 bg-primary/8 border border-primary/30 text-primary font-mono text-xs rounded-sm hover:bg-primary/15 transition-colors cursor-default">
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-card border border-card-border p-8 rounded-sm card-glow"
            >
              <div className="flex items-center gap-3 mb-6">
                <Users className="w-6 h-6 text-primary" />
                <h4 className="text-xl font-bold text-foreground uppercase tracking-wider">Leadership & Activities</h4>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {activities.map((act, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 bg-background border border-border rounded-sm hover:border-primary/30 transition-colors">
                    <div className="mt-1 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                    <div>
                      <p className="text-sm font-bold text-foreground">{act.name}</p>
                      <p className="text-xs font-mono text-primary uppercase tracking-wider">{act.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
