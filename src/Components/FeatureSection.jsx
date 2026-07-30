import React from "react";
import {
  FaShieldAlt,
  FaTruckMoving,
  FaGlobe,
  FaHeadset,
} from "react-icons/fa";

const features = [
  {
    id: 1,
    icon: <FaShieldAlt />,
    title: "100% Safe Packing",
    description:
      "We use premium quality packing materials to protect every item during transportation.",
  },
  {
    id: 2,
    icon: <FaTruckMoving />,
    title: "Fast Transportation",
    description:
      "Our modern fleet ensures your goods are delivered safely and on time.",
  },
  {
    id: 3,
    icon: <FaGlobe />,
    title: "Worldwide Shipping",
    description:
      "Domestic and international cargo services with complete logistics support.",
  },
  {
    id: 4,
    icon: <FaHeadset />,
    title: "24/7 Customer Support",
    description:
      "Our support team is available to help you before, during and after your move.",
  },
];

const FeatureSection = () => {
  return (
    <section className="py-24 bg-[#0B1F3A] text-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <span className="text-orange-500 uppercase tracking-[3px] font-semibold">
            Our Features
          </span>

          <h2 className="text-4xl lg:text-5xl font-bold mt-4">
            Why Customers Trust Alpha Packers
          </h2>

          <p className="text-gray-300 max-w-3xl mx-auto mt-6 leading-8">
            We provide reliable relocation and cargo solutions with experienced
            professionals, advanced transportation and premium customer service.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {features.map((item) => (
            <div
              key={item.id}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/10 hover:bg-orange-500 duration-500"
            >
              <div className="text-5xl text-orange-400 mb-6">
                {item.icon}
              </div>

              <h3 className="text-2xl font-bold mb-4">
                {item.title}
              </h3>

              <p className="text-gray-200 leading-7">
                {item.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default FeatureSection;