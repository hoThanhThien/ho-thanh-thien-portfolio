import { GraduationCap, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { Reveal } from '../animations/reveal';
import { Badge } from '../components/ui/badge';
import { Card } from '../components/ui/card';
import { SectionDivider } from '../components/section-divider';
import type { Education } from '../types/api';

export function EducationSection({ education }: { education: Education[] }) {
  return (
    <section id="education" className="mx-auto w-full max-w-7xl px-6 py-16 lg:px-10">
      <SectionDivider label="Foundation layer" />
      <Reveal>
        <Badge>Education</Badge>
      </Reveal>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px]">
        {education.map((item, index) => (
          <Reveal key={item.institution} delay={index * 0.08}>
            <Card className="relative overflow-hidden p-8 lg:p-10">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(86,182,255,0.12),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.05),transparent_40%)]" />
              <div className="relative flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-white/45">{item.period}</p>
                  <h2 className="mt-4 font-display text-5xl text-cream">{item.institution}</h2>
                  <p className="mt-5 text-lg text-neon/85">{item.degree}</p>
                  <p className="mt-5 max-w-2xl text-sm leading-7 text-white/65">{item.extra}</p>
                </div>
                <motion.div
                  className="flex h-40 w-40 flex-col items-center justify-center rounded-full border border-neon/20 bg-neon/10 text-center shadow-glow"
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  <span className="text-xs uppercase tracking-[0.35em] text-neon/80">GPA</span>
                  <strong className="mt-2 font-display text-5xl text-cream">{item.gpa}</strong>
                </motion.div>
              </div>
            </Card>
          </Reveal>
        ))}
        <Reveal delay={0.16}>
          <Card className="flex h-full flex-col justify-between p-8">
            <div className="flex items-center justify-between">
              <GraduationCap className="size-8 text-neon" />
              <Sparkles className="size-5 text-gold" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-white/45">Community</p>
              <p className="mt-3 text-lg leading-8 text-white/70">Member of Google Developer Student Club University of Transport Ho Chi Minh City.</p>
            </div>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
