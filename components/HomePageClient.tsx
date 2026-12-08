'use client';

import { useState } from 'react';
import Image from 'next/image';
import LoadingScreen from './LoadingScreen';
import ClientsMarquee from './ClientsMarquee';
import FeaturesSection from './FeaturesSection';
import Hero from './Hero';
import LandingPage from './LandingPage';
import Nav from './Nav';
import ProjectsLinear from './ProjectsLinear';
import SectionsInViewMotion from './SectionsInViewMotion';
import type {
  HomePageContent,
  PostSummary,
  ProjectEntry,
  SiteSettings,
  TestimonialEntry,
} from '@/lib/site-types';

type HomePageClientProps = {
  home: HomePageContent;
  settings: SiteSettings;
  projects: ProjectEntry[];
  testimonials: TestimonialEntry[];
  posts: PostSummary[];
};

export default function HomePageClient({
  home,
  settings,
  projects,
  testimonials,
  posts,
}: HomePageClientProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loaded, setLoaded] = useState(false);

  const visibility = home.sectionVisibility ?? {};

  // Collect all above-the-fold and key images for real preloading
  const preloadImages = [
    '/obj.svg',
    ...(visibility.intro !== false ? home.featureShowcase.slides.map((s) => s.image) : []),
    ...(visibility.projects !== false ? projects.map((p) => p.image) : []),
    ...(visibility.blog !== false ? posts.map((p) => p.coverImage) : []),
  ];

  return (
    <div className="relative min-h-screen w-full overflow-x-clip">
      {!loaded && <LoadingScreen images={preloadImages} onDone={() => setLoaded(true)} />}
      <div
        className="pointer-events-none fixed inset-0 z-50 opacity-10 mix-blend-plus-darker"
        style={{
          backgroundImage: 'url(/noise-tv.gif)',
          backgroundRepeat: 'repeat',
          backgroundSize: '80px 80px',
        }}
      />

      <div className="fixed inset-0 z-0 flex items-center justify-center bg-[#FFE1CD]">
        <Image
          src="/obj.svg"
          width={400}
          height={400}
          alt="obj"
          className="h-64 w-64 blur-2xl sm:h-100 sm:w-100"
        />
      </div>

      {visibility.hero !== false && (
<SectionsInViewMotion>
        <Hero content={home.hero} />
      </SectionsInViewMotion>
      )}

      {visibility.projects !== false && (
<SectionsInViewMotion>
        <ProjectsLinear cards={projects} eyebrow={home.projectsSection.eyebrow} />
      </SectionsInViewMotion>
      )}

      {visibility.clientLogos !== false && (
<SectionsInViewMotion>
        <ClientsMarquee className="-mt-10 pb-14 sm:-mt-20 sm:pb-20" />
      </SectionsInViewMotion>
      )}

      <Nav navItems={settings.navItems} cta={settings.navCta} />

      <div className="relative z-10 bg-white/80">
        {visibility.intro !== false && (
<SectionsInViewMotion>
          <FeaturesSection
            currentSlide={currentSlide}
            setCurrentSlide={setCurrentSlide}
            section={home.featureShowcase}
          />
        </SectionsInViewMotion>
      )}
        <LandingPage
          settings={settings}
          visibility={visibility}
          servicesSection={home.servicesSection}
          testimonialsSection={home.testimonialsSection}
          testimonials={testimonials}
          blogSection={home.blogSection}
          posts={posts}
          pagesLinks={settings.PagesLinks}
        />
      </div>
    </div>
  );
}
