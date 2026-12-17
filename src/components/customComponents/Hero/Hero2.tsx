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

      const data = await response.json();
      console.log('Form submitted successfully:', data);
      setSubmitStatus("success");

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
    <div className="h-full mx-auto w-full">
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
          <div className="bg-black border-2 border-white p-6 rounded-lg shadow-lg w-full relative z-10">
            <h2 className="text-2xl mb-4 text-center text-white">Contact Us</h2>

            {submitStatus === "success" && (
              <div className="mb-4 p-2 bg-green-100 text-green-800 rounded">
                Thank you! Your query has been submitted.
              </div>
            )}

            {submitStatus === "error" && (
              <div className="mb-4 p-2 bg-red-100 text-red-800 rounded">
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
                  className="w-full bg-black text-white border-white placeholder:text-gray-400 focus:ring-white"
                  aria-label="Full Name"
                />
                {errors.fullName && <p className="text-red-500 text-sm">{errors.fullName}</p>}
              </div>

              <div>
                <Input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleInputChange}
                  disabled={loading}
                  className="w-full bg-black text-white border-white placeholder:text-gray-400 focus:ring-white"
                  aria-label="Email Address"
                />
                {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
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
                  className="w-full bg-black text-white border-white placeholder:text-gray-400 focus:ring-white"
                  aria-label="Phone Number"
                />
                {errors.phone && <p className="text-red-500 text-sm">{errors.phone}</p>}
              </div>

              <Input
                type="text"
                name="college"
                placeholder="College Name"
                value={formData.college}
                onChange={handleInputChange}
                disabled={loading}
                className="w-full bg-black text-white border-white placeholder:text-gray-400 focus:ring-white"
                aria-label="College Name"
              />

              <Input
                type="text"
                name="query"
                placeholder="Your Query"
                value={formData.query}
                onChange={handleInputChange}
                disabled={loading}
                className="w-full bg-black text-white border-white placeholder:text-gray-400 focus:ring-white min-h-[80px]"
                aria-label="Your Query"
              />

              <Button
                onClick={handleSubmit}
                disabled={loading}
                className="w-full bg-red-600 hover:bg-red-700 text-white hover:cursor-pointer border border-white"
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
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-row-2 md:hidden lg:hidden sm:block">
        <div className="mb-2">
          <Image src={heroImage} alt="LinuxWorld Summer Internship 2027" sizes="100vw" className="h-auto w-full" priority />
        </div>
      </div>

      <div className="relative md:-mt-12 lg:-mt-4 z-30">
        <div className="bg-black rounded-lg p-6 shadow-lg max-w-6xl border border-white mx-auto">
          <div className="flex flex-col lg:flex-row justify-between items-start gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
              {/* Admission Section */}
              <div className="flex items-start gap-2 justify-start min-w-[250px]">
                <div className="flex-shrink-0 flex items-center justify-center w-8 h-8 bg-red-50 rounded-lg">
                  <BsCalendarCheck className="w-5 h-5 text-[#ff0000]" />
                </div>
                <div className="flex flex-col flex-grow min-w-0">
                  <span className="text-white text-xs font-medium uppercase tracking-wide">
                    TENTATIVE START DATES
                  </span>
                  <span className="font-bold text-xs text-white mt-1">
                    May 2027 / June 2027 / July 2027
                  </span>
                  <Badge variant="outline" className="text-[#ff0000] border-red-200 text-[10px] mt-2 w-fit">
                    Limited seats
                  </Badge>
                </div>
              </div>

              {/* Duration Section */}
              <div className="flex items-start gap-2 justify-start min-w-[250px]">
                <div className="flex-shrink-0 flex items-center justify-center w-8 h-8 bg-red-50 rounded-lg">
                  <AiOutlineHourglass className="w-5 h-5 text-[#ff0000]" />
                </div>
                <div className="flex flex-col flex-grow min-w-0">
                  <span className="text-white text-xs font-medium uppercase tracking-wide">
                    DURATION SUMMER PROGRAM​
                  </span>
                  <span className="font-bold text-xs text-white mt-1">
                    6 weeks / 8 weeks
                  </span>
                </div>
              </div>

              {/* Internship Section */}
              <div className="flex items-start gap-2 justify-start min-w-[250px]">
                <div className="flex-shrink-0 flex items-center justify-center w-8 h-8 bg-red-50 rounded-lg">
                  <Album className="w-6 h-6 text-[#ff0000]" />
                </div>
                <div className="flex flex-col flex-grow min-w-0">
                  <span className="text-white text-xs font-medium uppercase tracking-wide">
                    Internship ​
                  </span>
                  <span className="font-bold text-xs text-white mt-1">
                    Industry Recognised Internship (Project) Certificate
                  </span>
                </div>
              </div>

              {/* Training Certificate Section */}
              <div className="flex items-start gap-3 justify-start min-w-[250px]">
                <div className="flex-shrink-0 flex items-center justify-center w-8 h-8 bg-red-50 rounded-lg">
                  <ShieldCheck className="w-6 h-6 text-[#ff0000]" />
                </div>
                <div className="flex flex-col flex-grow min-w-0">
                  <span className="text-white text-xs font-medium uppercase tracking-wide">
                    Training Certificate
                  </span>
                  <span className="font-bold text-xs text-white mt-1">
                    Training Certificate from 
                    <br></br>
                    LinuxWorld Informatics Pvt Ltd
                  </span>
                </div>
              </div>
            </div>

            {/* Button Section */}
            <div className="flex items-center justify-center lg:border-l lg:pl-6 w-full lg:w-auto mt-6 lg:mt-0">
              <div className="flex flex-col items-center justify-center w-full lg:w-auto">
                <a href="/application-form" target="_blank" rel="noopener noreferrer" className="w-full lg:w-auto">
                  <Button className="bg-[#ff0000] w-full lg:w-auto text-sm py-6 px-8 hover:bg-[#ff0000]/90 hover:shadow-lg transition-all duration-300">
                    Apply Now
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero2;