import { Reveal } from '../animations/reveal';
import { Card } from '../components/ui/card';
import type { Experience, Identity } from '../types/api';

export function AboutSection({ identity, experiences }: { identity: Identity; experiences: Experience[] }) {
  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-12 lg:px-10">
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal>
          <Card className="h-full bg-gradient-to-br from-white/[0.08] to-white/[0.03] p-8 lg:p-10">
            <p className="text-xs uppercase tracking-[0.35em] text-neon/80">Objective</p>
            <h2 className="mt-4 font-display text-5xl text-cream">Fullstack architecture with visual taste.</h2>
            <p className="mt-6 max-w-3xl text-base leading-8 text-white/68">{identity.objective}</p>
          </Card>
        </Reveal>
        <Reveal delay={0.1}>
          <Card className="space-y-5 p-8 lg:p-10">
            <p className="text-xs uppercase tracking-[0.35em] text-white/45">Current focus</p>
            {experiences.map((experience) => (
              <div key={`${experience.period}-${experience.role}`} className="rounded-[24px] border border-white/8 bg-black/25 p-5">
                <p className="text-xs uppercase tracking-[0.3em] text-white/40">{experience.period}</p>
                <h3 className="mt-3 font-semibold text-white">{experience.role}</h3>
                <p className="text-sm text-neon/80">{experience.company}</p>
                <p className="mt-3 text-sm leading-7 text-white/65">{experience.summary}</p>
              </div>
            ))}
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
