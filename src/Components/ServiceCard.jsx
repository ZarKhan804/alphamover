import React from "react";
import { Link } from "react-router-dom";
import {
  FaTruckMoving,
  FaBuilding,
  FaGlobe,
  FaBoxOpen,
  FaWarehouse,
  FaCar,
  FaArrowRight,
} from "react-icons/fa";

const services = [
  {
    id: 1,
    icon: <FaTruckMoving />,
    title: "Domestic Moving",
    description:
      "Professional home shifting with safe packing and transportation.",
    link: "/domestic-moving",
  },
  {
    id: 2,
    icon: <FaBuilding />,
    title: "Office Relocation",
    description:
      "Fast and secure office relocation with minimum business downtime.",
    link: "/office-relocation",
  },
  {
    id: 3,
    icon: <FaGlobe />,
    title: "International Moving",
    description:
      "Worldwide relocation and customs support for international shipments.",
    link: "/international-moving",
  },
  {
    id: 4,
    icon: <FaBoxOpen />,
    title: "Packing Services",
    description:
      "Premium packing materials to protect your valuable belongings.",
    link: "/packing-services",
  },
  {
    id: 5,
    icon: <FaWarehouse />,
    title: "Warehouse Storage",
    description:
      "Modern warehouse solutions with complete security and monitoring.",
    link: "/warehouse-storage",
  },
  {
    id: 6,
    icon: <FaCar />,
    title: "Vehicle Transportation",
    description:
      "Safe transportation of cars and bikes across the country.",
    link: "/vehicle-transportation",
  },
];

const ServiceCard = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-gray-100">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <span className="uppercase tracking-[6px] text-orange-500 font-bold">
            Our Services
          </span>

          <h2 className="text-4xl lg:text-5xl font-bold text-[#0B1F3A] mt-5">
            Complete Moving Solutions
          </h2>

          <p className="max-w-3xl mx-auto mt-6 text-gray-600 leading-8">
            Professional relocation, cargo and logistics services with
            premium quality, secure transportation and worldwide support.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {services.map((service) => (

            <div
              key={service.id}
              className="group relative overflow-hidden rounded-3xl bg-white border border-gray-200 p-8 shadow-lg hover:shadow-2xl hover:-translate-y-4 duration-500"
            >

              <div className="absolute top-0 left-0 h-1 w-0 bg-orange-500 group-hover:w-full duration-500"></div>

              <div className="absolute top-6 right-6 w-14 h-14 rounded-full bg-orange-100 text-orange-500 flex items-center justify-center text-2xl group-hover:bg-orange-500 group-hover:text-white duration-500">
                {service.icon}
              </div>

              <div className="w-20 h-20 rounded-2xl bg-[#0B1F3A] text-white flex items-center justify-center text-4xl group-hover:rotate-12 group-hover:scale-110 duration-500">
                {service.icon}
              </div>

              <h3 className="text-2xl font-bold text-[#0B1F3A] mt-8 group-hover:text-orange-500 duration-300">
                {service.title}
              </h3>

              <p className="text-gray-600 mt-4 leading-8">
                {service.description}
              </p>

              <Link
                to={service.link}
                className="mt-8 inline-flex items-center gap-3 bg-[#0B1F3A] text-white px-6 py-3 rounded-xl font-semibold hover:bg-orange-500 duration-300"
              >
                Explore Service
                <FaArrowRight />
              </Link>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
};

export default ServiceCard;