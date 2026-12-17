// Hero artwork for each course page: transparent PNGs on Cloudinary, shown by
// CourseHeroVisual. Keyed by the course slug used in the page URL.
//
// width/height are each file's real pixel size (so next/image reserves the right
// space and nothing shifts). `scale` and `offset*` even out the transparent padding
// that differs between files, so every subject looks about the same size:
// measured visible-subject bounds are noted on each entry.
// `accent` is taken from the artwork's own secondary colour and is used only for a
// faint glow that follows the object's outline.
//
// A course without an entry keeps its previous hero visual (Salesforce, for now).

export type CourseHeroImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** rgb triplet, e.g. "255 60 60"; used at low alpha for the contour glow */
  accent: string;
  /** visual scale of the artwork inside its box (1 = fill the width) */
  scale?: number;
  /** shift in % of the box, to centre subjects that sit off-centre in the file */
  offsetX?: number;
  offsetY?: number;
  /** seconds for one float cycle */
  floatDuration?: number;
  /** multiplier for mouse tilt (1 = 7deg max) */
  parallaxIntensity?: number;
  /** multiplier for the drop shadows and glow */
  shadowIntensity?: number;
  /** soften the canvas edges with a mask (for art whose backdrop is not fully transparent) */
  featherEdges?: boolean;
};

const CDN = "https://res.cloudinary.com/dgin6wumo/image/upload";

export const COURSE_HERO_IMAGES: Record<string, CourseHeroImage> = {
  // subject 97% x 82% of canvas
  "mern-stack-web-development-summer-internship": {
    src: `${CDN}/v1797422554/MERN_laptop_and_code_tiles_ipvqzv.png`,
    width: 1536,
    height: 1024,
    alt: "3D laptop with floating MongoDB, Express, React and Node.js tiles",
    accent: "56 220 170",
    scale: 1.02,
    floatDuration: 6,
  },
  // subject 95% x 98%
  "python-programming-summer-internship": {
    src: `${CDN}/v1797422546/Python_Logo_Over_a_Neon_Keyboard_iri67d.png`,
    width: 1536,
    height: 1024,
    alt: "3D Python logo floating over an illuminated keyboard",
    accent: "70 130 255",
    scale: 0.97,
    floatDuration: 6.4,
  },
  // subject 96% x 82%
  "data-science-machine-learning-ai-summer-internship": {
    src: `${CDN}/v1797422528/Data_Science_with_Machine_Learning_AI_rmxhvd.png`,
    width: 1536,
    height: 1024,
    alt: "3D glowing neural brain with machine learning charts and Python and TensorFlow tiles",
    accent: "255 70 90",
    scale: 1.03,
    floatDuration: 6.8,
  },
  // full-canvas smoky backdrop (not fully transparent): edges feathered
  "ethical-hacking-cyber-security-summer-internship": {
    src: `${CDN}/v1797422518/Cyber_k6lmg7.png`,
    width: 1536,
    height: 1024,
    alt: "Hooded figure dissolving into red digital fragments with a cyan Kali dragon",
    accent: "40 200 255",
    scale: 1,
    floatDuration: 7,
    featherEdges: true,
  },
  // subject 84% x 99%: narrower than the rest, so a little larger
  "linux-system-administration-summer-internship": {
    src: `${CDN}/v1797422513/LINUX_System_Administration_aps1go.png`,
    width: 1536,
    height: 1024,
    alt: "3D Tux penguin on a server stack with terminal, Red Hat and security tiles",
    accent: "255 170 40",
    scale: 1.04,
    floatDuration: 6.2,
  },
  // 4:3 canvas (taller than the 3:2 files), subject 94% x 98%
  "generative-ai-machine-learning-summer-internship": {
    src: `${CDN}/v1797422508/GenAi_f1x9up.png`,
    width: 1448,
    height: 1086,
    alt: "3D AI robot holding a glowing neural sphere with ChatGPT, Claude and Gemini marks",
    accent: "170 90 255",
    scale: 0.93,
    floatDuration: 6.6,
  },
  // subject 99% x 91%
  "data-analytics-visualization-summer-internship": {
    src: `${CDN}/v1797422500/Data_Analytics_Visualization_unlok6.png`,
    width: 1536,
    height: 1024,
    alt: "3D analytics dashboard with bar and donut charts and Excel, Power BI, Python and Tableau tiles",
    accent: "60 200 255",
    scale: 0.98,
    floatDuration: 6,
  },
  // subject 91% x 97%
  "java-programming-summer-internship": {
    src: `${CDN}/v1797422480/Java_Code_Sculpture_zwr9tv.png`,
    width: 1536,
    height: 1024,
    alt: "3D Java coffee cup logo sculpture with code window, modules and database",
    accent: "60 110 255",
    scale: 1,
    floatDuration: 6.4,
  },
  // subject 93% x 94%
  "aws-cloud-computing-summer-internship": {
    src: `${CDN}/v1797422404/AWS_Cloud_Computing_qkqstg.png`,
    width: 1536,
    height: 1024,
    alt: "3D glass cloud above a server rack with AWS, Azure, Python and database tiles",
    accent: "255 153 0",
    scale: 0.98,
    floatDuration: 6.8,
  },
};

export const getCourseHeroImage = (slug: string): CourseHeroImage | undefined => COURSE_HERO_IMAGES[slug];
