import React from "react";
import { Card, CardHeader } from "@/components/ui/card";
import Image from "next/image";
import { optimizedSrc } from "@/lib/optimizedImage";
import { Inter,Poppins } from 'next/font/google'
const poppins = Poppins({
   subsets: ['latin'],
   weight: ['400']
})
const mediaData = [
  {
   
    
    backgroundImage: "/assets/media/1.jpg",
  },
  {
    
    
    backgroundImage:"/assets/media/2.jpg",
  },
  {
 
   
    backgroundImage:"/assets/media/3.jpg",
  },
  {
    
    
    backgroundImage: "/assets/media/4.png",
  },
  {
   
    
    backgroundImage: "/assets/media/5.jpg",
  },
  {
    
    
    backgroundImage: "/assets/media/6.jpeg",
  },
  {
  
    backgroundImage:"/assets/media/7.jpeg",
  },
  {
    
    
    backgroundImage:"/assets/media/8.jpeg",
  },
  {
    
   
    backgroundImage: "/assets/media/9.jpg",
  },
  {
  
    
    backgroundImage:"/assets/media/10.jpg",
  },
  {
  
    backgroundImage: "/assets/media/11.jpg",
  },

  {
   
    
    backgroundImage: "/assets/media/1.jpg",
  },
 
];

export default function MediaSection() {
  return (
    <section className="w-full bg-lw-white py-14 md:py-20 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-16">
        {/* Main Container Box */}
        <div className="bg-lw-mist border border-lw-line rounded-xl p-4 sm:p-6 md:p-8 w-full max-w-6xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-6 md:mb-8">
            <span className="text-lw-ink text-3xl md:text-4xl font-bold inline-block mb-2 ">
               Get Recognised
            </span>
            <h1 className={`text-xl sm:text-xl md:text-xl font-bold text-lw-body ${poppins.className}`}>
               Summer Interns Getting Recognised In Media Across India
            </h1>
          </div>

          {/* Media Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 sm:gap-3 md:gap-4">
            {mediaData.map((media, index) => (
              <Card
                key={index}
                className="media-card group relative overflow-hidden transition-all duration-300 ease-in-out
                  h-28 sm:h-32 md:h-36 lg:h-44
                  border border-lw-line hover:border-lw-red/50
                  hover:-translate-y-1 hover:shadow-lg
                  active:scale-95 cursor-pointer
                  touch-manipulation"
              >
                {/* Image: an <img> (not a CSS background) so the browser lazy-loads it
                    only when this section scrolls near the screen */}
                {/* eslint-disable-next-line @next/next/no-img-element -- already resized by optimizedSrc */}
                <img
                  src={optimizedSrc(media.backgroundImage, 640)}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover object-left-top transition-transform duration-300 group-hover:scale-110"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-lw-ink/40 group-hover:bg-lw-ink/25 transition-all duration-300" />

                {/* Content */}
                <CardHeader className="relative h-full flex flex-col justify-center items-center p-2 sm:p-3 md:p-4">
                  <div className="relative z-10 w-full h-full flex items-center justify-center">
                    
                  </div>
                </CardHeader>

                {/* Optional: Source Name Overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-lw-ink/80 to-transparent
                  p-2 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-white text-xs text-center truncate">
                    
                  </p>
                </div>
              </Card>
            ))}





          </div>
          <Card
  className="relative bg-transparent shadow-none mt-2 border-[0px] overflow-hidden h-8
    "
>
  {/* Background Overlay */}
  <div className="absolute inset-0 " />

  <div className="flex-grow flex items-end flex-col justify-center">
    {/* Centered Text */}
    <p className="text-lw-red font-semibold text-center">And many more...</p>

  
  </div>
</Card>
        </div>
        
      </div>

    

      {/* Optional: Add custom styles */}
      <style jsx global>{`
        .media-card-container {
          perspective: 1000px;
        }

        @media (hover: hover) {
          /* scoped to media cards: an unscoped .group rule lifted every hover group on the page */
          .media-card:hover {
            transform: translateY(-4px) scale(1.01);
            box-shadow: 0 10px 20px rgb(var(--lw-ink) / 0.2);
          }
        }

        @media (max-width: 640px) {
          .media-card:active {
            transform: scale(0.98);
          }
        }

        .image-loading {
          opacity: 0;
          transition: opacity 0.3s ease-in-out;
        }

        .image-loaded {
          opacity: 1;
        }
      `}</style>
    </section>
  );
}
;