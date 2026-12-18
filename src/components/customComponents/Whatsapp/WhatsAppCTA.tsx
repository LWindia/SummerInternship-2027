"use client";

// Inline "talk to a counsellor on WhatsApp" button, for use inside page sections.
// The floating button is Whatsapp.tsx.

import React from "react";
import { FaWhatsapp } from "react-icons/fa";
import { cn } from "@/lib/utils";
import { whatsappLink, WHATSAPP_DEFAULT_MESSAGE } from "@/lib/contact";
import { track } from "@/lib/track";

export default function WhatsAppCTA({
  label = "Chat with a counsellor",
  message = WHATSAPP_DEFAULT_MESSAGE,
  placement,
  variant = "solid",
  className,
}: {
  label?: string;
  message?: string;
  /** where the button is, for analytics, e.g. "programs_section" */
  placement: string;
  variant?: "solid" | "outline" | "link";
  className?: string;
}) {
  const styles = {
    solid: "rounded-lg bg-[#25D366] px-5 py-3 font-semibold text-black hover:bg-[#1ebe5b]",
    outline: "rounded-lg border border-[#25D366] px-5 py-3 font-semibold text-[#25D366] hover:bg-[#25D366]/10",
    link: "font-semibold text-[#25D366] underline-offset-4 hover:underline",
  }[variant];

  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track("whatsapp_click", { placement })}
      className={cn(
        "inline-flex items-center justify-center gap-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 focus-visible:ring-offset-black",
        styles,
        className
      )}
    >
      <FaWhatsapp className="h-5 w-5 shrink-0" aria-hidden />
      {label}
    </a>
  );
}
