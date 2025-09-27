"use client";
import { useState } from "react";
import { X, Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";

export default function Navbar() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);

  const navItems = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Gallery", href: "/gallery" },
    // { name: "Testimonials", href: "/testimonials" },
    { name: "Blog", href: "/blog" },

    { name: "Contact Us", href: "/contact" },
  ];

  return (
    <>
    <div className="nav-main">

      <nav className="fixed top-0 left-0  h-[80px] z-50 bg-newNavyBlue text-white px-[4vw] md:px-[2vw] flex justify-between items-center nav-bar">
        {/* Logo */}
        <Link href="/" className="text-2xl md:text-4xl font-bold">
          <Image
            src="/logo.png"
            alt="Oak Lawn Bathroom Pros"
            width={1000}
            height={1000}
            className="w-[150px]"
          />
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex space-x-8 text-lg">
          {navItems.map((item, idx) => (
            <li key={idx}>
              <Link
                href={item.href}
                className={`cursor-pointer tracking-wide transition-colors ${
                  item.href === pathname
                    ? "text-[#6293EE] font-semibold"
                    : "hover:text-[#6293EE]"
                }`}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white focus:outline-none"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? (
            <X className="w-[30px] h-[30px]" />
          ) : (
            <Menu className="w-[30px] h-[30px]" />
          )}
        </button>
      </nav>
    </div>

      {/* Mobile Navigation Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-newNavyBlue/95 backdrop-blur-sm transition-all duration-300 ease-in-out transform ${
          isMenuOpen
            ? "translate-x-0 opacity-100"
            : "translate-x-full opacity-0"
        } md:hidden`}
        style={{ top: "8vh" }}
      >
        <ul className="flex flex-col items-center justify-center h-full space-y-8 text-xl">
          {navItems.map((item, idx) => (
            <li key={idx}>
              <Link
                href={item.href}
                onClick={toggleMenu}
                className={`cursor-pointer tracking-wide py-2 transition-colors ${
                  item.href === pathname
                    ? "text-[#6293EE] font-semibold"
                    : "hover:text-[white] text-white"
                }`}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>

    </>
  );
}
