import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { optimizedSrc } from '@/lib/optimizedImage';

interface ImageSlideshowProps {
  images: string[]; // Array of image URLs (strings)
}


const ImageSlideshow: React.FC<ImageSlideshowProps> = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3000); // Change image every 2 seconds

    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <div className="w-full h-full relative overflow-hidden rounded-lg">
      <AnimatePresence mode="wait">
        <motion.img
          key={currentIndex}
          // Resized WebP (the originals are up to 1.4 MB); lazy because the
          // testimonials sit far below the fold.
          src={optimizedSrc(images[currentIndex], 640)}
          alt={`Slide ${currentIndex + 1}`}
          className="w-full h-48 object-fit"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 2 }}
          loading="lazy"
          decoding="async"
        />
      </AnimatePresence>
    </div>
  );
};

export default ImageSlideshow;