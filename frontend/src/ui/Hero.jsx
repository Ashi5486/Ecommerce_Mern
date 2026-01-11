import React from "react";
import Button from "./button";

const Hero = () => {
  return (
    <section className="bg-linear-to-r from-blue-500 to-purple-600 text-white pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Left Content */}
          <div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Latest Electronics <br />
              at the <span className="text-yellow-300">Best Price</span>
            </h1>

            <p className="text-lg md:text-xl mb-8 text-blue-100">
              Discover cutting-edge tech, unbeatable deals, and premium gadgets
              designed to upgrade your lifestyle.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                variant=""
                className="bg-white text-blue-600 hover:bg-gray-100 px-6 py-3"
              >
                Shop Now
              </Button>

              <Button
                variant="outline"
                className="border border-white text-white bg-transparent hover:bg-white hover:text-blue-600 px-6 py-3"
              >
                View Deals
              </Button>
            </div>
          </div>

          {/* Right Image */}
          <div className="flex justify-center md:justify-end">
            <img
              src="/img.png"
              alt="Electronics products"
              className="w-full max-w-md rounded-xl shadow-2xl"
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
