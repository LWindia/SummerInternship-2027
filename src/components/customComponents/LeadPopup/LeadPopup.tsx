"use client";

// "Get Free Career Counselling" pop-up for the homepage.
// - opens once, ~6 s after the visitor lands (not again in the same browser session)
// - never opens over another dialog (e.g. a brochure form) or after the visitor has
//   already sent their details from any form on the site
// - submits to /api/counselling (Google Sheet + email alert, like the other forms)

import React, { useEffect, useState } from "react";
import { Loader2, PhoneCall } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { courses } from "../Projects/coursesData";
import WhatsAppCTA from "../Whatsapp/WhatsAppCTA";
import { track } from "@/lib/track";
import { LEAD_SUBMITTED_KEY, markLeadSubmitted } from "./leadStorage";

const DELAY_MS = 6000;
const SESSION_KEY = "lw_counselling_popup_shown";
const NOT_SURE = "Not sure yet – need guidance";

type Fields = { fullName: string; phone: string; email: string; program: string };
const EMPTY: Fields = { fullName: "", phone: "", email: "", program: "" };

const inputCls =
  "w-full rounded-md border border-lw-line bg-lw-white px-3 py-2.5 text-sm text-lw-ink placeholder:text-lw-subtle focus:border-lw-red focus:outline-none focus:ring-1 focus:ring-lw-red";

function storageGet(store: "local" | "session", key: string) {
  try {
    return (store === "local" ? window.localStorage : window.sessionStorage).getItem(key);
  } catch {
    return null; // private mode / storage blocked
  }
}

export default function LeadPopup() {
  const [open, setOpen] = useState(false);
  const [f, setF] = useState<Fields>(EMPTY);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields | "consent", string>>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");

  useEffect(() => {
    if (storageGet("session", SESSION_KEY) || storageGet("local", LEAD_SUBMITTED_KEY)) return;
    const timer = window.setTimeout(() => {
      // Do not interrupt a dialog the visitor opened themselves.
      if (document.querySelector('[role="dialog"]')) return;
      try {
        window.sessionStorage.setItem(SESSION_KEY, "1");
      } catch {}
      setOpen(true);
    }, DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setF((p) => ({ ...p, [k]: e.target.value }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
  };

  const onPhone = (e: React.ChangeEvent<HTMLInputElement>) => {
    const phone = e.target.value.replace(/\D/g, "").slice(0, 10);
    setF((p) => ({ ...p, phone }));
    if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
  };

  const validate = () => {
    const e: typeof errors = {};
    if (f.fullName.trim().length < 2) e.fullName = "Please enter your full name";
    if (!/^[6-9]\d{9}$/.test(f.phone.trim())) e.phone = "Enter a valid 10-digit mobile number";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = "Enter a valid email address";
    if (!f.program) e.program = "Please choose a program";
    if (!consent) e.consent = "Please allow us to contact you";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/counselling", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...f, consent, page: window.location.pathname }),
      });
      if (!res.ok) throw new Error(String(res.status));
      track("generate_lead", { form: "counselling_popup", program: f.program });
      markLeadSubmitted();
      setStatus("done");
    } catch {
      setStatus("error");
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-h-[92vh] w-[94vw] max-w-md overflow-y-auto border-lw-line bg-lw-white p-0 text-lw-ink [&>button]:text-lw-ink [&>button]:opacity-80">
        <div className="h-1 w-full bg-gradient-to-r from-lw-red-deep via-lw-red to-lw-red-deep" />
        <div className="p-5 sm:p-6">
          {status === "done" ? (
            <div className="py-4 text-center">
              <DialogTitle className="text-2xl font-bold text-lw-ink">Thank you, {f.fullName.split(" ")[0]}!</DialogTitle>
              <DialogDescription className="mt-2 text-sm text-lw-body">
                A LinuxWorld counsellor will call you shortly on {f.phone}. Want to talk right now?
              </DialogDescription>
              <WhatsAppCTA placement="counselling_popup_success" className="mt-5 w-full" />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="mt-3 w-full rounded-lg px-4 py-2.5 text-sm text-lw-subtle hover:text-lw-ink"
              >
                Continue browsing
              </button>
            </div>
          ) : (
            <>
              <div className="flex items-start gap-3 pr-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-lw-red/10">
                  <PhoneCall className="h-5 w-5 text-lw-red" aria-hidden />
                </span>
                <div>
                  <DialogTitle className="text-xl font-bold leading-tight text-lw-ink sm:text-2xl">
                    Get Free Career Counselling
                  </DialogTitle>
                  <DialogDescription className="mt-1 text-sm text-lw-body">
                    Confused about which Summer Internship 2027 program to choose? Talk to a LinuxWorld counsellor, free.
                  </DialogDescription>
                </div>
              </div>

              <form onSubmit={submit} noValidate className="mt-5 space-y-3">
                <div>
                  <label htmlFor="lp-name" className="mb-1 block text-xs font-semibold text-lw-body">Full Name</label>
                  <input id="lp-name" autoComplete="name" value={f.fullName} onChange={set("fullName")} className={inputCls} placeholder="Your full name" aria-invalid={!!errors.fullName} />
                  {errors.fullName && <p className="mt-1 text-xs text-lw-red">{errors.fullName}</p>}
                </div>
                <div>
                  <label htmlFor="lp-phone" className="mb-1 block text-xs font-semibold text-lw-body">Mobile Number</label>
                  <input id="lp-phone" type="tel" inputMode="numeric" autoComplete="tel-national" maxLength={10} value={f.phone} onChange={onPhone} className={inputCls} placeholder="10-digit mobile number" aria-invalid={!!errors.phone} />
                  {errors.phone && <p className="mt-1 text-xs text-lw-red">{errors.phone}</p>}
                </div>
                <div>
                  <label htmlFor="lp-email" className="mb-1 block text-xs font-semibold text-lw-body">Email Address</label>
                  <input id="lp-email" type="email" autoComplete="email" value={f.email} onChange={set("email")} className={inputCls} placeholder="you@example.com" aria-invalid={!!errors.email} />
                  {errors.email && <p className="mt-1 text-xs text-lw-red">{errors.email}</p>}
                </div>
                <div>
                  <label htmlFor="lp-program" className="mb-1 block text-xs font-semibold text-lw-body">Interested Training Program</label>
                  <select id="lp-program" value={f.program} onChange={set("program")} className={inputCls} aria-invalid={!!errors.program}>
                    <option value="" disabled>Select a program</option>
                    {courses.map((c) => (
                      <option key={c.id} value={c.title}>{c.title}</option>
                    ))}
                    <option value={NOT_SURE}>{NOT_SURE}</option>
                  </select>
                  {errors.program && <p className="mt-1 text-xs text-lw-red">{errors.program}</p>}
                </div>

                <label className="flex items-start gap-2 pt-1 text-[11px] leading-snug text-lw-subtle">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => {
                      setConsent(e.target.checked);
                      if (errors.consent) setErrors((p) => ({ ...p, consent: undefined }));
                    }}
                    className="mt-0.5 h-4 w-4 shrink-0 accent-lw-red"
                  />
                  <span>
                    I agree that LinuxWorld Informatics Pvt. Ltd. may contact me by call, SMS, WhatsApp or email about the
                    Summer Internship programs.
                  </span>
                </label>
                {errors.consent && <p className="text-xs text-lw-red">{errors.consent}</p>}

                {status === "error" && (
                  <p className="rounded border border-lw-red/20 bg-lw-red/5 p-2 text-sm text-lw-red">Could not submit right now. Please try again or message us on WhatsApp.</p>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-lw-red px-4 py-3 font-bold text-white hover:bg-lw-red-hover disabled:opacity-70"
                >
                  {status === "loading" ? <><Loader2 className="h-4 w-4 animate-spin" /> Submitting...</> : "Get Free Career Counselling"}
                </button>
              </form>

              <p className="mt-4 text-center text-xs text-lw-subtle">
                Prefer chat?{" "}
                <WhatsAppCTA placement="counselling_popup" variant="link" label="Message a counsellor on WhatsApp" className="text-xs" />
              </p>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
