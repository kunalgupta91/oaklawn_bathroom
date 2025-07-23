import "./globals.css";
import Navbar from "./components/utils/Navbar";
import CTABanner from "./components/utils/CTABanner";
import Footer from "./components/utils/Footer";

import { Montserrat } from "next/font/google";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata = {
  title: "Oaklawn Bathroom Remodel | Transforming Bathrooms, Exceeding Expectations",
  description:
    "Oaklawn Bathroom Remodel delivers expert bathroom renovations tailored to your lifestyle. Trusted by homeowners for elegant, functional designs and outstanding results.",
  keywords: [
    "Oaklawn bathroom remodel",
    "bathroom renovation Oaklawn",
    "bathroom remodeling services",
    "home improvement Oaklawn",
    "custom bathroom design"
  ],
  
  robots: "index, follow",
  alternates: {
    canonical: "https://www.oaklawnbathroomremodel.com",
  },
  openGraph: {
    title: "Oaklawn Bathroom Remodel | Transforming Bathrooms, Exceeding Expectations",
    description:
      "Trusted by Oaklawn homeowners for high-quality bathroom renovations that combine elegance, functionality, and expert craftsmanship.",
    url: "https://www.oaklawnbathroomremodel.com",
    siteName: "Oaklawn Bathroom Remodel",
    images: [
      {
        url: "https://www.oaklawnbathroomremodel.com/og-image.jpg",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
icons: {
  icon: "/favicon.ico",
  shortcut: "/favicon.ico",
  apple: "/favicon.ico",
}
};


export default function RootLayout({ children }) {
  return (
    <html lang="en" className={montserrat.className}>
      <head>
        <link rel="icon" type="image/png" href="/favicon.png" />
      </head>
      <body className="font-montserrat">
        <Navbar />
        {children}
        <CTABanner />
        <Footer />
      </body>
    </html>
  );
}
