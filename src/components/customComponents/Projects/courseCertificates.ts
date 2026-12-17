// The two certificates shown on every course page (CertificationSection).
// Change an image or title here and every course page updates.
// Both files are 720 x 1040 px (portrait). Cards load a resized WebP through
// next/image; the full-screen preview loads this original file.

export type CourseCertificate = {
  title: string;
  /** short description shown beside the cards (from the brochures) */
  text: string;
  src: string;
  width: number;
  height: number;
  alt: string;
};

export const COURSE_CERTIFICATES: CourseCertificate[] = [
  {
    title: "Certificate of Training",
    text: "Certificate of Training from LinuxWorld Informatics Pvt. Ltd. for completing the Research Based Summer Industrial Internship training.",
    src: "https://res.cloudinary.com/dgin6wumo/image/upload/v1797424448/Project_Certificate_kyh8d1.jpg",
    width: 720,
    height: 1040,
    alt: "Sample Certificate of Training from LinuxWorld Informatics Pvt. Ltd.",
  },
  {
    title: "Internship Certificate",
    text: "Recognition from LinuxWorld Informatics Pvt. Ltd. for the live project you complete during the internship.",
    src: "https://res.cloudinary.com/dgin6wumo/image/upload/v1797424434/Internship_Certificate_otw9fb.jpg",
    width: 720,
    height: 1040,
    alt: "Sample Internship Certificate on LinuxWorld Informatics Pvt. Ltd. letterhead",
  },
];
