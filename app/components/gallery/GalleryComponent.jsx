"use client";
import React, { useState } from "react";
import Carousel from "./Carousel";

const categories = [
  "All",
  "Modern Bathrooms",
  "Classic",
  "Small Space Remodels",
  "Luxury Suites",
  "Walk-in Showers",
];

const GalleryComponent = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const handleCategoryClick = (category) => {
    setActiveCategory(category);
    if (onFilterChange) onFilterChange(category); // pass selected category up if needed
  };

  return (
    <div className="flex flex-col items-center px-[4vw] md:px-[3vw] py-[6vw]">
      <h2 className="text-3xl font-semibold mb-4">Gallery</h2>
      {/* <div className="flex flex-wrap justify-center gap-4">
        {categories.map((category) => (
          <button
            key={category}
            className={`px-5 py-2 rounded-full border text-sm font-medium transition-all duration-300 ${
              activeCategory === category
                ? "bg-newOceanGreen text-white border-transparent"
                : "bg-white text-black border-black hover:border-newOceanGreen hover:bg-newOceanGreen hover:text-white"
            }`}
            onClick={() => handleCategoryClick(category)}
          >
            {category}
          </button>
        ))}
      </div> */}
      <Carousel />
    </div>
  );
};

export default GalleryComponent;
