// Data shapes for the interactive Career Explorer (CareerExplorer.tsx).
// Each course supplies its own career data on its page (ProjectPage.careerExplorer in
// projectPagesData.ts). Modules and projects are referenced by number and resolved to
// the course's own titles, so the explorer always matches the curriculum shown above it.

export type CareerIcon =
  | "chart"
  | "flask"
  | "brain"
  | "bot"
  | "network"
  | "eye"
  | "message"
  | "microscope"
  | "layers";

export interface CareerRole {
  name: string;
  icon: CareerIcon;
  level: string; // e.g. "Entry-level career pathway"
  description: string;
  skills: string[];
  modules: number[]; // 1-based module numbers from the course curriculum
  projects: number[]; // 1-based numbers into the course's project list (minor projects)
  major: string; // the part of the major project this role connects to
}

export interface CareerExplorerData {
  programName: string; // full programme name used in the intro sentence
  roles: CareerRole[];
  defaultRole?: number; // index of the role selected on first load (default 0)
}

// What the client component receives after the server has resolved the numbers to titles.
export interface ResolvedCareerRole extends Omit<CareerRole, "modules" | "projects"> {
  modules: { no: number; title: string }[];
  projects: { label: string; title: string }[];
}
