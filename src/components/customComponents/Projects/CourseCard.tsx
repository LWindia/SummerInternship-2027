"use client"

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Download } from 'lucide-react';
import BrochureFormDialog from './BrochureFormDialog';

interface CourseCardProps {
  title: string;
  description: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  applyLink: string;
  brochurePdfUrl: string;
  slug?: string;
}

export default function CourseCard({
  title,
  description,
  image,
  applyLink,
  brochurePdfUrl,
  slug,
}: CourseCardProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const isExternal = /^https?:\/\//.test(applyLink);

  const titleEl = (
    <h3 className="text-lg font-bold leading-snug text-red-600 mb-2">{title}</h3>
  );

  return (
    <>
      <div className="bg-white rounded-xl border-2 border-gray-200 hover:border-red-500 transition-colors duration-300 overflow-hidden flex flex-col h-full">
        <div className="relative w-full aspect-video bg-black">
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            className="w-full h-full object-contain p-2"
          />
        </div>

        <div className="p-4 flex flex-col flex-grow">
          {slug ? <Link href={`/${slug}`} className="hover:underline">{titleEl}</Link> : titleEl}
          <p className="text-sm text-gray-700 mb-4">{description}</p>

          <div className="mt-auto grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setIsDialogOpen(true)}
              className="flex items-center justify-center gap-1 rounded-md border border-red-600 px-2 py-2 text-xs font-medium text-red-600 hover:bg-red-50"
            >
              <Download className="w-3 h-3" />
              Download Brochure
            </button>
            <a
              href={applyLink}
              {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="flex items-center justify-center rounded-md bg-red-600 px-2 py-2 text-xs font-medium text-white hover:bg-red-700"
            >
              Apply Now
            </a>
          </div>
        </div>
      </div>

      <BrochureFormDialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        courseName={title}
        brochurePdfUrl={brochurePdfUrl}
      />
    </>
  );
}
