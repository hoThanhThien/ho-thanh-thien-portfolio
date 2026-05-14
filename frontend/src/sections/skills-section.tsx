import { Code2, Database, ShieldCheck, Sparkles, Wrench } from 'lucide-react';
import { Reveal } from '../animations/reveal';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import type { SkillCategory } from '../types/api';

const iconMap = [Code2, Database, ShieldCheck, Sparkles, Wrench];

export function SkillsSection({ skills }: { skills: SkillCategory[] }) {
  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-12 lg:px-10">
      <Reveal>
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Badge>Tech stack</Badge>
            <h2 className="mt-4 font-display text-5xl text-cream">Modern stack. Clean delivery. Product mindset.</h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-white/55">From cinematic frontend systems to robust REST APIs and database design, this stack is shaped to ship premium user experiences with maintainable code.</p>
        </div>
      </Reveal>
      <div className="grid gap-5 lg:grid-cols-3">
        {skills.map((group, index) => {
          const Icon = iconMap[index % iconMap.length];
          return (
            <Reveal key={group.category} delay={index * 0.06}>
              <Card className="h-full overflow-hidden">
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex size-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05]">
                    <Icon className="size-5 text-neon" />
                  </div>
                  <span className="text-xs uppercase tracking-[0.3em] text-white/35">0{index + 1}</span>
                </div>
                <h3 className="text-xl font-semibold text-white">{group.category}</h3>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span key={item} className="rounded-full border border-white/10 bg-black/25 px-3 py-1.5 text-xs text-white/72">
                      {item}
                    </span>
                  ))}
                </div>
              </Card>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
