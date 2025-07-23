import Image from "next/image";

export default function WhoWeAre() {
  return (
    <section className="flex flex-col md:flex-row justify-end md:mt-0 mt-[25vw] py-[6vw] md:py-[4vw]">
      <div className="space-y-2 relative bg-gradient-to-l from-[#D9D9D9] to-[#737373]/20 w-full md:w-[60vw] pl-[4vw] md:pl-[10vw] pr-[4vw] pt-[20vh] md:pt-16 pb-8 md:pb-16">
        <Image
          width={1000}
          height={1000}
          src="/team.png"
          alt="Team working together"
          className="w-11/12 md:w-[28vw] rounded-lg border border-gray-300 shadow-lg shadow-gray-400/60 md:shadow-gray-300 object-cover absolute left-1/2 md:translate-x-0 -translate-x-1/2 md:-left-[22vw] top-[-10vh] md:top-1/2 md:-translate-y-1/2"
        />
        <h4 className="text-sm font-semibold text-gray-600 uppercase">
          Who We Are
        </h4>
        <h2 className="text-3xl font-bold text-gray-800">
          An Experienced & Reliable Team
        </h2>
        <p className="text-gray-600 text-lg">
          Oaklawn Bathroom Remodel Pros is a team of skilled and dependable
          professionals committed to renovating bathrooms with accuracy, beauty,
          and care. With years of industry experience, we bring together
          professional designers, craftspeople, and project managers who will
          collaborate with you to bring your vision to reality.
          <br /> We take pride in our clear communication, attention to detail,
          and strong commitment to quality, which ensures that each project is
          done on time, under budget, and to your entire satisfaction. When you
          hire us, you&apos;re not just hiring a remodelling company; you&apos;re working
          with a team that values trust, craftsmanship, and your comfort at all
          times.
        </p>
      </div>
    </section>
  );
}
