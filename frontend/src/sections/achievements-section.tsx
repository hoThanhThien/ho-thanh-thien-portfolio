import { Award, Sparkles, Trophy } from 'lucide-react';
import { motion } from 'framer-motion';
import { Reveal } from '../animations/reveal';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { SectionDivider } from '../components/section-divider';
import type { Achievement } from '../types/api';

export function AchievementsSection({ achievements }: { achievements: Achievement[] }) {
  const achievement = achievements[0];
  if (!achievement) {
    return null;
  }

  return (
    <section id="achievements" className="mx-auto w-full max-w-7xl px-6 py-16 lg:px-10">
      <SectionDivider label="Recognition arc" />
      <Reveal>
        <Badge className="border-gold/30 bg-gold/10 text-gold">Achievement spotlight</Badge>
      </Reveal>
      <Reveal delay={0.08}>
        <Card className="relative mt-6 overflow-hidden border-gold/20 bg-[radial-gradient(circle_at_top_right,rgba(255,207,112,0.18),transparent_30%),linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.03))] p-8 lg:p-10">
          <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-gold/35 to-transparent" />
          <div className="absolute right-10 top-10 flex items-center gap-4">
            <motion.div
              className="flex size-20 items-center justify-center rounded-full border border-gold/30 bg-gold/10 shadow-gold"
              animate={{ boxShadow: ['0 0 25px rgba(255,207,112,0.18)', '0 0 55px rgba(255,207,112,0.42)', '0 0 25px rgba(255,207,112,0.18)'] }}
              transition={{ duration: 2.8, repeat: Infinity }}
            >
              <Trophy className="size-9 text-gold" />
            </motion.div>
            <motion.div
              className="rounded-full border border-gold/25 bg-black/35 px-4 py-2 text-xs uppercase tracking-[0.3em] text-gold"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3.5, repeat: Infinity }}
            >
              {achievement.year}
            </motion.div>
          </div>
          <div className="grid gap-10 lg:grid-cols-[1fr_0.34fr_0.8fr]">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-gold/80">{achievement.rank}</p>
              <h2 className="mt-4 max-w-3xl font-display text-5xl text-cream lg:text-6xl">{achievement.title}</h2>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/68">{achievement.description}</p>
            </div>
            <motion.div
              className="rounded-[28px] border border-white/8 bg-black/25 p-6"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.18 }}
            >
              <p className="text-[10px] uppercase tracking-[0.34em] text-white/40">Signal</p>
              <div className="mt-5 space-y-5">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-white/35">Category</p>
                  <p className="mt-2 font-display text-2xl text-cream">Brand design</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-white/35">Outcome</p>
                  <p className="mt-2 text-sm leading-7 text-white/68">Award-winning visual direction with practical storytelling and presentation discipline.</p>
                </div>
              </div>
            </motion.div>
            <div className="space-y-4">
              {achievement.highlights.map((highlight, index) => (
                <motion.div
                  key={highlight}
                  className="rounded-[24px] border border-gold/15 bg-black/30 p-5"
                  initial={{ opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.18 + index * 0.08 }}
                >
                  <div className="flex items-start gap-3">
                    <Award className="mt-1 size-4 text-gold" />
                    <p className="text-sm leading-7 text-white/75">{highlight}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          <Sparkles className="absolute bottom-6 right-6 size-16 text-gold/20" />
        </Card>
      </Reveal>
    </section>
  );
}
