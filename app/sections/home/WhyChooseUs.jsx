export default function WhyChooseUs() {
  return (
    <div>

    <section className="bg-white w-11/12 md:w-8/12 py-10 px-6 text-center shadow-md absolute md:-bottom-[vh] -bottom-[vh] left-1/2 -translate-x-1/2 border-t-8 border-newOceanGreen rounded-[1.5rem] mt-18px">
      <h3 className="text-3xl text-black font-semibold mb-10">
        Why Choose <span className="text-[#6293EE]">Us?</span>
      </h3>
      <div className="flex w-full justify-evenly flex-wrap gap-10">
        {[
          ["Licensed & Insured", "🛡️"],
          ["Reliable", "🤝"],
          ["High-quality products", "👍"],
          ["Free quote", "📄"],
        ].map(([label, icon], idx) => (
          <div
            key={idx}
            className="flex flex-col items-center space-y-3"
          >
            <div className="bg-[#6293EE] text-white text-3xl w-20 h-20 flex items-center justify-center rounded-full shadow-md">
              {icon}
            </div>
            <p className="font-medium text-gray-700">{label}</p>
          </div>
        ))}
      </div>
    </section>
    </div>

  );
}
