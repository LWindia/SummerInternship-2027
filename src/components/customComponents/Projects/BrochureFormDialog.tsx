"use client"

import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { track } from '@/lib/track';
import { markLeadSubmitted } from '../LeadPopup/leadStorage';
import { whatsappLink, whatsappProgramMessage } from '@/lib/contact';

interface BrochureFormDialogProps {
  isOpen: boolean;
  onClose: () => void;
  courseName: string;
  /** "" when the program has no PDF yet: the request is saved and a counsellor shares it */
  brochurePdfUrl: string;
}

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  college: string;
  query: string;
}

export default function BrochureFormDialog({
  isOpen,
  onClose,
  courseName,
  brochurePdfUrl,
}: BrochureFormDialogProps) {
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    email: '',
    phone: '',
    college: '',
    query: '',
  });
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [loading, setLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const hasPdf = brochurePdfUrl.trim() !== '';
  // Programs without a PDF keep the dialog open after submitting, to show the next step.
  const [requested, setRequested] = useState(false);

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      setRequested(false);
      setSubmitStatus('idle');
      onClose();
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<FormData> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = 'Phone number must be 10 digits';
    }
    if (!formData.college.trim()) {
      newErrors.college = 'College name is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name as keyof FormData]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const downloadPdf = () => {
    const link = document.createElement('a');
    link.href = brochurePdfUrl;
    link.download = `${courseName.replace(/\s+/g, '_')}_Brochure.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setSubmitStatus('idle');

    try {
      // Submit form data to Google Sheets via API
      const response = await fetch('/api/submit-brochure', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          courseName,
          ...(hasPdf ? {} : { query: [formData.query, 'Brochure requested (PDF not yet on website)'].filter(Boolean).join(' | ') }),
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to submit form');
      }

      setSubmitStatus('success');
      markLeadSubmitted();

      if (!hasPdf) {
        track('brochure_request', { program: courseName });
        setFormData({ fullName: '', email: '', phone: '', college: '', query: '' });
        setRequested(true);
        return;
      }

      track('brochure_download', { program: courseName });
      // Download PDF after successful submission
      setTimeout(() => {
        downloadPdf();
        // Close dialog after download
        setTimeout(() => {
          setFormData({
            fullName: '',
            email: '',
            phone: '',
            college: '',
            query: '',
          });
          setSubmitStatus('idle');
          onClose();
        }, 1000);
      }, 500);
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="bg-lw-white border-lw-line text-lw-ink max-w-md">
        <DialogHeader>
          <DialogTitle className="text-lw-ink text-xl">
            Download Brochure - {courseName}
          </DialogTitle>
        </DialogHeader>

        {requested ? (
          <div className="mt-4 space-y-4 text-sm">
            <p className="rounded bg-green-100 p-3 text-green-800">
              Thank you! Our counsellor will share the {courseName} brochure with you on your email / WhatsApp shortly.
            </p>
            <p className="text-lw-body">Want it sooner? Message us on WhatsApp and we will send it right away.</p>
            <a
              href={whatsappLink(whatsappProgramMessage(courseName) + ' Please share the brochure.')}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track('whatsapp_click', { placement: 'brochure_dialog', program: courseName })}
              className="flex w-full items-center justify-center gap-2 rounded-md bg-[#25D366] px-4 py-2.5 font-semibold text-lw-ink hover:bg-[#1ebe5b]"
            >
              <FaWhatsapp className="h-5 w-5" aria-hidden />
              Get the brochure on WhatsApp
            </a>
          </div>
        ) : (
        <div className="space-y-4 mt-4">
          {submitStatus === 'success' && (
            <div className="p-3 bg-green-100 text-green-800 rounded text-sm">
              Thank you! Your brochure is downloading...
            </div>
          )}

          {submitStatus === 'error' && (
            <div className="p-3 bg-lw-red/5 text-lw-red rounded border border-lw-red/20 text-sm">
              Error submitting form. Please try again.
            </div>
          )}

          <div>
            <Input
              type="text"
              name="fullName"
              placeholder="Full Name"
              aria-label="Full Name"
              value={formData.fullName}
              onChange={handleInputChange}
              disabled={loading}
              className="w-full bg-lw-white text-lw-ink border-lw-line placeholder:text-lw-subtle focus-visible:ring-lw-red"
            />
            {errors.fullName && (
              <p className="text-lw-red text-sm mt-1">{errors.fullName}</p>
            )}
          </div>

          <div>
            <Input
              type="email"
              name="email"
              placeholder="Email Address"
              aria-label="Email Address"
              value={formData.email}
              onChange={handleInputChange}
              disabled={loading}
              className="w-full bg-lw-white text-lw-ink border-lw-line placeholder:text-lw-subtle focus-visible:ring-lw-red"
            />
            {errors.email && (
              <p className="text-lw-red text-sm mt-1">{errors.email}</p>
            )}
          </div>

          <div>
            <Input
              type="tel"
              name="phone"
              placeholder="Mobile Number"
              aria-label="Mobile Number"
              value={formData.phone}
              onChange={handleInputChange}
              disabled={loading}
              maxLength={10}
              className="w-full bg-lw-white text-lw-ink border-lw-line placeholder:text-lw-subtle focus-visible:ring-lw-red"
            />
            {errors.phone && (
              <p className="text-lw-red text-sm mt-1">{errors.phone}</p>
            )}
          </div>

          <div>
            <Input
              type="text"
              name="college"
              placeholder="College Name"
              aria-label="College Name"
              value={formData.college}
              onChange={handleInputChange}
              disabled={loading}
              className="w-full bg-lw-white text-lw-ink border-lw-line placeholder:text-lw-subtle focus-visible:ring-lw-red"
            />
            {errors.college && (
              <p className="text-lw-red text-sm mt-1">{errors.college}</p>
            )}
          </div>

          <div>
            <textarea
              name="query"
              placeholder="Your Query (Optional)"
              aria-label="Your Query (Optional)"
              value={formData.query}
              onChange={handleInputChange}
              disabled={loading}
              rows={3}
              className="w-full bg-lw-white text-lw-ink border border-lw-line rounded-md px-3 py-2 placeholder:text-lw-subtle focus:border-lw-red focus:ring-2 focus:ring-lw-red/30 focus:outline-none resize-none"
            />
          </div>

          <Button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full bg-lw-red hover:bg-lw-red-hover text-white font-bold"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 animate-spin" />
                Submitting...
              </>
            ) : (
              hasPdf ? 'Download Brochure' : 'Request Brochure'
            )}
          </Button>
          <p className="text-[11px] leading-snug text-lw-subtle">
            By submitting, you agree that LinuxWorld Informatics Pvt. Ltd. may contact you by call, SMS, WhatsApp or email about the Summer Internship programs.
          </p>
        </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

