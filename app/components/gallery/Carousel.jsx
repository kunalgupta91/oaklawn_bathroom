"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useState, useEffect } from "react";

const images = [
  "/1.png",
  "/1.png",
  "/1.png",
  "/1.png",
  "/1.png",
  "/1.png",
  "/1.png",
  "/1.png",
  "/1.png",
  "/1.png",
];

const Carousel = () => {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setIsTransitioning(true);
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(timer);
  }, [isTransitioning]);

  const getVisibleSlides = () => {
    const visibleIndices = [-2, -1, 0, 1, 2];
    return visibleIndices.map((offset) => {
      const index = (currentIndex + offset + images.length) % images.length;
      return { index, image: images[index] };
    });
  };

  const getSlideStyles = (position) => {
    const base =
      "absolute transition-all duration-700 ease-in-out transform-gpu";
    const positions = {
      "-2": "left-[20%] -translate-x-[80%] opacity-40 scale-75 z-10",
      "-1": "left-[33%] -translate-x-[66%] opacity-70 scale-85 z-20",
      0: "left-1/2 -translate-x-1/2 opacity-100 scale-100 z-30",
      1: "left-[66%] -translate-x-[33%] opacity-70 scale-85 z-20",
      2: "left-[80%] -translate-x-[20%] opacity-40 scale-75 z-10",
    };
    return `${base} ${positions[position] || ""}`;
  };

  const getImageSize = (position) => {
    const base = "transition-all duration-700 ease-in-out";
    switch (position) {
      case -2:
      case 2:
        return `${base} w-[24vw] md:w-[17vw] 3xl:w-[20vw] h-[15vh] md:h-[55vh] 2xl:h-[57vh] 3xl:h-[60vh]`;
      case -1:
      case 1:
        return `${base} w-[35vw] md:w-[22vw] 3xl:w-[25vw] h-[25vh] md:h-[65vh] 2xl:h-[67vh] 3xl:h-[70vh]`;
      case 0:
        return `${base} w-[54vw] md:w-[27vw] 3xl:w-[30vw] h-[35vh] md:h-[75vh] 2xl:h-[77vh] 3xl:h-[80vh]`;
      default:
        return `${base} w-[17vw] 3xl:w-[20vw] h-[25vh] md:h-[55vh] 2xl:h-[57vh] 3xl:h-[60vh]`;
    }
  };

  return (
    <div className="relative w-full h-[40vh] md:h-[85vh] overflow-hidden">
      <div className="relative z-20 w-full h-full flex items-center">
        {getVisibleSlides().map(({ index, image }, arrayIndex) => {
          const position = arrayIndex - 2;

          return (
            <div
              key={index}
              className={getSlideStyles(position)}
              onTransitionEnd={() => setIsTransitioning(false)}
            >
              <div
                className={`relative ${getImageSize(position)}`}
                onClick={() => router.push("/gallery")}
              >
                <Image
                  src={`/gallery${image}`}
                  alt={`Slide ${index + 1}`}
                  fill
                  className="rounded-[20px] md:rounded-[30px] object-cover shadow-lg shadow-black/80 transition-all duration-700 ease-in-out"
                  priority
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Carousel;
