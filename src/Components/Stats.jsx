import React from "react";
import {
  FaUsers,
  FaTruckMoving,
  FaGlobeAsia,
  FaAward,
} from "react-icons/fa";

const stats = [
  {
    id: 1,
    icon: <FaUsers />,
    number: "25K+",
    title: "Happy Customers",
    description:
      "Thousands of satisfied customers trust Alpha Packers every year.",
  },
  {
    id: 2,
    icon: <FaTruckMoving />,
    number: "50K+",
    title: "Successful Deliveries",
    description:
      "Professional moving and cargo deliveries completed successfully.",
  },
  {
    id: 3,
    icon: <FaGlobeAsia />,
    number: "40+",
    title: "Cities Covered",
    description:
      "Reliable relocation and logistics services across multiple cities.",
  },
  {
    id: 4,
    icon: <FaAward />,
    number: "15+",
    title: "Years Experience",
    description:
      "Years of experience delivering premium relocation solutions.",
  },
];

const Stats = () => {
  return (
    <section className="py-24 bg-[#0B1F3A]">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-16">

          <span className="text-orange-500 uppercase tracking-[4px] font-semibold">
            Company Statistics
          </span>

          <h2 className="text-4xl lg:text-5xl font-bold text-white mt-4">
            Numbers That Speak For Us
          </h2>

          <p className="text-gray-300 max-w-3xl mx-auto mt-6 leading-8">
            Alpha Packers has built a strong reputation through years of
            dedication, professional service and customer satisfaction.
          </p>

        </div>

        {/* Cards */}

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {stats.map((item) => (

            <div
              key={item.id}
              className="bg-white rounded-2xl p-8 text-center hover:-translate-y-3 hover:shadow-2xl duration-500"
            >

              <div className="w-20 h-20 rounded-full bg-orange-500 text-white flex items-center justify-center text-4xl mx-auto">

                {item.icon}

              </div>

              <h2 className="text-5xl font-bold text-[#0B1F3A] mt-6">

                {item.number}

              </h2>

              <h3 className="text-2xl font-semibold mt-4">

                {item.title}

              </h3>

              <p className="text-gray-600 mt-4 leading-7">

                {item.description}

              </p>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
};

export default Stats;