import Image from "next/image";

export default function Locations() {
  return (
    <section 
      className="relative py-[4vw] px-[4vw] text-center bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: "url('/india-map.png')",
      }}
    > 
      <div className="relative z-10">
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-2">
          Where We Serve
        </h2>
        <div className="flex flex-col lg:flex-row justify-between items-start gap-5 md:gap-12 w-full mt-4 md:mt-12">
          <div className="md:w-7/12">
            <p className="text-gray-600 text-start text-lg mb-2 md:mb-4">
             Proudly serving Oak Lawn and surrounding southwest Chicago suburbs—including Chicago Ridge, Hometown, Worth, Burbank, Alsip, Evergreen Park, Bridgeview, Merrionette Park, and Hickory Hills—with expert and reliable bathroom remodeling services.
            </p>
            <ul className="text-left grid grid-cols-2 gap-y-2 text-lg">
  {[
    "Oak Lawn",
    "Chicago Ridge",
    "Hometown",
    "Worth",
    "Burbank",
    "Alsip",
    "Evergreen Park",
    "Bridgeview",
    "Merrionette Park",
    "Hickory Hills"
  ].map((location, i) => (
    <li key={i} className="flex items-center gap-2 text-gray-600">
      <span className="text-red-500">📍</span>
      {location}
    </li>
  ))}
</ul>
          </div>
            <Image
            width={10000}
            height={10000}
              src="/map.png"
              alt="Interactive map of India with location pins"
              className="rounded-xl w-full md:w-4/12"
            />
        </div>
      </div>
    </section>
  );
}