import AboutHero from "@/app/components/utils/ReusableHero";
import Link from "next/link";
import { notFound } from "next/navigation";

const blogs = {
  "walk-in-shower": {
    title: "Upgrade to a Walk-In Shower",
    content: {
      intro: `Walk-in showers have become an essential feature in modern bathroom renovations because they combine functionality with elegance. Unlike traditional shower-tub combinations, walk-in showers create a sense of openness and make even small bathrooms feel spacious. They offer seamless accessibility, which is perfect for people of all ages and those with mobility challenges. Beyond practicality, walk-in showers provide a spa-like experience at home, especially when paired with luxurious elements such as rainfall showerheads, frameless glass doors, and elegant tile designs. Their minimalistic design not only enhances the aesthetics of the bathroom but also increases the overall value of your home. Whether you are planning a full bathroom makeover or a simple update, incorporating a walk-in shower can instantly elevate the style and comfort of your space.`,
      keyFeatures: [
        "Frameless glass doors for a sleek, clean aesthetic",
        "Rainfall showerheads for a luxurious bathing experience",
        "Built-in niches for storing shampoo, soap, and other essentials",
        "Curbless design for accessibility and ease of cleaning"
      ],
      additionalPoints: [
        "Use stone, marble, or mosaic tiles for texture and visual appeal",
        "Add LED lighting or waterproof accent lights to enhance ambiance",
        "Include a handheld shower for versatility and convenience",
        "Consider a bench or seating area inside the shower for comfort"
      ]
    }
  },

  "elegant-lighting": {
    title: "Add Elegant Lighting",
    content: {
      intro: `Lighting plays a pivotal role in transforming the ambiance and functionality of a bathroom. Good lighting can make a small bathroom feel larger, highlight design elements, and improve safety and usability. Instead of relying solely on a central ceiling fixture, modern bathroom designs incorporate layered lighting solutions that blend practicality with elegance. Wall sconces beside mirrors provide even, flattering illumination for grooming and makeup application. Vanity lights reduce shadows, while under-cabinet LED strips create a soft ambient glow that elevates the overall atmosphere. Dimmable lighting allows you to adjust brightness for different times of day or moods, from bright task lighting in the morning to relaxing, warm lighting in the evening. Thoughtful lighting design not only improves the look of your bathroom but also adds functionality and comfort.`,
      keyFeatures: [
        "Wall sconces beside mirrors for even illumination",
        "Vanity lights to reduce shadows while grooming",
        "Under-cabinet LED strips for soft ambient light",
        "Dimmable lights to switch between bright task lighting and relaxing evening vibes"
      ],
      additionalPoints: [
        "Consider smart lighting systems that adjust brightness and color temperature automatically",
        "Use warm white or natural light bulbs for a cozy and inviting atmosphere",
        "Install accent lighting to highlight artwork, shelves, or textured walls",
        "Add motion sensors or night lights for convenience and safety"
      ]
    }
  },

  "smart-storage": {
    title: "Go for Smart Storage Solutions",
    content: {
      intro: `A clutter-free bathroom is essential for creating a calm, organized, and functional space. Modern bathrooms often require creative storage solutions, especially when dealing with limited square footage. Floating vanities, built-in cabinets, and recessed shelving make smart use of vertical space, while keeping the floor area open and airy. Drawer organizers, pull-out baskets, and medicine cabinets with mirrors help maintain accessibility without compromising on style. Clever storage ensures that all toiletries, towels, and cleaning supplies are neatly arranged and easy to find. Implementing smart storage solutions allows you to enjoy a clean, organized environment that enhances both aesthetics and practicality.`,
      keyFeatures: [
        "Floating vanities create the illusion of more floor space and hidden storage",
        "Built-in cabinets and recessed shelving make use of vertical spaces",
        "Drawer organizers and pull-out baskets keep items accessible and neat",
        "Medicine cabinets with mirrors combine storage with functionality"
      ],
      additionalPoints: [
        "Use hooks and mounted racks for towels and toiletries",
        "Consider stackable or modular storage units for flexibility",
        "Add basket organizers for small items like cosmetics and cleaning supplies",
        "Use hidden compartments or multi-functional furniture to save space"
      ]
    }
  },

  "luxurious-finishes": {
    title: "Invest in Luxurious Finishes",
    content: {
      intro: `High-quality finishes have the power to completely transform the aesthetic of a bathroom. From countertops and flooring to fixtures and tiles, carefully chosen materials elevate the space and create a lasting impression. Marble and quartz surfaces provide durability while exuding elegance. Matte black or brushed gold fixtures give a modern, sophisticated appeal that complements contemporary designs. Accent walls with ceramic, porcelain, or patterned tiles can become stunning focal points, and decorative panels or waterproof wallpapers allow for personalized design touches. Luxurious finishes not only enhance the visual appeal but also increase the long-term value of your home, making them a wise investment for any bathroom renovation.`,
      keyFeatures: [
        "Marble or quartz countertops for durability and elegance",
        "Matte black or brushed gold fixtures for a modern and sophisticated style",
        "Ceramic, porcelain, or patterned tiles to create accent walls or backsplashes",
        "Decorative panels or waterproof wallpapers for unique, personalized designs"
      ],
      additionalPoints: [
        "Upgrade cabinet hardware, faucets, and showerheads to match the overall theme",
        "Consider heated flooring for comfort and luxury",
        "Mix textures like stone, wood, and glass for a dynamic, high-end feel",
        "Incorporate statement mirrors or lighting fixtures to enhance aesthetics"
      ]
    }
  },

  "spa-like-atmosphere": {
    title: "Create a Spa-Like Atmosphere",
    content: {
      intro: `Transforming your bathroom into a spa-like retreat can dramatically improve your daily routine. A spa-inspired bathroom focuses on serenity, comfort, and natural elements to create a space where you can relax and rejuvenate. Neutral color palettes such as beige, white, and soft gray set a calming tone, while natural materials like wood, bamboo, and stone bring warmth and texture. Freestanding soaking tubs, rainfall showers, or steam shower systems enhance the luxurious experience. Adding ambient lighting, plants, and scented candles can create a soothing atmosphere that promotes relaxation. A spa-like bathroom not only feels indulgent but also contributes to overall wellness and comfort.`,
      keyFeatures: [
        "Choose neutral colors like beige, white, or soft gray to create calmness",
        "Incorporate natural materials such as wood, bamboo, or stone for warmth",
        "Install freestanding soaking tubs, rainfall showers, or steam shower systems",
        "Add plants, scented candles, and ambient lighting to enhance relaxation"
      ],
      additionalPoints: [
        "Heated floors and towel warmers provide luxury and comfort",
        "Use soft textiles like plush mats and towels to create a cozy feel",
        "Integrate sound systems or waterproof Bluetooth speakers for a soothing experience",
        "Consider aromatherapy diffusers or essential oils for a spa-like scent"
      ]
    }
  },
};

export default function Page({ params }) {
  const { slug } = params;
  const blog = blogs[slug];

  if (!blog) return notFound();

  return (
    <>
      <AboutHero
        heading={blog.title}
        button={
        <Link href="/blog">
          <button >
           More Blogs
          </button>
        </Link>
      }
      />
      <div className="p-8  mx-auto">
        <h1 className="text-4xl font-bold mb-6">{blog.title}</h1>
        <p className="text-gray-700 mb-6">{blog.content.intro}</p>

        <h2 className="text-2xl font-semibold mb-3">Key Features</h2>
        <ul className="list-disc list-inside mb-6 text-gray-700">
          {blog.content.keyFeatures.map((point, idx) => (
            <li key={idx} className="mb-2">{point}</li>
          ))}
        </ul>

        <h2 className="text-2xl font-semibold mb-3">Additional Points & Tips</h2>
        <ul className="list-disc list-inside text-gray-700">
          {blog.content.additionalPoints.map((point, idx) => (
            <li key={idx} className="mb-2">{point}</li>
          ))}
        </ul>
      </div>
    </>
  );
}
