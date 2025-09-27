import Link from "next/link";

export default function CTABanner() {
  return (
    <section className="bg-[#6293EE33]/20 p-[30px] text-center rounded-xl my-[8vw] md:my-[4vw] mx-4 md:mx-auto max-w-4xl z-10 relative shadow-lg ">
      <h2 className="text-xl md:text-4xl font-semibold text-gray-900">
        Ready to transform your bathroom?
      </h2>
      <p className="text-gray-700 text-lg mt-4">
        Schedule a free, no-obligation consultation with our experts today.
      </p>
      <Link href="/contact">
      <button className="mt-4 bg-newOceanGreen text-white text-lg font-semibold px-6 py-2 rounded-lg hover:bg-white hover:text-[#6293EE] hover:border-[#6293EE] transition">
        Book Free Consultation
      </button>
      </Link>
      <p className="text-sm text-gray-500 mt-2">
        No spam. Just expert advice and clear pricing.
      </p>
    </section>
  );
}
