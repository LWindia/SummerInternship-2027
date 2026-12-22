import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { BsCalendarCheck } from "react-icons/bs";
import { AiOutlineHourglass } from "react-icons/ai";
import { Album, ShieldCheck } from "lucide-react";
import Image from "next/image";
import heroImage from "../../../../public/assets/summer2027.jpeg";
import { markLeadSubmitted } from "../LeadPopup/leadStorage";

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  college: string;
  query: string;
}

const Hero2 = () => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    email: "",
    phone: "",
    college: "",
    query: ""
  });
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const validateForm = (): boolean => {
    const newErrors: Partial<FormData> = {};

    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = "Phone number must be 10 digits";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    setLoading(true);
    setSubmitStatus("idle");

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Submission failed');
      }

      await response.json();
      setSubmitStatus("success");
      markLeadSubmitted();

      setFormData({
        fullName: "",
        email: "",
        phone: "",
        college: "",
        query: ""
      });
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus("error");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (errors[name as keyof FormData]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <div className="h-full mx-auto w-full bg-lw-ink">
      <div className="hidden md:flex lg:flex w-full">
        <div className="w-2/3">
          {/* Resized WebP instead of the 5057px original (696 KB) */}
          <Image
            className="w-full h-full object-cover"
            src={heroImage}
            alt="LinuxWorld Summer Internship 2027"
            sizes="66vw"
            priority
          />
        </div>

        <div className="w-1/3 flex items-center justify-center pr-8">
          <div className="bg-lw-ink-2 border border-white/15 p-6 rounded-xl w-full relative z-10">
            <h2 className="text-2xl mb-4 text-center text-white">Contact Us</h2>

            {submitStatus === "success" && (
              <div className="mb-4 p-2 bg-green-100 text-green-800 rounded">
                Thank you! Your query has been submitted.
              </div>
            )}

            {submitStatus === "error" && (
              <div className="mb-4 p-2 bg-lw-red/15 text-lw-red-bright rounded">
                Error submitting form. Please try again.
              </div>
            )}

            <div className="space-y-3">
              <div>
                <Input
                  type="text"
                  name="fullName"
                  placeholder="Full Name"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  disabled={loading}
                  className="w-full bg-lw-ink text-white border-white/20 placeholder:text-white/50 focus-visible:ring-lw-red focus-visible:ring-offset-0"
                  aria-label="Full Name"
                />
                {errors.fullName && <p className="text-lw-red-bright text-sm">{errors.fullName}</p>}
              </div>

              <div>
                <Input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleInputChange}
                  disabled={loading}
                  className="w-full bg-lw-ink text-white border-white/20 placeholder:text-white/50 focus-visible:ring-lw-red focus-visible:ring-offset-0"
                  aria-label="Email Address"
                />
                {errors.email && <p className="text-lw-red-bright text-sm">{errors.email}</p>}
              </div>

              <div>
                <Input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleInputChange}
                  disabled={loading}
                  maxLength={10}
                  className="w-full bg-lw-ink text-white border-white/20 placeholder:text-white/50 focus-visible:ring-lw-red focus-visible:ring-offset-0"
                  aria-label="Phone Number"
                />
                {errors.phone && <p className="text-lw-red-bright text-sm">{errors.phone}</p>}
              </div>

              <Input
                type="text"
                name="college"
                placeholder="College Name"
                value={formData.college}
                onChange={handleInputChange}
                disabled={loading}
                className="w-full bg-lw-ink text-white border-white/20 placeholder:text-white/50 focus-visible:ring-lw-red focus-visible:ring-offset-0"
                aria-label="College Name"
              />

              <Input
                type="text"
                name="query"
                placeholder="Your Query"
                value={formData.query}
                onChange={handleInputChange}
                disabled={loading}
                className="w-full bg-lw-ink text-white border-white/20 placeholder:text-white/50 focus-visible:ring-lw-red focus-visible:ring-offset-0 min-h-[80px]"
                aria-label="Your Query"
              />

              <Button
                onClick={handleSubmit}
                disabled={loading}
                className="w-full bg-lw-red hover:bg-lw-red-hover text-white font-bold hover:cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  'Submit Query'
                )}
              </Button>
              <p className="text-[10px] leading-snug text-white/60">
                By submitting, you agree that LinuxWorld may contact you by call, SMS, WhatsApp or email about the Summer Internship programs.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-row-2 md:hidden lg:hidden sm:block">
        <div className="mb-2">
          <Image src={heroImage} alt="LinuxWorld Summer Internship 2027" sizes="100vw" className="h-auto w-full" priority />
        </div>
      </div>

      {/* Key facts: white card bridging the black hero and the light programs section */}
      <div className="relative z-30 px-4 pb-2 bg-[linear-gradient(to_bottom,transparent_55%,rgb(var(--lw-mist))_55%)]">
        <div className="relative md:-mt-12 lg:-mt-4 bg-lw-white rounded-xl p-6 shadow-[0_10px_30px_-12px_rgb(var(--lw-ink)/0.25)] max-w-6xl border border-lw-line mx-auto">
          <div className="flex flex-col lg:flex-row justify-between items-start gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
              {/* Admission Section */}
              <div className="flex items-start gap-2 justify-start min-w-[250px]">
                <div className="flex-shrink-0 flex items-center justify-center w-8 h-8 bg-lw-red/10 rounded-lg">
                  <BsCalendarCheck className="w-5 h-5 text-lw-red" />
                </div>
                <div className="flex flex-col flex-grow min-w-0">
                  <span className="text-lw-subtle text-xs font-medium uppercase tracking-wide">
                    TENTATIVE START DATES
                  </span>
                  <span className="font-bold text-xs text-lw-ink mt-1">
                    May 2027 / June 2027 / July 2027
                  </span>
                  <Badge variant="outline" className="text-lw-body border-lw-line text-[10px] mt-2 w-fit">
                    Limited seats
                  </Badge>
                </div>
              </div>

              {/* Duration Section */}
              <div className="flex items-start gap-2 justify-start min-w-[250px]">
                <div className="flex-shrink-0 flex items-center justify-center w-8 h-8 bg-lw-red/10 rounded-lg">
                  <AiOutlineHourglass className="w-5 h-5 text-lw-red" />
                </div>
                <div className="flex flex-col flex-grow min-w-0">
                  <span className="text-lw-subtle text-xs font-medium uppercase tracking-wide">
                    DURATION SUMMER PROGRAM​
                  </span>
                  <span className="font-bold text-xs text-lw-ink mt-1">
                    6 weeks / 8 weeks
                  </span>
                </div>
              </div>

              {/* Internship Section */}
              <div className="flex items-start gap-2 justify-start min-w-[250px]">
                <div className="flex-shrink-0 flex items-center justify-center w-8 h-8 bg-lw-red/10 rounded-lg">
                  <Album className="w-6 h-6 text-lw-red" />
                </div>
                <div className="flex flex-col flex-grow min-w-0">
                  <span className="text-lw-subtle text-xs font-medium uppercase tracking-wide">
                    Internship ​
                  </span>
                  <span className="font-bold text-xs text-lw-ink mt-1">
                    Industry Recognised Internship (Project) Certificate
                  </span>
                </div>
              </div>

              {/* Training Certificate Section */}
              <div className="flex items-start gap-3 justify-start min-w-[250px]">
                <div className="flex-shrink-0 flex items-center justify-center w-8 h-8 bg-lw-red/10 rounded-lg">
                  <ShieldCheck className="w-6 h-6 text-lw-red" />
                </div>
                <div className="flex flex-col flex-grow min-w-0">
                  <span className="text-lw-subtle text-xs font-medium uppercase tracking-wide">
                    Training Certificate
                  </span>
                  <span className="font-bold text-xs text-lw-ink mt-1">
                    Training Certificate from 
                    <br></br>
                    LinuxWorld Informatics Pvt Ltd
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero2;