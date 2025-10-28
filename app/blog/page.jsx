import Link from "next/link";
import AboutHero from "../components/utils/ReusableHero";

const blogs = [
  {
    slug: "walk-in-shower",
    title: "Upgrade to a Walk-In Shower",
    description:
      "Walk-in showers have become a must-have for modern bathrooms. They not only make the space feel larger but also add a sleek, spa-like touch.",
  },
  {
    slug: "elegant-lighting",
    title: "Add Elegant Lighting",
    description:
      "Lighting can set the entire mood of a bathroom. Instead of relying only on overhead fixtures, consider layered lighting such as wall sconces, vanity lights, or even dimmable LED strips under cabinets",
  },
  {
    slug: "smart-storage",
    title: "Go for Smart Storage Solutions",
    description:
      "Clutter can ruin even the most beautiful bathroom. Built-in cabinets, floating vanities, and hidden storage compartments keep everything organized without sacrificing style.",
  },
  {
    slug: "luxurious-finishes",
    title: "Invest in Luxurious Finishes",
    description:
      "Small details can make a big difference. Upgrading to marble countertops, matte black fixtures, or stylish tiles instantly refreshes the look of your bathroom.",
  },
  {
    slug: "spa-like-atmosphere",
    title: "Create a Spa-Like Atmosphere",
    description:
      "Transform your bathroom into a wellness space with calming colors, natural materials, and soothing features.",
  },
];

export default function Page() {
  return (
    <>
 <AboutHero
        heading={"Blogs"}
        description={"Trusted Bathroom Remodeling Experts in Your City"}
       button={
        <Link href="/contact">
          <button >
            Contact Us
          </button>
        </Link>
      }
      />
  <div className="blog-section">
      {blogs.map((blog) => (
        <div key={blog.slug} className="blod-cards">
          <div className="blog-card-img">{/* Image can go here */}</div>
          <div className="blog-card-content">
            <h3>{blog.title}</h3>
            <p>{blog.description}</p>
            <Link
              href={`/blog/blogdetail/${blog.slug}`}
              className="text-blue-600"
            >
              <h4>Read More</h4>
            </Link>
          </div>
        </div>
      ))}
    </div>
    
    <section className="seo-links text-sm text-gray-700 mt-12 px-6 max-w-4xl mx-auto">
        <p>
          For expert{' '}
          <a
            href="https://www.bathroomremodelingdelaware.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline"
          >
            bathroom remodeling
          </a>{' '}
          services, explore top-rated professionals in Delaware. You can also find trusted{' '}
          <a
            href="https://www.lakewoodkitchenandbathremodeling.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline"
          >
            bathroom remodeling
          </a>{' '}
          experts in Lakewood or{' '}
          <a
            href="https://www.picoriverakitchenandbathremodeling.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline"
          >
            bathroom remodeling
          </a>{' '}
          specialists in Pico Rivera. Homeowners near Pomona can check{' '}
          <a
            href="https://www.pomonakitchenandbathremodeling.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline"
          >
            bathroom remodeling
          </a>{' '}
          solutions, and if you’re looking to upgrade your shower area, explore{' '}
          <a
            href="https://www.hammondbathremodel.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline"
          >
            Shower Remodel
          </a>{' '}
          services for a modern, stylish look.
        </p>
      </section>
      
    </>
  );
}
