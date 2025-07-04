// components/ServicesSection.jsx
import React from "react";
import ServiceCard from "@/app/components/services/ServiceCard";

const serviceData = [
  {
    title: "Full Bathroom Renovations",
    description:
      "Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos. Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos.",
    image: "/service-page.png", // replace with your image path
  },
  {
    title: "Full Bathroom Renovations",
    description:
      "Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos. Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos.",
    image: "/service-page.png",
  },
  {
    title: "Full Bathroom Renovations",
    description:
      "Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos. Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos.",
    image: "/service-page.png",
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
