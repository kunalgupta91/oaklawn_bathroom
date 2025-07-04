import React from "react";
import AboutHero from "../components/utils/ReusableHero";
import GalleryComponent from "../components/gallery/GalleryComponent";
import ProductsComponent from "../components/gallery/ProductsComponent";

const GalleryPage = () => {
  return (
    <div>
      <AboutHero
        heading={"Our Works"}
        description={
          "Browse through our recently completed bathroom remodeling projects"
        }
        button={"Contact Us"}
      />
      <GalleryComponent />
      <ProductsComponent />
    </div>
  );
};

export default GalleryPage;
