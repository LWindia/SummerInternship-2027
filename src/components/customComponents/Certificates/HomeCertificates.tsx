"use client";

// Homepage "Certificates" section: both certificate samples and what they do for
// a student's profile.

import React from "react";
import { BadgeCheck, Briefcase, FileText, Linkedin } from "lucide-react";
import CertificateGallery from "./CertificateGallery";
import WhatsAppCTA from "../Whatsapp/WhatsAppCTA";

const VALUE_POINTS = [
  {
    icon: FileText,
    title: "Stronger resume",
    text: "List a recognised summer industrial training and an internship project under your experience, not only your coursework.",
  },
  {
    icon: Briefcase,
    title: "Proof of hands-on work",
    text: "The Internship (Project) Certificate shows recruiters you built a live project, which gives you real work to talk about in interviews.",
  },
  {
    icon: Linkedin,
    title: "LinkedIn ready",
    text: "Add both certificates to the Licences & Certifications section of your LinkedIn profile.",
  },
  {
    icon: BadgeCheck,
    title: "Issued by LinuxWorld",
    text: "Both certificates are issued by LinuxWorld Informatics Pvt. Ltd., with 20+ years in industry-aligned technical training.",
  },
];

export default function HomeCertificates() {
  return (
    <section id="certificates" aria-labelledby="certificates-heading" className="scroll-mt-20 bg-black px-4 py-12 md:py-16">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#ff0000] sm:text-sm">Certificates</p>
          <h2 id="certificates-heading" className="mt-3 text-3xl font-bold leading-tight text-white md:text-4xl">
            Earn not one, but <span className="text-[#ff0000]">two certificates</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-gray-300 md:text-lg">
            Every Summer Internship 2027 program ends with a Training Certificate and an Internship (Project) Certificate.
            Tap a certificate to see the full sample.
          </p>
        </div>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-12">
          <CertificateGallery />

          <div>
            <h3 className="text-xl font-bold text-white md:text-2xl">What the certificates do for your career</h3>
            <ul className="mt-5 space-y-4">
              {VALUE_POINTS.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#ff0000]/15 ring-1 ring-[#ff0000]/30">
                    <Icon className="h-5 w-5 text-[#ff0000]" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-base font-bold text-white md:text-lg">{title}</span>
                    <span className="block text-sm leading-relaxed text-gray-300">{text}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href="#Projects"
                className="inline-flex items-center justify-center rounded-lg bg-[#ff0000] px-5 py-3 font-semibold text-white hover:bg-[#ff0000]/90"
              >
                Choose your program
              </a>
              <WhatsAppCTA placement="certificates_section" variant="outline" label="Ask about certificates" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
