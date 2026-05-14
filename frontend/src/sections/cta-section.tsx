import { ArrowUpRight, Phone } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Reveal } from '../animations/reveal';
import { MagneticButton } from '../components/effects/magnetic-button';
import { Card } from '../components/ui/card';
import { SectionDivider } from '../components/section-divider';
import type { Identity } from '../types/api';

export function CtaSection({ identity }: { identity: Identity }) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end end'] });
  const cardY = useTransform(scrollYProgress, [0, 1], [72, 0]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.6, 1], [0.15, 0.5, 0.9]);

  return (
    <section ref={sectionRef} id="contact" className="mx-auto w-full max-w-7xl px-6 py-16 lg:px-10">
      <SectionDivider label="Closing frame" />
      <motion.div style={{ opacity: glowOpacity }} className="pointer-events-none mb-[-7rem] h-40 bg-[radial-gradient(circle_at_center,rgba(86,182,255,0.22),transparent_55%)] blur-3xl" />
      <Reveal>
        <motion.div style={{ y: cardY }}>
        <Card className="overflow-hidden bg-[linear-gradient(135deg,rgba(255,255,255,0.06),rgba(86,182,255,0.12),rgba(255,255,255,0.04))] p-8 lg:p-12">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.12),transparent_26%),radial-gradient(circle_at_bottom_right,rgba(255,207,112,0.1),transparent_22%)]" />
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-white/45">Let’s build</p>
              <h2 className="mt-4 max-w-4xl font-display text-5xl text-cream lg:text-6xl">Ready to collaborate on a polished digital product with real engineering depth.</h2>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-white/66">Whether it is a product MVP, an internal dashboard, or a visually-led experience, I want to contribute with quality code and strong product energy.</p>
              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {['Internship ready', 'Product-minded delivery', 'Motion-led frontend craft'].map((item) => (
                  <div key={item} className="rounded-[20px] border border-white/8 bg-black/20 px-4 py-4 text-sm text-white/68">
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <a href={`mailto:${identity.email}`}>
                <MagneticButton size="lg">
                  Contact via Email
                  <ArrowUpRight className="ml-2 size-4" />
                </MagneticButton>
              </a>
              <a href={`tel:${identity.phone}`}>
                <MagneticButton variant="secondary" size="lg">
                  <Phone className="mr-2 size-4" />
                  {identity.phone}
                </MagneticButton>
              </a>
            </div>
          </div>
        </Card>
        </motion.div>
      </Reveal>
      <Reveal delay={0.08} className="mt-8">
        <div className="grid gap-6 rounded-[30px] border border-white/8 bg-white/[0.03] p-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-[10px] uppercase tracking-[0.34em] text-white/38">End scene</p>
            <p className="mt-3 max-w-3xl font-display text-3xl text-cream lg:text-4xl">Built for teams that want code quality, visual clarity, and product energy in the same room.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {identity.socialLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                className="rounded-full border border-white/10 bg-black/25 px-4 py-3 text-sm text-white/68 transition hover:border-neon/40 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
