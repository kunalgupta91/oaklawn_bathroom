// components/ServicesSection.jsx
import React from "react";
import ServiceCard from "@/app/components/services/ServiceCard";

const serviceData = [
  {
    title: "Bath Remodel",
    description:
      "At Oaklawn Bathroom Remodel Pros, our bath remodel service goes beyond just updating fixtures—we create personalized, beautiful, and highly functional spaces tailored to your lifestyle. Whether you’re envisioning a sleek, modern retreat or a classic, spa-like sanctuary, our team of experienced designers and skilled craftsmen work closely with you from concept to completion. We handle every detail, including custom layouts, high-quality tile installation, elegant vanities, upgraded tubs and showers, lighting enhancements, efficient storage solutions, and all necessary plumbing and electrical work. Every element is selected and installed with precision to ensure durability, comfort, and style. We prioritize transparent communication, timely execution, and minimal disruption to your daily routine, delivering results that exceed expectations. With Oaklawn Bathroom Remodel Pros, your dream bathroom isn’t just possible—it’s closer than you think.",
    image: "/serv11.jpg", // replace with your image path
  },
  {
    title: "Shower Remodel",
    description:
      "At Oaklawn Bathroom Remodel Pros, our shower remodel service is designed to elevate both the aesthetics and functionality of your bathroom. Whether you’re looking to replace an outdated tub with a sleek walk-in shower or upgrade your current shower with modern features, we deliver customized solutions tailored to your needs. Our expert team handles everything—from demolition and waterproofing to tiling, fixture installation, and glass enclosure setup—with precision and care. We offer a wide selection of premium materials, including ceramic and porcelain tiles, rainfall and multi-function showerheads, built-in niches, benches, and frameless glass doors. Each remodel is thoughtfully designed to maximize space, improve accessibility, and add long-term value to your home. With attention to detail, clear communication, and a commitment to top-quality craftsmanship, we transform ordinary showers into luxurious, spa-like experiences.",
    image: "/ser2.jpg",
  },
  {
    title: "Fixture Installation",
    description:
      "At Oaklawn Bathroom Remodel Pros, our fixture installation service ensures that every element of your bathroom not only looks great but functions flawlessly. From stylish faucets and rainfall showerheads to modern sinks, towel bars, lighting fixtures, and toilets, we install a wide range of high-quality bathroom fixtures with precision and care. Whether you're upgrading to water-saving models or adding a touch of luxury with designer hardware, our experienced technicians handle every detail with expertise. We work with trusted brands and durable materials to guarantee performance, efficiency, and long-term value. With attention to proper placement, sealing, and finishing, we ensure your fixtures are installed safely, cleanly, and in perfect harmony with your overall bathroom design. Count on us for dependable service, neat workmanship, and results that enhance both style and comfort in your bathroom space.",
    image: "/ser3.jpg",
  },{
    title: "Tub to Shower Conversion",
    description:
      "At Oaklawn Bathroom Remodel Pros, our tub to shower conversion service is the perfect solution for homeowners looking to modernize their bathroom, improve accessibility, or simply make better use of their space. We specialize in transforming traditional bathtubs into sleek, easy-to-access walk-in showers that combine style, safety, and convenience. Whether you want a frameless glass enclosure, a tiled shower with built-in shelving, or a low-threshold entry for aging-in-place comfort, our team will tailor the design to fit your needs and preferences. We handle every aspect of the conversion—from safe tub removal and waterproofing to plumbing adjustments, wall surrounds, fixture installation, and final finishing. With high-quality materials, expert craftsmanship, and a streamlined process, we deliver stunning results with minimal disruption to your home. Experience a more spacious, functional, and updated bathroom with our professional tub-to-shower conversion service.",
    image: "/ser4.jpg",
  },{
    title: " Jacuzzi Bath Remodel ",
    description:
      "At Oaklawn Bathroom Remodel Pros, our Jacuzzi bath remodel service brings luxury and relaxation right into your home. Whether you’re upgrading an old tub or designing a brand-new spa-inspired retreat, we specialize in installing and remodeling Jacuzzi-style bathtubs that elevate your bathing experience. From deep-soaking tubs with hydrotherapy jets to elegant drop-in or freestanding designs, we help you choose the perfect model that suits your space, style, and comfort preferences. Our team manages every detail—including plumbing, electrical, tiling, and finishing work—to ensure your Jacuzzi bath is not only visually stunning but also fully functional and built to last. With careful planning and expert craftsmanship, we turn your bathroom into a peaceful oasis where you can unwind, recharge, and indulge in daily luxury. Whether it’s part of a full remodel or a standalone upgrade, trust us to deliver a Jacuzzi bath that transforms your everyday routine into a spa-like escape.",
    image: "/ser5.jpg",
  },{
    title: "Tub Remodel",
    description:
      "At Oaklawn Bathroom Remodel Pros, our tub remodel service is designed to refresh and enhance the centerpiece of your bathroom. Whether your existing bathtub is outdated, damaged, or simply no longer matches your style, we provide customized solutions that combine comfort, functionality, and elegance. We offer a wide range of options—from luxurious soaking tubs and stylish freestanding models to space-saving alcove and drop-in designs—all installed with expert precision. Our team handles everything from removal of the old tub and plumbing adjustments to tile work, wall surrounds, and finishing touches. With high-quality materials, attention to detail, and a focus on your personal preferences, we transform your bath area into a beautiful, relaxing space you’ll love. Whether part of a full bathroom renovation or a targeted upgrade, our tub remodel service adds lasting value and comfort to your home.",
    image: "/ser7.jpg",
  },
];

const workSteps = [
  { title: "Consultation", description: "We understand your needs." },
  { title: "Design", description: "Visualize the perfect bathroom." },
  { title: "Remodel", description: "Expert execution and craftsmanship." },
  { title: "Final Walkthrough", description: "Ensure complete satisfaction." },
];

const ServicesSection = () => {
  return (
    <section className="py-[6vw] bg-gray-50">
      <div className="w-[80vw] mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-semibold text-black">
            Services Offered By <span className="text-newOceanGreen">Us</span>
          </h2>
          <h5 className="text-xl my-2">Explore Our Wide Range of Services</h5>
          <p className="text-sm text-gray-500 mt-2 max-w-[600px] mx-auto">
            Explore Our Wide Range of Services. Lorem ipsum dolor sit amet
            consectetur adipiscing elit.
          </p>
        </div>

        {/* Service Cards */}
        <div className="space-y-[3vw]">
          {serviceData.map((item, index) => (
            <ServiceCard key={index} {...item} index={index} />
          ))}
        </div>
      </div>
      {/* How We Work Section */}
      <section className="bg-white shadow-md rounded-t-lg overflow-hidden mt-[6vw]">
        <div className="h-[5px] bg-[#6293EE] w-full" />
        <div className="py-7 px-4 text-center">
          <h3 className="text-3xl font-medium mb-7 text-black">How We Work?</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 divide-x divide-gray-200">
            {workSteps.map((step, index) => (
              <div key={index} className="px-4 py-6">
                <div className="text-6xl font-bold text-black mb-2">
                  {index + 1}
                </div>
                <h4 className="font-semibold text-black text-xl">
                  {step.title}
                </h4>
                <p className="text-sm text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </section>
  );
};

export default ServicesSection;
