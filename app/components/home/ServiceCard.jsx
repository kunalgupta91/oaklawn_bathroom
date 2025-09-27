"use client"; // Add this at the very top

import { useState } from "react";
import Image from "next/image";

export default function ServiceCard({ title, description, image }) {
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
    setIsOpen(false);
  };

  return (
    <>
      <div className="bg-white rounded-xl shadow-lg shadow-gray-300 overflow-hidden w-full">
        <Image
          src={image}
          alt={title}
          width={1000}
          height={1000}
          className="w-full h-48 object-cover"
        />
        <div className="p-4 relative text-left">
          <h3 className="text-2xl font-bold text-gray-800 mt-4">{title}</h3>
          <p className="text-gray-600 mt-2">{description}</p>
          <button
            onClick={() => setIsOpen(true)}
            className="mt-4 w-full bg-newOceanGreen text-white px-4 py-2 rounded-md border border-transparent hover:bg-white hover:text-[#6293EE] hover:border-[#6293EE] transition"
          >
            Book Now
          </button>
        </div>
      </div>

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
                <label className="block text-gray-700 text-left">Name</label>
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
                <label className="block text-gray-700 text-left">Phone Number</label>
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
                <label className="block text-gray-700 text-left">Email Address</label>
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
                <label className="block text-gray-700 text-left">Service Name</label>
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
                className="w-full bg-newOceanGreen text-white px-4 py-2 rounded-md border border-transparent hover:bg-white hover:text-[#6293EE] hover:border-[#6293EE] transition"
              >
                Book Now
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
