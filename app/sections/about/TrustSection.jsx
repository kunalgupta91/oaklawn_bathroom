"use client";
import React from "react";

const stats = [
  { value: "5+", label: "Years in Business" },
  { value: "150+", label: "Bathrooms Remodeled" },
  { value: "85%", label: "Customer Satisfaction Rate" },
];

const TrustSection = () => {
  return (
    <section className="py-[6vw] md:py-[4vw] bg-white text-newNavyBlue">
      {/* Heading */}
      <h2 className="text-[18px] md:text-[28px] font-semibold text-center font-montserrat mb-5">
        Why Home Owners Trust Us?
      </h2>

      {/* Stats Container */}
      <div className="border border-[#000000b2] rounded-lg shadow-lg p-6 md:p-10 bg-white max-w-[60vw] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#d9d9d9]">
          {stats.map((item, index) => (
            <div key={index} className="py-6 px-4 text-center">
              <h3 className="text-[40px] md:text-[64px] font-semibold font-montserrat leading-tight text-black">
                {item.value}
              </h3>
              <p className="text-[14px] text-[#0000007f] font-medium font-montserrat">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
