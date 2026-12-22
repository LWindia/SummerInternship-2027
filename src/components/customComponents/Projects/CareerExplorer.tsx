"use client";

// Interactive "Career Opportunities" explorer (from LW-Career-Explorer.html).
// Reusable: every course passes its own roles. Pick a role to see its skills, the
// curriculum modules and projects that lead to it, and the major-project link.
// Markup, class names and CSS (CareerExplorer.css) are the supplied design; the
// first role is rendered on the server, so the content is in the page for search engines.

import React, { useState } from "react";
import "./CareerExplorer.css";
import type { CareerIcon, ResolvedCareerRole } from "./careerExplorerTypes";

// Original simple line icons (constant strings, no icon library, no network requests).
const ICONS: Record<CareerIcon, string> = {
  chart: '<path d="M3 3v18h18M7 16v-4M12 16V7M17 16v-7"/>',
  flask: '<path d="M9 3h6M10 3v6l-6 10a1 1 0 0 0 1 2h14a1 1 0 0 0 1-2L14 9V3M8 15h8"/>',
  brain:
    '<path d="M12 5v14M12 5a4 4 0 0 0-7 3 4 4 0 0 0-1 7 4 4 0 0 0 8 4m0-14a4 4 0 0 1 7 3 4 4 0 0 1 1 7 4 4 0 0 1-8 4M8 9h4m0 6h4"/>',
  bot: '<rect x="4" y="7" width="16" height="14" rx="3"/><path d="M12 3v4M9 12v2m6-2v2m-6 3h6M2 11v5m20-5v5"/>',
  network:
    '<rect x="9" y="3" width="6" height="5" rx="1"/><rect x="2" y="16" width="6" height="5" rx="1"/><rect x="16" y="16" width="6" height="5" rx="1"/><path d="M12 8v4M5 16v-4h14v4"/>',
  eye: '<path d="M2 12s3-6 10-6 10 6 10 6-3 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path d="M3 5V2h4m14 3V2h-4M3 19v3h4m14-3v3h-4"/>',
  message: '<path d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 4v-4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM6 9h12M6 13h8"/>',
  microscope:
    '<path d="m10 3 4 2-4 8-4-2 4-8Zm3 2 1-2M5 11h9m-4 2a6 6 0 1 1 6 7H5M3 22h18M7 20v-3"/>',
  layers: '<path d="m12 3 10 5-10 5L2 8l10-5ZM2 12l10 5 10-5M2 16l10 5 10-5"/>',
};

function Icon({ name }: { name: CareerIcon }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: ICONS[name] }}
    />
  );
}

export default function CareerExplorer({
  programName,
  courseTitle,
  roles,
  majorProject,
  defaultRole = 0,
}: {
  programName: string; // full programme name for the intro sentence
  courseTitle: string; // used in the section's accessible name
  roles: ResolvedCareerRole[];
  majorProject?: string; // title of the course's major project (hides the box when absent)
  defaultRole?: number;
}) {
  const [selected, setSelected] = useState(Math.min(Math.max(defaultRole, 0), roles.length - 1));
  const role = roles[selected];
  if (!role) return null;

  return (
    <section className="lw-career" aria-label={`${courseTitle} career opportunities`}>
      <div className="lw-career__inner">
        <header className="lw-career__header">
          <p className="lw-career__kicker">Career opportunities</p>
          <h2>
            One program. <span>Multiple career possibilities.</span>
          </h2>
          <p className="lw-career__intro">
            Explore how the {programName} curriculum connects to your future career.
          </p>
        </header>

        <div className="lw-career__layout">
          <nav className="lw-career__nav" aria-label="Choose a career pathway">
            <p className="lw-career__nav-label">Choose your career pathway</p>
            <div className="lw-career__roles">
              {roles.map((r, i) => (
                <button
                  key={r.name}
                  type="button"
                  className="lw-career__role"
                  aria-pressed={i === selected}
                  onClick={() => setSelected(i)}
                >
                  <span className="lw-career__role-icon">
                    <Icon name={r.icon} />
                  </span>
                  <span className="lw-career__role-title">{r.name}</span>
                  <span className="lw-career__arrow" aria-hidden="true">
                    ›
                  </span>
                </button>
              ))}
            </div>
          </nav>

          <article className="lw-career__panel" aria-label="Selected career details">
            <header className="lw-career__hero">
              <div className="lw-career__hero-art" aria-hidden="true" />
              {/* key = selected role, so the reveal animation replays on every change */}
              <div key={`hero-${selected}`} className="lw-career__hero-copy lw-career__animate">
                <div className="lw-career__pathway">{role.level}</div>
                <h3 className="lw-career__name" aria-live="polite">
                  {role.name}
                </h3>
                <p className="lw-career__desc">{role.description}</p>
              </div>
            </header>

            <div key={`body-${selected}`} className="lw-career__body lw-career__animate">
              <section>
                <h4 className="lw-career__section-title">Skills you&apos;ll develop</h4>
                <ul className="lw-career__skills">
                  {role.skills.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </section>

              <div className="lw-career__columns">
                <section>
                  <h4 className="lw-career__section-title">Relevant curriculum</h4>
                  <ul className="lw-career__modules">
                    {role.modules.map((m) => (
                      <li key={m.no}>
                        <span className="lw-career__module-no">M{m.no}</span>
                        <span className="lw-career__module-name">{m.title}</span>
                      </li>
                    ))}
                  </ul>
                </section>
                <section>
                  <h4 className="lw-career__section-title">Hands-on projects</h4>
                  <ul className="lw-career__projects">
                    {role.projects.map((p) => (
                      <li key={p.label} className="lw-career__project">
                        <small>{p.label}</small>
                        <span>{p.title}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              {majorProject && (
                <div className="lw-career__major">
                  <div className="lw-career__major-icon" aria-hidden="true">
                    <Icon name="layers" />
                  </div>
                  <div className="lw-career__major-copy">
                    <small>Major project application</small>
                    <strong className="lw-career__major-component">{role.major}</strong>
                    <p className="lw-career__major-name">{majorProject}</p>
                  </div>
                </div>
              )}
            </div>
          </article>
        </div>

        <p className="lw-career__note">
          Career pathways show potential directions for professional development. Specialized roles may require further
          learning and experience.
        </p>
      </div>
    </section>
  );
}
