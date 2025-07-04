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
  title: "Transforming Bathrooms, Exceeding Expectations",
  description:
    "Real-life testimonials from satisfied homeowners who trusted us to bring their bathroom fantasies to life—with breathtaking outcomes.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={montserrat.className}>
      <body className="font-montserrat">
        <Navbar />
        {children}
        <CTABanner />
        <Footer />
      </body>
    </html>
  );
}
