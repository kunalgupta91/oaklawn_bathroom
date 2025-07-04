import ServiceCard from "@/app/components/home/ServiceCard";

const services = Array(6).fill({
  title: "Full Bathroom Renovations",
  description:
    "Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus eu sapien vitae.",
  image: "/service.png",
});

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
