import React, { useEffect, useState } from "react";

import AlphaBanner from "../assets/alpha-banner.png";
import CargoBanner from "../assets/cargo-banner.png";

const Hero = () => {
  const banners = [AlphaBanner, CargoBanner];
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [banners.length]);

  return (
  <section
  className="
    relative
    w-full
    h-[36vh]
    sm:h-[42vh]
    md:h-[60vh]
    lg:h-[72vh]
    xl:h-[78vh]
    overflow-hidden
    bg-[#F9FAFB]
  "
>
      {banners.map((banner, index) => (
<img
  key={index}
  src={banner}
  alt={`Banner ${index + 1}`}
  className={`
    absolute inset-0
    w-full h-full

    object-contain
    object-top

    md:object-cover
    md:object-top

    transition-opacity
    duration-1000
    ${
      currentSlide === index
        ? "opacity-100"
        : "opacity-0"
    }
  `}
/>
      ))}
    </section>
  );
};

export default Hero;