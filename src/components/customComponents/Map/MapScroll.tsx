"use client";
import React from 'react';
import { Khand, Poppins } from 'next/font/google';

const khandFont = Khand({
  subsets: ['latin'],
  weight: ['700'],
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400'],
});

const boxes = [
  {
    title: "Summer Training & Internship Program 2027",
    description:
      "LinuxWorld Informatics Pvt. Ltd. provides Summer Training and Internship Programs 2027 for B.Tech, MCA, and BCA students looking for practical IT training and real project experience. Learn from Industry Expert Mentors with real-world IT experience.",
  },
  {
    title: "Industry-Oriented Content",
    description:
      "We provide insights into the latest trends, tools, and innovations in the technology industry. Our content focuses on emerging technologies and real-world applications, helping learners stay aligned with current and future industry demands.",
  },
  {
    title: "Industry Exposure",
    description:
      "We help students understand how the tech industry actually works. Through real-world exposure, interns learn about current technologies, industry trends, and the real challenges faced by technology companies, helping them feel more confident and career-ready.",
  },
];

const MapScroll = () => {
  return (
    <div className="relative py-4">
      <div className="flex flex-wrap gap-3 justify-center">
        {boxes.map((box) => (
          <div
            key={box.title}
            className="w-full sm:w-[calc(50%-0.5rem)] rounded-lg border border-lw-line border-t-2 border-t-lw-red bg-lw-white px-5 py-6 text-center"
          >
            <h4 className={`text-lw-ink text-2xl leading-tight mb-3 ${khandFont.className}`}>{box.title}</h4>
            <p className={`text-lw-body text-[13px] leading-[1.6] ${poppins.className}`}>{box.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MapScroll;
