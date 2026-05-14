import { useQuery } from '@tanstack/react-query';
import { PageTransition } from '../animations/page-transition';
import { LoadingScreen } from '../components/effects/loading-screen';
import { AboutSection } from '../sections/about-section';
import { AchievementsSection } from '../sections/achievements-section';
import { CtaSection } from '../sections/cta-section';
import { EducationSection } from '../sections/education-section';
import { EndingSceneSection } from '../sections/ending-scene-section';
import { HeroSection } from '../sections/hero-section';
import { ProjectsSection } from '../sections/projects-section';
import { SkillsSection } from '../sections/skills-section';
import { fetchPortfolio } from '../services/portfolio-service';

export function HomePage() {
  const { data, isLoading } = useQuery({
    queryKey: ['portfolio'],
    queryFn: fetchPortfolio,
  });

  return (
    <>
      <LoadingScreen isVisible={isLoading} />
      {data ? (
        <PageTransition>
          <HeroSection identity={data.identity} metrics={data.metrics} skills={data.skills} />
          <AboutSection identity={data.identity} experiences={data.experiences} />
          <SkillsSection skills={data.skills} />
          <AchievementsSection achievements={data.achievements} />
          <ProjectsSection projects={data.projects} />
          <EducationSection education={data.education} />
          <CtaSection identity={data.identity} />
          <EndingSceneSection identity={data.identity} />
        </PageTransition>
      ) : null}
    </>
  );
}
