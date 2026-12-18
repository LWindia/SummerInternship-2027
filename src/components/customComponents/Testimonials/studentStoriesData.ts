// Student testimonials shown on the homepage (StudentTestimonials.tsx).
// ONLY real testimonials from real students. Never add placeholder or sample text.
//
// Each entry can have a video, a written quote, or both:
//   name      student's name, as they agreed to have it shown        (required)
//   college   college name
//   program   Summer Internship program they did, e.g. "AWS Cloud Computing"
//   cohort    e.g. "Summer Internship 2026" (shown as a small label)
//   photo     student photo: a /public path or Cloudinary URL (square works best)
//   quote     written testimonial, in the student's own words
//   videoUrl  any YouTube link (shorts, watch, youtu.be)

export interface StudentTestimonial {
  name: string;
  college?: string;
  program?: string;
  cohort?: string;
  photo?: string;
  quote?: string;
  videoUrl?: string;
}

// Section heading. Change to e.g. "Summer Internship 2026" once every featured
// testimonial below is from that batch.
export const TESTIMONIALS_EYEBROW = "Student Stories";

export const STUDENT_TESTIMONIALS: StudentTestimonial[] = [
  // Learner videos also used on the course pages (projectPagesData.ts).
  // TODO: confirm program and cohort (2026?) for each, then fill them in.
  { name: "Sankalp S Pathak", college: "JECRC Foundation", videoUrl: "https://www.youtube.com/shorts/S-Rl46SCs6k" },
  { name: "Avi Maanju", college: "Arya College Of Engineering & IT", videoUrl: "https://www.youtube.com/shorts/MqlApeYvLAo" },
  { name: "Ananya Singhal", college: "JECRC Foundation", videoUrl: "https://www.youtube.com/shorts/S6ftj86CsBo" },
  { name: "Kanakaboina Ankith Raj", college: "Swami Vivekananda Institute of Technology", videoUrl: "https://www.youtube.com/shorts/dPZwZj_SLEA" },
  { name: "Palak Narang", college: "Model Institute of Engineering & Technology", videoUrl: "https://www.youtube.com/watch?v=BqLkGoFYZnY" },
  { name: "Muskan Mehta", college: "The Technological Institute of Textile and Sciences", videoUrl: "https://www.youtube.com/shorts/BZrcdaf01J0" },
  // Earlier summer learner journeys (previously the homepage video carousel).
  { name: "Aditi", photo: "/assets/videotestinomial/aditi.jpg", videoUrl: "https://youtu.be/BUTXyVq2gUE" },
  { name: "Divya", photo: "/assets/videotestinomial/divya.jpg", videoUrl: "https://youtu.be/EUGLeid00LE" },
  { name: "Om", photo: "/assets/videotestinomial/Om.jpg", videoUrl: "https://youtu.be/C4H29L1d3ko" },
  { name: "Shrishti", photo: "/assets/videotestinomial/Shrishti.jpg", videoUrl: "https://youtu.be/o31w8dWX1ZA" },
  { name: "Vidhisha Taneja", photo: "/assets/videotestinomial/vidhisha-taneja.jpg", videoUrl: "https://www.youtube.com/watch?v=oi3AiWd7dJk" },
];
