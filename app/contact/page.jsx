"use client";
import React from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import ConsultationForm from "../components/home/ConsultationForm";
import { Button } from "../components/utils/ReusableHero";

const ContactSection = () => {
  return (
    <section
      className="relative bg-cover bg-center bg-no-repeat py-[6vw] text-white pt-[150px] "
      style={{ backgroundImage: "url('/bathroom.png')" }}
    >
      <div className="bg-newNavyBlue/60 absolute inset-0 z-0" />
      <div className="relative z-10 flex flex-col items-center mb-[5vw] p-[10px] ">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Get In Touch With Us
        </h1>
        <p className="text-lg md:text-xl mb-6">
          We&d love to discuss your dream bathroom{" "}
        </p>
        <Button
          text={"Contact Us"}
          onClick={() => console.log("Contact Us clicked")}
        />
      </div>
      <div className="relative z-10 w-[80vw] mx-auto grid md:grid-cols-2 gap-8 items-center">
        {/* Left - Info */}
        <div className="space-y-[3vw]">
          <ContactInfoItem Icon={Phone} label="Phone" value="+1 773-378-9922" />
          <ContactInfoItem Icon={Mail} label="Email" value="Oaklawnbathroomremodel@gmail.com" />
          <ContactInfoItem Icon={MapPin} label="Address" value="Oak Lawn, IL" />
        </div>

        {/* Right - Form */}
        <div className="flex justify-end">
          <ConsultationForm />
        </div>
      </div>
    </section>
  );
};


const ContactInfoItem = ({ Icon, label, value }) => {
  return (
    <div className="flex items-center gap-6">
      <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-[#6293EE]">
        <Icon />
      </div>
      <div>
   <p className="text-white text-[15px] sm:text-[16px] md:text-[18px] lg:text-[20px] font-semibold">
  {label}
</p>
<p className="text-white text-[15px] sm:text-[15px] md:text-[24px] lg:text-[25px] font-medium">
  <b>{value}</b>
</p>

      </div>
    </div>
  );
};

export default ContactSection;
