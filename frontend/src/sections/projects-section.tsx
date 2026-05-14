import { ExternalLink, Github, PlayCircle } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Reveal } from '../animations/reveal';
import { Badge } from '../components/ui/badge';
import { Card } from '../components/ui/card';
import { SectionDivider } from '../components/section-divider';
import { Button } from '../components/ui/button';
import { TiltCard } from '../components/effects/tilt-card';
import type { Project } from '../types/api';

export function ProjectsSection({ projects }: { projects: Project[] }) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const headerY = useTransform(scrollYProgress, [0, 0.5, 1], [72, 0, -48]);
  const railOpacity = useTransform(scrollYProgress, [0.1, 0.35, 0.8], [0.15, 1, 0.25]);

  return (
    <motion.section ref={sectionRef} id="projects" className="mx-auto w-full max-w-7xl px-6 py-16 lg:px-10">
      <SectionDivider label="Selected work" />
      <motion.div style={{ y: headerY }}>
        <Reveal>
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Badge>Featured builds</Badge>
            <h2 className="mt-4 font-display text-5xl text-cream">Interactive products with premium motion and technical depth.</h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-white/55">Every featured build is presented like a case-study frame: glowing surfaces, motion depth, editorial hierarchy, and live actions that feel product-grade.</p>
        </div>
        </Reveal>
      </motion.div>
      <Reveal delay={0.05}>
        <div className="mb-8 grid gap-4 rounded-[30px] border border-white/8 bg-white/[0.03] p-4 lg:grid-cols-3 lg:p-5">
          {[
            'Motion-first interface systems',
            'Fullstack delivery with API rigor',
            'Visual hierarchy tuned for premium product feel',
          ].map((point) => (
            <div key={point} className="rounded-[22px] border border-white/8 bg-black/20 px-4 py-4 text-sm leading-7 text-white/64">
              {point}
            </div>
          ))}
        </div>
      </Reveal>
      <motion.div style={{ opacity: railOpacity }} className="mb-8 hidden h-px bg-gradient-to-r from-transparent via-neon/50 to-transparent lg:block" />
      <div className="grid gap-6 xl:grid-cols-2">
        {projects.map((project, index) => (
          <Reveal key={project.slug} delay={index * 0.08}>
            <TiltCard>
              <Card className="group relative overflow-hidden rounded-[34px] p-0">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(86,182,255,0.18),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(255,207,112,0.1),transparent_35%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative overflow-hidden">
                  <motion.img
                    src={project.previewImage}
                    alt={project.name}
                    className="h-[320px] w-full object-cover transition duration-700 group-hover:scale-105"
                    whileHover={{ scale: 1.04 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                  <div className="absolute inset-0 bg-[linear-gradient(140deg,rgba(255,255,255,0.08),transparent_25%,transparent_70%,rgba(86,182,255,0.18))] opacity-0 transition duration-700 group-hover:opacity-100" />
                  <div className="absolute right-6 top-6 rounded-full border border-white/10 bg-black/40 px-4 py-2 text-[10px] uppercase tracking-[0.34em] text-white/58 backdrop-blur-xl">
                    Case {String(index + 1).padStart(2, '0')}
                  </div>
                  <div className="absolute left-6 top-6 flex flex-wrap gap-2">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span key={tech} className="rounded-full border border-white/15 bg-black/40 px-3 py-1 text-[11px] uppercase tracking-[0.24em] text-white/75">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="absolute bottom-6 left-6 right-6">
                    <p className="text-xs uppercase tracking-[0.35em] text-neon/85">{project.period}</p>
                    <h3 className="mt-3 font-display text-4xl text-cream">{project.name}</h3>
                  </div>
                  <div className="absolute inset-x-6 bottom-6 translate-y-8 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <div className="rounded-[22px] border border-white/10 bg-black/45 px-4 py-3 backdrop-blur-xl">
                      <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.32em] text-white/46">
                        <span className="size-2 rounded-full bg-gold shadow-[0_0_14px_rgba(255,207,112,0.65)]" />
                        Hover state engaged
                      </div>
                    </div>
                  </div>
                </div>
                <div className="relative p-6 lg:p-8">
                  <div className="mb-5 flex items-center justify-between gap-4 border-b border-white/8 pb-4">
                    <p className="text-[10px] uppercase tracking-[0.34em] text-white/38">{project.style}</p>
                    <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" />
                    <p className="text-[10px] uppercase tracking-[0.34em] text-neon/72">Premium build story</p>
                  </div>
                  <p className="text-sm leading-7 text-white/65">{project.description}</p>
                  <div className="mt-5 grid gap-2 sm:grid-cols-2">
                    {project.features.map((feature) => (
                      <div key={feature} className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3 text-sm text-white/72">
                        {feature}
                      </div>
                    ))}
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.galleryImages.slice(0, 3).map((image, imageIndex) => (
                      <a
                        key={`${project.slug}-gallery-${imageIndex}`}
                        href={image}
                        target="_blank"
                        rel="noreferrer"
                        className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]"
                      >
                        <img src={image} alt={`${project.name} gallery ${imageIndex + 1}`} className="h-16 w-24 object-cover opacity-80 transition duration-300 hover:opacity-100" />
                      </a>
                    ))}
                  </div>
                  <div className="mt-5 overflow-hidden rounded-full border border-white/8 bg-white/[0.03] p-1">
                    <div className="h-1.5 rounded-full bg-gradient-to-r from-neon via-white/80 to-gold transition-all duration-700 group-hover:w-full" style={{ width: `${68 + index * 14}%` }} />
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    {project.demoUrl ? (
                      <a href={project.demoUrl} target="_blank" rel="noreferrer">
                        <Button>
                          <PlayCircle className="mr-2 size-4" />
                          Live Demo
                        </Button>
                      </a>
                    ) : null}
                    {project.githubUrl ? (
                      <a href={project.githubUrl} target="_blank" rel="noreferrer">
                        <Button variant="secondary">
                          <Github className="mr-2 size-4" />
                          GitHub
                        </Button>
                      </a>
                    ) : null}
                    <a href={project.previewImage} target="_blank" rel="noreferrer">
                      <Button variant="ghost">
                        <ExternalLink className="mr-2 size-4" />
                        Preview
                      </Button>
                    </a>
                  </div>
                </div>
              </Card>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </motion.section>
  );
}
