import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-newNavyBlue text-white">
      <div className="grid md:grid-cols-4 gap-10 md:gap-20 p-[5vw] md:p-[2vw]">
        <div>
          <h2 className="font-bold text-3xl mb-2">
            <Image
              src="/logo.png"
              alt="Oak Lawn Bathroom Pros"
              width={1000}
              height={1000}
              className="w-[40vw] md:w-[12vw]"
            />
          </h2>
          <p className="text-white/70">
            Welcome to our world of bathroom remodels! We are more than just a
            bathroom remodeler; we are your collaborators in creating the
            bathroom of your dreams. Say goodbye to old places and hello to
            comfort and style!
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-xl md:text-2xl mb-2">Services</h3>
          <ul className="space-y-1 text-white/80">
            <li>Full bathroom renovation</li>
            <li>Tiling & Flooring</li>
            <li>Shower Installations</li>
            <li>Plumbing & Electrical</li>
            <li>Vanity & Fixtures Upgrades</li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-xl md:text-2xl mb-2">Contact</h3>
          <ul className="space-y-1 text-white/80">
            <li>📞 +1 773-378-9922</li>
            <li>📧 Oaklawnbathroomremodel@gmail.com</li>
            <li>📍 Oak Lawn, IL</li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-xl md:text-2xl mb-2">
            Quick Links
          </h3>
          

<ul className="space-y-1 text-white/80">
  <li>
    <Link href="/" className="hover:text-white transition">
      Home
    </Link>
  </li>
  <li>
    <Link href="/about" className="hover:text-white transition">
      About
    </Link>
  </li>
  <li>
    <Link href="/services" className="hover:text-white transition">
      Services
    </Link>
  </li>
  <li>
    <Link href="/gallery" className="hover:text-white transition">
      Gallery
    </Link>
  </li>
  <li>
    <Link href="/blog" className="hover:text-white transition">
      Blogs
    </Link>
  </li>
  <li>
    <Link href="/contact" className="hover:text-white transition">
      Contact Us
    </Link>
  </li>
</ul>

        </div>
      </div>
      <div className="border-t border-white/10 px-[4vw] md:px-[2vw] py-4 text-white/50 flex flex-col md:flex-row justify-between">
        <span>© 2025 All Rights Reserved.Designed and Developed by <Link href='https://strixdigital.in/'>Strix Digital</Link> </span>
        {/* <div className="flex gap-4 mt-2 md:mt-0">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms & Conditions</a>
        </div> */}
      </div>
    </footer>
  );
}
