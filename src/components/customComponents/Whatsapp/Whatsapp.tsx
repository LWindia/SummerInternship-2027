"use client";

// Floating "Summer Internship Counselling" WhatsApp button, shown on every page.
// Number and message: src/lib/contact.ts. On a course page the message names
// that program.

import React from "react";
import { usePathname } from "next/navigation";
import { FaWhatsapp } from "react-icons/fa";
import { WHATSAPP_LABEL, whatsappLink, whatsappProgramMessage } from "@/lib/contact";
import { track } from "@/lib/track";
import { getProjectPage } from "../Projects/projectPagesData";

const WhatsAppBot = () => {
  const pathname = usePathname();
  const page = getProjectPage(pathname.replace(/^\//, ""));
  const href = whatsappLink(page ? whatsappProgramMessage(page.shortTitle) : undefined);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track("whatsapp_click", { placement: "floating_button", page: pathname })}
      aria-label={`${WHATSAPP_LABEL} on WhatsApp`}
      className="fixed bottom-4 right-4 z-40 flex items-center gap-2 rounded-full bg-[#25D366] py-2.5 pl-3 pr-4 text-lw-ink shadow-[0_8px_24px_rgb(var(--lw-ink)/0.35)] transition-transform hover:scale-[1.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:bottom-6 sm:right-6 sm:py-3 sm:pl-4 sm:pr-5"
      style={{ marginBottom: "env(safe-area-inset-bottom)" }}
    >
      <FaWhatsapp className="h-6 w-6 shrink-0 sm:h-7 sm:w-7" aria-hidden />
      <span className="text-left leading-tight">
        <span className="block text-[13px] font-bold sm:text-sm">{WHATSAPP_LABEL}</span>
        <span className="hidden text-[11px] font-medium text-lw-ink/75 sm:block">Chat with us on WhatsApp</span>
      </span>
    </a>
  );
};

export default WhatsAppBot;
