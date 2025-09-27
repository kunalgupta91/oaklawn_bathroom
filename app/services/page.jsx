import React from "react";
import AboutHero from "../components/utils/ReusableHero";
import FAQSection from "../sections/home/FaqSection";
import ServicesSection from "../sections/services/ServiceSection";
import Link from "next/link";

const ServicesPage = () => {
  return (
    <div>
      <AboutHero
        heading={"Our Bathroom Remodeling Services"}
        description={"Custom solutions for every style, size and budget!"}
          button={
        <Link href="/contact">
          <button >
            Contact Us
          </button>
        </Link>
      }
      />
      <ServicesSection />
      <FAQSection />
    </div>
  );
};

export default ServicesPage;
