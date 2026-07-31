import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

const Hero = () => {

  const images = [
    "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=900",
    "https://png.pngtree.com/thumb_back/fh260/background/20240522/pngtree-airplane-in-blue-sky-air-cargo-transportation-plane-is-flying-image_15692749.jpg",
    "https://st.depositphotos.com/1002489/1254/i/450/depositphotos_12544471-stock-photo-airplane-in-the-sky-at.jpg",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjBr42GQ2OXRYzuF4RSZJhcblR6qBj2oyKT4ccSGCTIaAfYxLQ-LBu7B8&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYaR5fFWCMneiEOVqaWuXr57M5xaJ98SqSlMIvK86n-5UdTbhduxMKyiU&s=10",
  ];

  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#0B1F3A] via-[#12345A] to-[#1E3A5F] min-h-screen flex items-center">

      {/* Background Blur */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-orange-500/20 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-500/20 rounded-full blur-[140px]"></div>

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-20 w-full">

        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* Left Content */}
          <div className="text-center lg:text-left order-2 lg:order-1">

            <span className="inline-block bg-orange-500 text-white px-5 py-2 rounded-full text-sm md:text-base font-semibold shadow-lg">
              Trusted Packers & Movers
            </span>

            <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight">
              Safe &
              <span className="text-orange-500"> Fast </span>
              Moving
              <br />
              Solutions
            </h1>

            <p className="mt-6 text-gray-300 text-base md:text-lg leading-8 max-w-xl mx-auto lg:mx-0">
              Alpha Packers provides professional domestic shifting,
              international relocation, office moving, warehouse storage,
              cargo and vehicle transportation with complete safety,
              reliability and affordable pricing.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mt-10 justify-center lg:justify-start">

              <Link
                to="/quote"
                className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-xl duration-300 shadow-xl hover:scale-105"
              >
                Get Free Quote
              </Link>

              <Link
                to="/services"
                className="border-2 bg-white text-black border-white  hover:bg-white hover:text-[#0B1F3A] px-8 py-4 rounded-xl duration-300 flex items-center justify-center gap-2 hover:scale-105"
              >
                Our Services
                <FaArrowRight />
              </Link>

            </div>

          </div>

          {/* Right Image Slider */}
          <div className="flex justify-center order-1 lg:order-2">

            <img
              src={images[currentImage]}
              alt="Alpha Packers"
              className="w-full max-w-md md:max-w-xl lg:max-w-2xl h-[500px] object-cover rounded-3xl shadow-2xl hover:scale-105 duration-500 transition-all"
            />

          </div>

        </div>

      </div>

    </section>
  );
};

export default Hero;