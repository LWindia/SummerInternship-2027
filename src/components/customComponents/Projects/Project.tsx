import React from 'react';
import { Khand, Poppins } from 'next/font/google';
import CourseCard from './CourseCard';
import { courses } from './coursesData';
import WhatsAppCTA from '../Whatsapp/WhatsAppCTA';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400']
});
const khandFont = Khand({
  subsets: ['latin'],
  weight: ['700']
});

// Homepage program grid. Order and content: coursesData.ts (PROGRAM_ORDER).
export default function GitiProjects(): JSX.Element {
  return (
    <section className="relative bg-lw-mist scroll-mt-20" id="Projects" aria-labelledby="programs-heading">
      <div className="w-full text-center pt-12 pb-8 px-4">
        <p className={`text-xs font-bold uppercase tracking-[0.3em] text-lw-red ${poppins.className}`}>
          Summer Internship 2027 Programs
        </p>
        <h2 id="programs-heading" className={`text-3xl md:text-4xl mt-2 text-lw-ink ${khandFont.className}`}>
          4–6 Weeks Summer Industrial Training with Live Projects
        </h2>
        <p className={`mt-2 text-lw-body text-sm md:text-lg ${poppins.className}`}>
          Gain Hands-On Experience in Trending Technologies and Boost Your Career Opportunities
        </p>
      </div>

      <div className="container mx-auto max-w-7xl px-4 pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map(({ id, ...course }) => (
            <CourseCard key={id} {...course} />
          ))}
        </div>

        {/* Help for students who have not picked a program yet */}
        <div className="mt-10 flex flex-col items-center gap-4 rounded-xl border border-lw-line bg-lw-white p-5 text-center md:flex-row md:justify-between md:p-6 md:text-left">
          <div>
            <p className="text-xl font-bold text-lw-ink md:text-2xl">Not sure which program is right for you?</p>
            <p className={`mt-1 text-sm text-lw-body ${poppins.className}`}>
              Tell us your branch, year and interests. A counsellor will suggest the program that fits your career goals.
            </p>
          </div>
          <WhatsAppCTA placement="programs_section" label="Ask a counsellor on WhatsApp" className="w-full shrink-0 md:w-auto" />
        </div>
      </div>
    </section>
  );
}
