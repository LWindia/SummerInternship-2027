// Course page template, used by every course page.
// All sections share the course hero theme (see CourseSections.tsx).
// Hero visual: the course's floating 3D artwork from courseHeroImages.ts when it has
// one; otherwise the `visual` passed in, or else its image.

import React from "react";
import CourseNavbar from "./CourseNavbar";
import CourseHero from "./CourseHero";
import CourseCurriculum from "./CourseCurriculum";
import LearnerSuccessWall from "./LearnerSuccessWall";
import CourseCompanies from "./CourseCompanies";
import CourseVideoTestimonials from "./CourseVideoTestimonials";
import CourseImageTestimonials from "./CourseImageTestimonials";
import {
  AboutSection,
  CareersSection,
  CertificationSection,
  CourseImageShowcase,
  CurriculumCTA,
  FaqSection,
  FinalCTA,
  OutcomesSection,
  RoadmapSection,
  StatsStrip,
  TechStrip,
} from "./CourseSections";
import type { ProjectPage } from "./projectPagesData";
import CourseHeroVisual from "./CourseHeroVisual";
import { getCourseHeroImage } from "./courseHeroImages";

// About / Learning Roadmap sections (content from the brochures). The certificate
// section below is always shown.
// Off so every course page matches the approved GenAI template section for section.
// Set to true to show them on brochure courses; their content is kept in the data.
const SHOW_BROCHURE_SECTIONS = false;

export default function ProjectPageView({ page, visual }: { page: ProjectPage; visual?: React.ReactNode }) {
  const heroImage = getCourseHeroImage(page.slug);
  const heroVisual = heroImage ? (
    <CourseHeroVisual {...heroImage} courseSlug={page.slug} />
  ) : (
    visual ?? <CourseImageShowcase page={page} />
  );
  return (
    <main className="bg-[#000000] text-white">
      <CourseNavbar page={page} />
      <CourseHero page={page} visual={heroVisual} />
      <TechStrip items={page.tech} />
      <StatsStrip stats={page.stats} />
      {SHOW_BROCHURE_SECTIONS && <AboutSection page={page} />}
      {SHOW_BROCHURE_SECTIONS && <RoadmapSection roadmap={page.roadmap} />}

      <CourseCurriculum
        curriculum={page.curriculum}
        projects={page.whatYouBuild}
        tag={page.curriculumTag}
        footer={<CurriculumCTA page={page} />}
      />
      <CareersSection page={page} />

      <LearnerSuccessWall />
      <OutcomesSection outcomes={page.outcomes} />
      <CertificationSection page={page} />
      <CourseCompanies />
      <CourseVideoTestimonials videos={page.videos} courseName={page.shortTitle} />
      <FinalCTA page={page} />
      <CourseImageTestimonials />
      <FaqSection faqs={page.faqs} />
    </main>
  );
}
