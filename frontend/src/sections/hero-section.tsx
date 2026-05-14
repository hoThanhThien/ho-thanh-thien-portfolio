import { ArrowDownRight, Github, Mail, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Identity, Metric, SkillCategory } from '../types/api';
import { Badge } from '../components/ui/badge';
import { MagneticButton } from '../components/effects/magnetic-button';
import { TiltCard } from '../components/effects/tilt-card';
import { AnimatedCounter } from '../components/animated-counter';
import { Reveal } from '../animations/reveal';

export function HeroSection({
  identity,
  metrics,
  skills,
}: {
  identity: Identity;
  metrics: Metric[];
  skills: SkillCategory[];
}) {
  const skillBadges = skills.flatMap((group) => group.items).slice(0, 7);
  const marqueeBadges = [...skillBadges, ...skillBadges];

  return (
    <section className="relative mx-auto flex min-h-[calc(100vh-90px)] w-full max-w-7xl items-center px-6 py-14 lg:px-10">
      <div className="absolute inset-x-6 top-8 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent lg:inset-x-10" />
      <div className="grid w-full gap-8 lg:grid-cols-[minmax(0,1.15fr)_420px]">
        <div>
          <Reveal>
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <Badge>Apple minimal x Awwwards cinematic</Badge>
              <span className="text-xs uppercase tracking-[0.34em] text-white/35">Portfolio scene 01</span>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="max-w-4xl font-display text-[clamp(4rem,12vw,8.5rem)] leading-[0.88] text-cream">
              {identity.name}
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-5 text-xl text-white/70 lg:max-w-2xl lg:text-2xl">{identity.displayRole}</p>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-white/58">{identity.headline}</p>
          </Reveal>
          <Reveal delay={0.24} className="mt-8 flex flex-wrap gap-4">
            <a href="#projects">
              <MagneticButton size="lg">
                View Projects
                <ArrowDownRight className="ml-2 size-4" />
              </MagneticButton>
            </a>
            <a href={identity.resumeUrl} download>
              <MagneticButton variant="secondary" size="lg">
                Download CV
              </MagneticButton>
            </a>
            <a href={`mailto:${identity.email}`}>
              <MagneticButton variant="secondary" size="lg">
                Contact Me
              </MagneticButton>
            </a>
          </Reveal>
          <Reveal delay={0.32} className="mt-10 flex flex-wrap items-center gap-5 text-sm text-white/60">
            <span className="inline-flex items-center gap-2"><MapPin className="size-4 text-neon" />{identity.location}</span>
            <a href={identity.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-white">
              <Github className="size-4 text-neon" />GitHub
            </a>
            <a href={`mailto:${identity.email}`} className="inline-flex items-center gap-2 hover:text-white">
              <Mail className="size-4 text-neon" />{identity.email}
            </a>
          </Reveal>
          <Reveal delay={0.38} className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {metrics.map((metric) => (
              <div key={metric.label} className="rounded-[24px] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl">
                <div className="font-display text-4xl text-cream">
                  <AnimatedCounter value={metric.value} />
                </div>
                <p className="mt-3 text-sm uppercase tracking-[0.25em] text-white/45">{metric.label}</p>
              </div>
            ))}
          </Reveal>
          <Reveal delay={0.46} className="mt-10 overflow-hidden rounded-full border border-white/10 bg-white/[0.03] py-3">
            <div className="flex min-w-max animate-marquee-x gap-3 px-4">
              {marqueeBadges.map((badge, index) => (
                <span
                  key={`${badge}-${index}`}
                  className="rounded-full border border-white/10 bg-black/35 px-4 py-2 text-[11px] uppercase tracking-[0.28em] text-white/68"
                >
                  {badge}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.16} className="relative">
          <TiltCard>
            <div className="relative overflow-hidden rounded-[36px] border border-white/10 bg-white/[0.06] p-4 shadow-glow">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(86,182,255,0.22),transparent_45%),linear-gradient(180deg,rgba(255,255,255,0.06),transparent_60%)]" />
              <motion.img
                src={identity.avatar.image}
                alt={identity.avatar.alt}
                className="relative h-[540px] w-full rounded-[28px] object-cover"
                initial={{ scale: 1.08, y: 30 }}
                animate={{ scale: 1, y: 0 }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              />
              <div className="absolute left-6 top-6 flex flex-wrap gap-2">
                {skillBadges.map((badge, index) => (
                  <motion.span
                    key={badge}
                    className="rounded-full border border-white/15 bg-black/40 px-3 py-1 text-xs uppercase tracking-[0.2em] text-white/75 backdrop-blur-xl"
                    animate={{ y: [0, -6, 0] }}
                    transition={{ repeat: Infinity, duration: 4 + index * 0.2, ease: 'easeInOut' }}
                  >
                    {badge}
                  </motion.span>
                ))}
              </div>
              <div className="absolute right-6 top-6 max-w-[12rem] rounded-[22px] border border-white/10 bg-black/45 p-4 backdrop-blur-xl">
                <p className="text-[10px] uppercase tracking-[0.34em] text-white/40">Now shipping</p>
                <p className="mt-3 font-display text-2xl text-cream">React, FastAPI, SQL, motion systems.</p>
              </div>
              <div className="absolute bottom-6 left-6 right-6 rounded-[24px] border border-white/10 bg-black/45 p-5 backdrop-blur-xl">
                <p className="font-display text-3xl text-cream">“{identity.heroQuote}”</p>
                <p className="mt-3 text-sm leading-7 text-white/65">{identity.availability}</p>
              </div>
            </div>
          </TiltCard>
        </Reveal>
      </div>
      <Reveal delay={0.52} className="absolute bottom-6 left-6 hidden items-center gap-4 text-[11px] uppercase tracking-[0.32em] text-white/36 lg:flex">
        <span className="h-px w-16 bg-white/20" />
        Scroll for selected work
      </Reveal>
    </section>
  );
}
