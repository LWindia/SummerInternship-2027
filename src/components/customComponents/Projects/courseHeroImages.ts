// Hero artwork for each course page: transparent PNGs on Cloudinary, shown by
// CourseHeroVisual. Keyed by the course slug used in the page URL.
//
// width/height are each file's real pixel size (so next/image reserves the right
// space and nothing shifts). `scale` and `offset*` even out the transparent padding
// that differs between files, so every subject looks about the same size:
// measured visible-subject bounds are noted on each entry.
// `accent` is used only for a faint glow that follows the object's outline. Every
// course uses the brand red (60-30-10 palette: no extra hues), via the CSS token.
//
// A course without an entry keeps its previous hero visual (Salesforce, for now).

const BRAND_GLOW = "var(--lw-red)";

export type CourseHeroImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** rgb triplet ("203 0 0") or a var() holding one; used at low alpha for the contour glow */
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
    accent: BRAND_GLOW,
    scale: 1.02,
    floatDuration: 6,
  },
  // subject 95% x 98%
  "python-programming-summer-internship": {
    src: `${CDN}/v1797422546/Python_Logo_Over_a_Neon_Keyboard_iri67d.png`,
    width: 1536,
    height: 1024,
    alt: "3D Python logo floating over an illuminated keyboard",
    accent: BRAND_GLOW,
    scale: 0.97,
    floatDuration: 6.4,
  },
  // subject 96% x 82%
  "data-science-machine-learning-ai-summer-internship": {
    src: `${CDN}/v1797422528/Data_Science_with_Machine_Learning_AI_rmxhvd.png`,
    width: 1536,
    height: 1024,
    alt: "3D glowing neural brain with machine learning charts and Python and TensorFlow tiles",
    accent: BRAND_GLOW,
    scale: 1.03,
    floatDuration: 6.8,
  },
  // full-canvas smoky backdrop (not fully transparent): edges feathered
  "ethical-hacking-cyber-security-summer-internship": {
    src: `${CDN}/v1797422518/Cyber_k6lmg7.png`,
    width: 1536,
    height: 1024,
    alt: "Hooded figure dissolving into red digital fragments with a cyan Kali dragon",
    accent: BRAND_GLOW,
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
    accent: BRAND_GLOW,
    scale: 1.04,
    floatDuration: 6.2,
  },
  // full-canvas dark backdrop (1672 x 941, not transparent): edges feathered
  "mlops-engineering-machine-learning-devops-aws-summer-internship": {
    src: `${CDN}/v1798029904/Neural_networks_to_production_1_ztbpdz.png`,
    width: 1672,
    height: 941,
    alt: "Glowing neural brain on a chip connected to a server rack and DevOps infinity loop, with Python, TensorFlow, Docker and Kubernetes tiles",
    accent: BRAND_GLOW,
    scale: 1,
    floatDuration: 6.6,
    featherEdges: true,
  },
  // full-canvas dark backdrop (1672 x 941, not transparent): edges feathered
  "devops-engineering-aws-cloud-summer-internship": {
    src: `${CDN}/v1798029904/Neon_DevOps_Infinity_Pipeline_1_efs26c.png`,
    width: 1672,
    height: 941,
    alt: "DevOps infinity pipeline around a server rack and cloud with Docker, Kubernetes, Jenkins and Terraform tiles",
    accent: BRAND_GLOW,
    scale: 1,
    floatDuration: 6.4,
    featherEdges: true,
  },
  // full-canvas dark backdrop (1600 x 900 JPG, not transparent): edges feathered
  "ai-web-development-summer-internship": {
    src: `${CDN}/v1798030266/ai_web_qgwjkb.jpg`,
    width: 1600,
    height: 900,
    alt: "Glowing AI brain feeding code into a laptop with website designs, ChatGPT, Claude, React and JavaScript tiles",
    accent: BRAND_GLOW,
    scale: 1,
    floatDuration: 6.6,
    featherEdges: true,
  },
  // 4:3 canvas (taller than the 3:2 files), subject 94% x 98%
  "generative-ai-machine-learning-summer-internship": {
    src: `${CDN}/v1797422508/GenAi_f1x9up.png`,
    width: 1448,
    height: 1086,
    alt: "3D AI robot holding a glowing neural sphere with ChatGPT, Claude and Gemini marks",
    accent: BRAND_GLOW,
    scale: 0.93,
    floatDuration: 6.6,
  },
  // subject 99% x 91%
  "data-analytics-visualization-summer-internship": {
    src: `${CDN}/v1797422500/Data_Analytics_Visualization_unlok6.png`,
    width: 1536,
    height: 1024,
    alt: "3D analytics dashboard with bar and donut charts and Excel, Power BI, Python and Tableau tiles",
    accent: BRAND_GLOW,
    scale: 0.98,
    floatDuration: 6,
  },
  // subject 91% x 97%
  "java-programming-summer-internship": {
    src: `${CDN}/v1797422480/Java_Code_Sculpture_zwr9tv.png`,
    width: 1536,
    height: 1024,
    alt: "3D Java coffee cup logo sculpture with code window, modules and database",
    accent: BRAND_GLOW,
    scale: 1,
    floatDuration: 6.4,
  },
  // subject 93% x 94%
  "aws-cloud-computing-summer-internship": {
    src: `${CDN}/v1797422404/AWS_Cloud_Computing_qkqstg.png`,
    width: 1536,
    height: 1024,
    alt: "3D glass cloud above a server rack with AWS, Azure, Python and database tiles",
    accent: BRAND_GLOW,
    scale: 0.98,
    floatDuration: 6.8,
  },
};

export const getCourseHeroImage = (slug: string): CourseHeroImage | undefined => COURSE_HERO_IMAGES[slug];
