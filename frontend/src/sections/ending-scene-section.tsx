import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '../animations/reveal';
import { SectionDivider } from '../components/section-divider';
import type { Identity } from '../types/api';

export function EndingSceneSection({ identity }: { identity: Identity }) {
  const tracks = [
    'React systems',
    'FastAPI services',
    'SQL persistence',
    'Docker delivery',
    'Product polish',
    'Motion craft',
  ];

  return (
    <section className="mx-auto w-full max-w-7xl px-6 pb-20 pt-6 lg:px-10">
      <SectionDivider label="Afterglow" />
      <Reveal>
        <div className="relative overflow-hidden rounded-[36px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))] px-6 py-10 lg:px-10 lg:py-12">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(86,182,255,0.18),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(255,207,112,0.08),transparent_22%)]" />
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.34em] text-white/38">Portfolio closing scene</p>
              <h2 className="mt-4 max-w-4xl font-display text-4xl text-cream lg:text-6xl">Thanks for reaching the final frame.</h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-white/62">If the work feels intentional, that is the point. The same care goes into the interface, the backend, and the shipping process.</p>
            </div>
            <a
              href={`mailto:${identity.email}`}
              className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.28em] text-neon/78 transition hover:text-white"
            >
              Start a conversation
              <ArrowUpRight className="size-4" />
            </a>
          </div>
          <div className="relative mt-10 overflow-hidden">
            <motion.div
              className="flex min-w-max gap-3"
              animate={{ x: ['0%', '-50%'] }}
              transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
            >
              {[...tracks, ...tracks].map((track, index) => (
                <span
                  key={`${track}-${index}`}
                  className="rounded-full border border-white/10 bg-black/30 px-4 py-2 text-[11px] uppercase tracking-[0.3em] text-white/56"
                >
                  {track}
                </span>
              ))}
            </motion.div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}