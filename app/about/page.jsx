import React from "react";
import WhoWeAre from "../sections/home/WhoWeAre";
import AboutHero from "../components/utils/ReusableHero";
import Mission from "../sections/about/Mission";
import TrustSection from "../sections/about/TrustSection";

const AboutUs = () => {
  return (
    <div>
      <AboutHero
        heading={"About Us"}
        description={"Trusted Bathroom Remodeling Experts in Your City"}
        button={"Contact Us"}
      />
      <WhoWeAre />
      <Mission />
      <TrustSection />
    </div>
  );
};

export default AboutUs;
