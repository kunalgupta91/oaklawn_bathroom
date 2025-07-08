"use client";
import React, { useRef } from "react";
import Image from "next/image";
import {
  Navigation,
  Pagination,
  Scrollbar,
  A11y,
  Autoplay,
} from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/swiper-bundle.css";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";

export function ProductsComponent() {
  const projectsData = [
    {
      id: 1,
      title: "Project 1",
      description:
        "Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. ",
      beforeImg: "/products/1_old.png", // your real image path
      afterImg: "/products/1.png", // your real image path
    },
    {
      id: 2,
      title: "Project 2",
      description:
        "Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. ",
      beforeImg: "/products/1_old.png", // your real image path
      afterImg: "/products/1.png", // your real image path
    },
  ];

  return (
    <div className="relative py-[6vw]">
      <Swiper
        slidesPerView={1}
        modules={[Navigation, Pagination, Scrollbar, A11y, Autoplay]}
        pagination={{ clickable: true }}
        loop={true}
        autoplay={{
          interval: 3000,
          disableOnInteraction: false,
        }}
        className="w-[98vw]"
      >
        {projectsData?.map((item, i) => (
          <SwiperSlide key={i} className="pb-12">
            {" "}
            <div className="text-center px-4 md:px-12 max-w-5xl mx-auto">
              <p className="text-sm font-semibold text-gray-500 tracking-wide mb-4">
                BEFORE & AFTER
              </p>
              <div className="relative w-full max-w-5xl mx-auto h-auto">
                {/* Before Image (Left) */}
                <div className="absolute top-1/2 -translate-y-1/2 left-0 w-[60%] aspect-[4/3] rounded-xl overflow-hidden z-10 shadow-md">
                  <Image
                    src={item.beforeImg}
                    alt="Before"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-[#8D9DB4]/50 z-20" />
                  <p className="absolute top-5 left-5 text-white md:text-xl font-semibold z-30">
                    Before
                  </p>
                </div>

                {/* After Image (Right and Overlapping) */}
                <div className="relative ml-auto w-[70%] aspect-[4/3] rounded-xl overflow-hidden z-20 shadow-lg">
                  <Image
                    src={item.afterImg}
                    alt="After"
                    fill
                    className="object-cover"
                  />
                  <p className="absolute top-5 left-5 text-white md:text-xl font-semibold z-30">
                    After
                  </p>
                </div>
              </div>

              {/* Project Title and Description */}
              <h3 className="mt-8 text-3xl font-semibold">{item.title}</h3>
              <p className="mt-1.5 text-gray-600 leading-relaxed text-sm md:text-base">
                {item.description}
              </p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

export default ProductsComponent;
