import React from "react";
import AboutHero from "../components/utils/ReusableHero";
import GalleryComponent from "../components/gallery/GalleryComponent";
import ProductsComponent from "../components/gallery/ProductsComponent";
import GalleryGrid from "../components/GalleryGrid";
import Link from "next/link";

const GalleryPage = () => {
  return (
    <div>
      <AboutHero
        heading={"Our Works"}
        description={
          "Browse through our recently completed bathroom remodeling projects"
        }
       button={
        <Link href="/contact">
          <button >
            Contact Us
          </button>
        </Link>
      }
      />
     
      <GalleryComponent />
      {/* <ProductsComponent /> */}
    </div>
  );
};

export default GalleryPage;
