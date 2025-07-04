import TestimonialCard from "@/app/components/home/TestimonialCard";

const testimonials = [
  {
    stars: 5,
    text: "After years of dreaming about a spa-like bathroom, I finally decided to take the plunge with their company. From start to finish, they exceeded my expectations. Their attention to detail and commitment to quality craftsmanship resulted in a space that feels like a luxurious retreat every time I step inside. I couldn't be happier with the outcome!",
    customer: "Jessica P.",
  },
  {
    stars: 5,
    text: "Choosing their experts for my bathroom renovation was one of the best decisions I've made as a homeowner. From the initial consultation to the final touches, their team went above and beyond to ensure my satisfaction. The level of craftsmanship and attention to detail is unmatched. I'm thrilled with my new bathroom and grateful for their expertise.",
    customer: "Henry E.",
  },
  {
    stars: 5,
    text: "I was hesitant to start a bathroom remodel project, but their team made the process smooth and stress-free. Their team was professional, communicative, and respectful of my home. The end result? A stunning bathroom that perfectly reflects my style and needs. I highly recommend their services to anyone considering a remodel.",
    customer: "Miles R.",
  },
];

export default function Testimonials() {
  return (
    <div className="bg-gray-200 my-[6vw] md:my-[4vw]">
      <h2 className="text-2xl px-[4vw] pt-12 md:text-3xl font-bold text-center text-gray-800">
        Look At What Our Customers Have To Say!
      </h2>
      <p className="text-center px-[4vw] text-gray-600 max-w-2xl mx-auto mt-2 text-base">
        Our clients words say it best. Discover how we turned their bathroom
        dreams into beautiful, functional spaces they love.
      </p>
      <section className="bg-[url('/reviews.png')] bg-cover bg-center mt-8">
        <div className="bg-newNavyBlue/60 py-[5vw] px-4 md:px-16 flex flex-col md:flex-row justify-center gap-0 md:gap-14 items-stretch">
          {testimonials.map((t, i) => (
            <TestimonialCard key={i} {...t} idx={i} />
          ))}
        </div>
      </section>
    </div>
  );
}
