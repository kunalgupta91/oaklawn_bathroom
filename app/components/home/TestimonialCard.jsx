export default function TestimonialCard({ stars = 5, text, customer, idx }) {
  return (
    <div className={`${idx == 1 ? "scale-100 md:scale-110" : "md:scale-100 scale-[0.9] opacity-80"} bg-white shadow-md p-6 rounded-lg w-full max-w-sm flex flex-col items-center justify-center`}>
      <div className="flex items-center mb-4">
        {Array.from({ length: stars }).map((_, i) => (
          <span key={i} className="text-yellow-400 text-4xl mr-1">
            ★
          </span>
        ))}
      </div>
      <p className="text-gray-800 leading-relaxed text-center mb-4 font-medium">&quot;{text}&quot;</p>
      <p className="font-bold text-xl text-gray-900">{customer}</p>
    </div>
  );
}
