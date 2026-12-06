import { setRequestLocale } from 'next-intl/server';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Hero } from '@/components/sections/hero';
import { Ticker } from '@/components/sections/ticker';
import { Approach } from '@/components/sections/approach';
import { Capabilities } from '@/components/sections/capabilities';
import { Projects } from '@/components/sections/projects';
import { PersonalProjects } from '@/components/sections/personal-projects';
import { Experience } from '@/components/sections/experience';
import { SkillsEducation } from '@/components/sections/skills-education';
import { Contact } from '@/components/sections/contact';
import { ProjectDialog } from '@/components/projects/project-dialog';
import { MotionObserver } from '@/components/motion/motion-observer';

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Header />
      <main id='main'>
        <Hero />
        <Ticker />
        <Capabilities />
        <Approach />
        <Projects />
        <PersonalProjects />
        <Experience />
        <SkillsEducation />
        <Contact />
      </main>
      <Footer />
      <ProjectDialog />
      <MotionObserver />
    </>
  );
}
