"use client"
import Hero2 from "@/components/customComponents/Hero/Hero2";
import Projets from "@/components/customComponents/Projects/Project";
import HomeCertificates from "@/components/customComponents/Certificates/HomeCertificates";
import Mentor from "@/components/customComponents/Mentor/Mentor";
import { MentorScroll } from "@/components/customComponents/Mentor/mentorScroll";
import StudentTestimonials from "@/components/customComponents/Testimonials/StudentTestimonials";
import Awards from "@/components/customComponents/Awards/Awards";
import Community from "@/components/customComponents/Community/Community";
import Map from "@/components/customComponents/Map/Map";
import BentoGallery from "@/components/customComponents/Gallery/Gallery";
import { JazbaaTimeLine } from "@/components/customComponents/JazbaaTimeLine/JazbaaTimeLine";
import { LeftRightAlumniCarousel } from "@/components/customComponents/CompaniesCarousel/CompaniesCarousel";
import ImageTestimonials from "@/components/customComponents/Testimonials/TestimonialsImage";
import FeatureGrid from "@/components/customComponents/Tedx/Feature"; // TEDx
import Query from "@/components/customComponents/Query/Query";
import MediaSection from "@/components/customComponents/Media/Media";
import SupportContact from "@/components/customComponents/Support/Support";
import LeadPopup from "@/components/customComponents/LeadPopup/LeadPopup";

// Earlier sections kept in the repo but not shown: Hero, Technology, TopLeaders,
// OutCome, Benefits (2026 copy), VideoTestimonials (now in StudentTestimonials),
// Blogs, Tedx2, Timeline, RecapPreviousYear, JazbaaStartup, InvestorCarousel.

export default function Home() {
  // Student journey: discover a program -> see the benefits (certificates) ->
  // build trust (mentor, student stories, awards, placements) -> download a
  // brochure (on every program card) -> talk to a counsellor -> enroll.
  return (
    <div>
      <Hero2 />
      {/* 1. Discover: programs, each with Download Brochure + Apply Now */}
      <Projets />
      {/* 2. Benefits: both certificates */}
      <HomeCertificates />
      {/* 3. Trust */}
      <Mentor />
      <MentorScroll />
      <StudentTestimonials />
      <Awards />
      <Community />
      <Map />
      <BentoGallery />
      <JazbaaTimeLine />
      <LeftRightAlumniCarousel />
      <ImageTestimonials />
      <FeatureGrid />
      {/* 4. Counselling + enroll */}
      <Query />
      <MediaSection />
      <SupportContact />
      <LeadPopup />
    </div>
  );
}
