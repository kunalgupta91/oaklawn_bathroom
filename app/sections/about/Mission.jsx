"use client";
import Image from "next/image";
import React from "react";

const values = [
  { label: "Insured", icon: "/assets/values/badge.png" },
  { label: "Customer Satisfaction", icon: "/assets/values/hands.png" },
  { label: "Quality Workmanship", icon: "/assets/values/thumbs.png" },
  { label: "Integrity & Transparency", icon: "/assets/values/thumbs.png" },
  { label: "Timely Completion", icon: "/assets/values/time.png" },
];

const Mission = () => {
  return (
    <section className="py-[6vw] md:py-[4vw] bg-white text-newNavyBlue">
      {/* Heading */}
      <h2 className="text-3xl font-semibold text-center mb-16 font-montserrat tracking-wide">
        OUR MISSION & VALUES
      </h2>

      {/* Mission + Vision */}
      <div className="flex flex-col lg:flex-row items-center justify-between w-8/12 mx-auto gap-12 mb-16">
        {/* Mission */}
        <div className="lg:w-1/2 text-center">
          <Image
            src="/assets/target 1.png"
            alt="Our Mission"
            width={100}
            height={100}
            className="mx-auto mb-6"
          />
          <h3 className="text-2xl md:text-[28px] font-bold mb-4 font-montserrat">
            OUR MISSION
          </h3>
          <p className="text-sm md:text-[14px] text-[#0000007f] font-medium max-w-[400px] mx-auto font-montserrat">
            Our mission is to turn ordinary bathrooms into beautiful, relaxing
            spaces. With expert craftsmanship and care, we aim to exceed
            expectations and create results that truly delight.
          </p>
        </div>

        {/* Vision */}
        <div className="lg:w-1/2 text-center">
          <Image
            src="/assets/sight 1.png"
            alt="Our Vision"
            width={100}
            height={100}
            className="mx-auto mb-6"
          />
          <h3 className="text-2xl md:text-[28px] font-bold mb-4 font-montserrat">
            OUR VISION
          </h3>
          <p className="text-sm md:text-[14px] text-[#0000007f] font-medium max-w-[400px] mx-auto font-montserrat">
            Our vision is to be the top choice for bathroom remodeling by
            delivering excellent craftsmanship, outstanding service, and
            innovative solutions that exceed client expectations.
          </p>
        </div>
      </div>

      {/* Our Values */}
      <div className="border-t-4 border-t-newOceanGreen rounded-lg w-11/12 mx-auto py-8 mt-[8vw] md:mt-[6vw]">
        <h3 className="text-xl md:text-2xl font-semibold text-center font-montserrat mb-10">
          Our <span className="text-[#6293EE]">Values</span>
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8">
          {values.map((val, i) => (
            <div key={i} className="text-center">
              <div className="flex items-center justify-center mx-auto mb-4">
                <Image
                  src={val.icon}
                  alt={val.label}
                  width={10000}
                  height={10000}
                  className="w-[5vw] h-[5vw] md:w-[4vw] md:h-[4vw]"
                />
              </div>
              <p className="text-base font-medium text-black font-montserrat">
                {val.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Mission;
