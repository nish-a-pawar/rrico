import React from "react";
import HeroSection from "../Components/HeroSection.jsx";
import Navbar from "../Components/Navbar.jsx";
import ProductCard from "../Components/ProductCard.jsx";
import InfoCards from "../Components/InfoCards.jsx";
import SectionHeading from "../Components/SectionHeading.jsx";
function Home() {
  return (
    <>
      <HeroSection />
      <div className="text-center mt-8">
        <h3 className="text-3xl font-normal mb-4">Our Range</h3>
        <h1 className="text-5xl font-semibold mb-8">Made for everyday use</h1>

        <div className="flex flex-wrap justify-center gap-8">
          <ProductCard />
          <ProductCard />
          <ProductCard />
        </div>

        <div className="mt-8 flex flex-col justify-center gap-8">
          <p className="text-lg text-amber-600">Why choose us?</p>

          <h2 className="text-3xl font-semibold mb-4">
            A simpler way to stock your home.
          </h2>
          <div className="flex flex-wrap justify-center gap-8">
            <InfoCards />
            <InfoCards />
            <InfoCards />
            <InfoCards />
          </div>
        </div>

        <div className="mt-8 mx-18 flex gap-8 justify-centeritems-center">
          <div>
            <img
              src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
              alt="Shoes"
              className="w-96 rounded-lg shadow-lg"
            />
          </div>
          <div>
          <SectionHeading
            subtitle="OUR STORY"
            title="Rooted in the Indian home."
            description="We began with a simple idea: the things a home uses every day deserve to be chosen with care. We started in the kitchen and are growing, one well-made product at a time, into the rest of the home."
            align="left"
          />
          <button className="btn align-left rounded-full border-2  mt-4 p-3   hover:bg-red-800 border-none text-sm ">
            Read our Story
          </button>
        </div>
        </div>
      </div>
    </>
  );
}

export default Home;
