import Image from "next/image";

export default function ServiceCard({ title, description, image }) {
  return (
    <div className="bg-white rounded-xl shadow-lg shadow-gray-300 overflow-hidden w-full">
      <Image
        src={image}
        alt={title}
        width={1000}
        height={1000}
        className="w-full h-48 object-cover"
      />
      <div className="p-4 relative text-left"> {/* Ensure text starts from left */}
        <h3 className="text-2xl font-bold text-gray-800 mt-4">{title}</h3>
        <p className="text-gray-600 mt-2">{description}</p>
   <button className="mt-4 w-full bg-newOceanGreen text-white px-4 py-2 rounded-md border border-transparent hover:bg-white hover:text-[#6293EE] hover:border-[#6293EE] transition">
  Book Now
</button>
      </div>
    </div>
  );
}
