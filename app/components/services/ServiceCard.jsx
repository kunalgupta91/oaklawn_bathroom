"use client"; // Make this a Client Component

import Image from "next/image";
import React, { useState } from "react";

const ServiceCard = ({ image, title, description, index }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: title,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
    setIsOpen(false); // Close modal after submission
  };

  return (
    <>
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
          <button
            onClick={() => setIsOpen(true)}
            className="ml-[3vw] mt-6 bg-[#6293EE] text-white px-6 py-2 rounded-md w-fit hover:bg-white hover:text-[#6293EE] border border-transparent hover:border-[#6293EE]"
          >
            Book Now
          </button>
        </div>
      </div>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md relative">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-800 font-bold text-lg"
            >
              &times;
            </button>
            <h2 className="text-2xl font-bold mb-4">Book Service</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-gray-700">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded-md px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-[#6293EE]"
                />
              </div>
              <div>
                <label className="block text-gray-700">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded-md px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-[#6293EE]"
                />
              </div>
              <div>
                <label className="block text-gray-700">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded-md px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-[#6293EE]"
                />
              </div>
              <div>
                <label className="block text-gray-700">Service Name</label>
                <input
                  type="text"
                  name="service"
                  value={formData.service}
                  readOnly
                  className="w-full border border-gray-300 rounded-md px-3 py-2 mt-1 bg-gray-100 cursor-not-allowed"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#6293EE] text-white px-4 py-2 rounded-md border border-transparent hover:bg-white hover:text-[#6293EE] hover:border-[#6293EE] transition"
              >
                Book Now
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default ServiceCard;
