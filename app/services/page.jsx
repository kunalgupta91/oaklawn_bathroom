import React from "react";
import AboutHero from "../components/utils/ReusableHero";
import FAQSection from "../sections/home/FaqSection";
import ServicesSection from "../sections/services/ServiceSection";

const ServicesPage = () => {
  return (
    <div>
      <AboutHero
        heading={"Our Bathroom Remodeling Services"}
        description={"Custom solutions for every style, size and budget!"}
        button={"Contact Us"}
      />
      <ServicesSection />
      <FAQSection />
    </div>
  );
};

export default ServicesPage;
