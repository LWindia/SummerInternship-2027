"use client"

import React from "react";
import { Button } from "@/components/ui/button";
import { optimizedSrc } from "@/lib/optimizedImage";

import { Youtube,Instagram ,Linkedin ,Globe ,Cpu ,KeyRound  } from 'lucide-react';


import MapScroll from "./MapScroll";
import { Inter,Khand,Poppins } from 'next/font/google'
const poppins = Poppins({
   subsets: ['latin'],
   weight: ['400']
})
const khandFont = Khand({
  subsets: ['latin'],
  weight: ['700']
})
const Map = () => {
  return (
    <section className="w-full bg-lw-ink py-10 md:py-16">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 justify-center gap-0">
<div className="h-full pb-0 lg:py-10 lg:pl-0 lg:pr-4 space-y-6">
            <div className="relative p-8 md:p-0 z-10 pt-8 text-white space-y-5">
  {/* Main Content Stack */}
  <div className="space-y-2">
    <h1 className={`text-3xl lg:text-4xl xl:text-4xl  text-center md:text-left md:block text-white tracking-tight ${khandFont.className}`}>
      Engineering Students from across India participate
    </h1>
    <p className={`text-lg lg:text-2xl text-white/80 text-center md:text-left md:block ${poppins.className}`}>
      Gain Real-World Experience Through Industry-Oriented Summer Training 2027 Programs with Live Projects
    </p>
  </div>

  {/* Apply Now Button - Centered on Mobile */}


  <div className="hidden md:block">
    <MapScroll />
  </div>
  <div className="hidden md:flex pt-4 justify-center">
    <a href="/application-form">
    <Button
                size="lg"
                className={`bg-lw-red hover:bg-lw-red-hover text-white font-bold transition-colors duration-300 px-10 py-3 rounded-md text-lg ${khandFont.className}`}
               
              >
               Apply Now
              </Button>
              </a>
  </div>

  
</div>
</div>


<div className="w-full h-full flex flex-col justify-center">
  <img
    src={optimizedSrc("/assets/map/map.png", 1080)}
    alt="Map of colleges across India whose students participate"
    loading="lazy"
    decoding="async"
    className="w-full h-[400px] lg:h-[550px]"
  />
  <div className=" md:hidden md:mt-4 pt-4">
             <MapScroll/>
             </div>
</div>


<div className="flex lg:hidden mt-8 justify-center md:hidden">
    <a href="/application-form">
    <Button
                size="lg"
                className="bg-lw-red hover:bg-lw-red-hover text-white font-bold transition-colors duration-300 px-8 py-3 rounded-lg"
               
              >
               Apply Now
              </Button>
              </a>
  </div>

      </div>
     
    
    </section>
  );
};

export default Map;