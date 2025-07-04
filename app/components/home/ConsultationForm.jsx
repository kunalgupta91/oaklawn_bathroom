"use client";
import { useState } from "react";

export default function ConsultationForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-white rounded-xl rounded-t-[1.5rem] px-5 md:px-10 py-[2vh] md:py-[4vh] shadow-lg w-full max-w-xl text-black border-t-8 border-newOceanGreen relative md:mt-0 mt-10">
      <h3 className="text-newOceanGreen font-bold text-3xl text-center mb-1">
        Book Free Consultation
      </h3>
      <p className="text-center text-lg tracking-wide text-gray-700 mb-6">
        Get expert advice and a custom quote in minutes.
      </p>

      <form className="space-y-4">
        <div>
          <label className="block mb-1 text-sm font-medium text-gray-700">
            Name
          </label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-md outline-none focus:ring-2 focus:ring-newOceanGreen"
          />
        </div>
        <div>
          <label className="block mb-1 text-sm font-medium text-gray-700">
            Phone Number
          </label>
          <input
            type="text"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-md outline-none focus:ring-2 focus:ring-newOceanGreen"
          />
        </div>
        <div>
          <label className="block mb-1 text-sm font-medium text-gray-700">
            Email Address
          </label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-md outline-none focus:ring-2 focus:ring-newOceanGreen"
          />
        </div>
        <div>
          <label className="block mb-1 text-sm font-medium text-gray-700">
            Service Needed
          </label>
          <select
            name="service"
            value={form.service}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-md outline-none focus:ring-2 focus:ring-newOceanGreen"
          >
            <option value="">Select a service</option>
            <option value="plumbing">Plumbing</option>
            <option value="tiling">Tiling</option>
          </select>
        </div>
        <button
          type="submit"
         className="bg-newOceanGreen hover:bg-white hover:text-[#6293EE] border border-transparent hover:border-[#6293EE] w-full py-2 text-white font-semibold rounded-md transition"

        >
          Book Now
        </button>
      </form>
    </div>
  );
}
