"use client";

import { useState, useEffect } from 'react';

const RollingText = () => {
  const words = ["Modern Sanctuary", "Luxury Space", "Peaceful Retreat", "Stylish Haven"];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % words.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-[40px] overflow-hidden inline-block align-middle relative w-fit text-center">
      <div
        className="flex flex-col transition-transform duration-500 ease-in-out text-center"
        style={{ transform: `translateY(-${index * 40}px)` }}
      >
        {words.map((word, i) => (
          <div
            key={i}
            className="h-[40px] flex items-center text-blue-500 font-semibold text-xl text-center text-new"
          >
            {word}
          </div>
        ))}
      </div>
    </div>
  );
};

export default RollingText;
