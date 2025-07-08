import ServiceCard from "@/app/components/home/ServiceCard";

const services = [
  {
    title: "Bath Remodel",
    description: "Transform your bathroom with custom designs, quality finishes, and expert craftsmanship.",
    image: "/sebx1.jpg",
  },
  {
    title: "Shower Remodel",
    description: "Upgrade your shower space with modern features, sleek tiles, and improved functionality.",
    image: "/srbx2.jpg",

  },
  {
    title: "Tub to Shower Conversion",
    description: "Convert your bathtub into a stylish, accessible walk-in shower tailored to your needs.",
       image: "/srbx3.jpg",

  },
  {
    title: "Jacuzzi Bath Remodel",
    description: "Add luxury to your home with a Jacuzzi tub remodel for ultimate relaxation and comfort.",
      image: "/sebx4.jpg",

  },
  {
    title: "Fixture Installation",
    description: "Install new faucets, sinks, showerheads, and lighting for a fresh and functional update.",
       image: "/sebx5.jpg",

  },
  {
    title: "Tub Remodel",
    description: "Refresh or replace your existing tub with elegant, durable, and space-efficient options.",
       image: "/sebx6.jpg",

  },
];

export default function Services() {
  return (
    <section className="bg-white px-[4vw] py-[6vw] md:py-[4vw] text-center">
      <h4 className="text-sm font-semibold text-gray-600 uppercase mb-2">
        Our Services
      </h4>
      <h2 className="text-3xl font-bold text-gray-800 mb-2">
        Explore Our Wide Range of Services
      </h2>
      <p className="text-gray-600 max-w-2xl mx-auto mb-8">
        Lorem ipsum dolor sit amet consectetur adipiscing elit. In id cursus mi
        pretium tellus duis convallis.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
        {services.map((service, index) => (
          <ServiceCard key={index} {...service} />
        ))}
      </div>
    </section>
  );
}
