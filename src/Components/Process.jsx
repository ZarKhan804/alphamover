import React from "react";
import {
  FaClipboardList,
  FaBoxOpen,
  FaTruckMoving,
  FaHome,
} from "react-icons/fa";

const process = [
  {
    id: "01",
    icon: <FaClipboardList />,
    title: "Request A Quote",
    description:
      "Tell us your moving requirements and receive a customized quotation with transparent pricing.",
  },
  {
    id: "02",
    icon: <FaBoxOpen />,
    title: "Packing & Loading",
    description:
      "Our trained team carefully packs, labels, and loads your belongings using premium materials.",
  },
  {
    id: "03",
    icon: <FaTruckMoving />,
    title: "Transportation",
    description:
      "Your shipment is transported using our modern fleet with complete safety and tracking.",
  },
  {
    id: "04",
    icon: <FaHome />,
    title: "Safe Delivery",
    description:
      "We deliver your belongings safely, unload them carefully, and ensure customer satisfaction.",
  },
];

const Process = () => {
  return (
    <section className="py-24 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">

          <span className="text-orange-500 uppercase tracking-[3px] font-semibold">
            Working Process
          </span>

          <h2 className="text-4xl lg:text-5xl font-bold text-[#0B1F3A] mt-4">
            Simple & Secure Moving Process
          </h2>

          <p className="max-w-3xl mx-auto text-gray-600 mt-6 leading-8">
            Our proven relocation process ensures your belongings are packed,
            transported, and delivered safely with complete transparency and
            professional service.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">

          {process.map((item) => (
            <div
              key={item.id}
              className="relative bg-white rounded-2xl shadow-lg p-8 hover:-translate-y-3 hover:shadow-2xl duration-500"
            >

              <div className="absolute top-5 right-5 text-5xl font-bold text-gray-100">
                {item.id}
              </div>

              <div className="w-20 h-20 rounded-full bg-orange-500 text-white flex items-center justify-center text-4xl mb-6">
                {item.icon}
              </div>

              <h3 className="text-2xl font-bold text-[#0B1F3A] mb-4">
                {item.title}
              </h3>

              <p className="text-gray-600 leading-7">
                {item.description}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Process;