"use client";

// Enroll Now + Download Brochure buttons used across course pages.
// Styled to match the course hero buttons.

import React, { useState } from "react";
import { ArrowRight, Download, Rocket } from "lucide-react";
import BrochureFormDialog from "./BrochureFormDialog";

interface ProjectCTAProps {
  courseName: string;
  paymentLink: string;
  brochurePdfUrl: string;
  size?: "default" | "lg";
  /** surface the buttons sit on: the brochure button is white-on-dark or ink-on-light */
  tone?: "dark" | "light";
}

export default function ProjectCTA({
  courseName,
  paymentLink,
  brochurePdfUrl,
  size = "lg",
  tone = "dark",
}: ProjectCTAProps) {
  const [open, setOpen] = useState(false);
  const pad = size === "lg" ? "px-7 py-3.5 text-base sm:text-lg" : "px-5 py-2.5 text-sm sm:text-base";
  const secondary =
    tone === "light"
      ? "border-lw-ink/25 bg-lw-white text-lw-ink hover:border-lw-ink focus-visible:ring-lw-red"
      : "border-white/70 bg-white/[0.03] text-white backdrop-blur hover:bg-white/10 focus-visible:ring-white/70";

  return (
    <>
      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={() => window.open(paymentLink, "_blank", "noopener,noreferrer")}
          className={`group inline-flex items-center justify-center gap-2 rounded-xl bg-lw-red font-bold text-white transition-colors hover:bg-lw-red-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-lw-red ${pad}`}
        >
          <Rocket className="h-5 w-5" />
          Enroll Now
          <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
        </button>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className={`inline-flex items-center justify-center gap-2 rounded-xl border font-semibold transition-colors focus:outline-none focus-visible:ring-2 ${secondary} ${pad}`}
        >
          <Download className="h-5 w-5" />
          Download Brochure
        </button>
      </div>

      <BrochureFormDialog
        isOpen={open}
        onClose={() => setOpen(false)}
        courseName={courseName}
        brochurePdfUrl={brochurePdfUrl}
      />
    </>
  );
}
