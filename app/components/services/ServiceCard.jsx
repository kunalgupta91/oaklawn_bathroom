// components/ServiceCard.jsx
import Image from "next/image";
import React from "react";

const ServiceCard = ({ image, title, description, index }) => {
  return (
    <div
      className={`flex flex-col ${
        index % 2 !== 0 ? "md:flex-row-reverse" : "md:flex-row"
      } gap-[4vw] p-6`}
    >
      <div className="md:w-1/2">
        <Image
          src={image}
          alt={title}
          width={600}
          height={400}
          className="rounded-lg w-full h-auto object-cover"
        />
      </div>
      <div className="md:w-1/2 flex flex-col justify-between">
        <div className="flex items-start gap-4">
          <Image
            src={"/assets/bathtub.png"}
            alt="Bathtub"
            width={1000}
            height={1000}
            className="w-[3vw]"
          />
          <div>
            <h3 className="text-2xl font-semibold text-black mb-2">{title}</h3>
            <p className="text-[#0000007f] text-lg">{description}</p>
          </div>
        </div>
        <button className="ml-[3vw] mt-6 bg-[#6293EE] text-white px-6 py-2 rounded-md w-fit hover:bg-white hover:text-[#6293EE] border border-transparent hover:border-[#6293EE]">
          Book Now
        </button>
      </div>
    </div>
  );
};

export default ServiceCard;
