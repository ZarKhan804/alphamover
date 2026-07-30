import React from "react";
import {
  FaTruckMoving,
  FaShieldAlt,
  FaClock,
  FaUsers,
  FaWarehouse,
  FaGlobeAsia,
} from "react-icons/fa";

const features = [
  {
    id: 1,
    icon: <FaTruckMoving />,
    title: "Fast & Reliable Moving",
    description:
      "We provide quick, secure and professional moving services with trained staff and modern equipment.",
  },
  {
    id: 2,
    icon: <FaShieldAlt />,
    title: "100% Safe Packing",
    description:
      "Premium quality packing materials ensure maximum safety for your valuable belongings.",
  },
  {
    id: 3,
    icon: <FaClock />,
    title: "On-Time Delivery",
    description:
      "Our experienced logistics team ensures your shipment arrives on schedule.",
  },
  {
    id: 4,
    icon: <FaUsers />,
    title: "Experienced Team",
    description:
      "Professional movers trained to handle residential, office and industrial relocations.",
  },
  {
    id: 5,
    icon: <FaWarehouse />,
    title: "Warehouse Storage",
    description:
      "Safe and secure storage facilities for short-term and long-term requirements.",
  },
  {
    id: 6,
    icon: <FaGlobeAsia />,
    title: "International Shipping",
    description:
      "Worldwide cargo and relocation services with complete documentation support.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">

          <span className="text-orange-500 font-semibold uppercase tracking-widest">
            Why Choose Us
          </span>

          <h2 className="text-4xl lg:text-5xl font-bold text-[#0B1F3A] mt-4">
            Trusted Packers & Movers
          </h2>

          <p className="max-w-3xl mx-auto mt-6 text-gray-600 leading-8">
            Alpha Packers offers premium relocation and cargo services backed by
            experienced professionals, modern transport, secure packing, and
            customer-first support.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

          {features.map((item) => (
            <div
              key={item.id}
              className="group relative overflow-hidden rounded-3xl bg-white border border-gray-200 p-8 shadow-lg transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl hover:bg-gradient-to-br hover:from-[#0B1F3A] hover:via-[#163A63] hover:to-[#F97316]"
            >

              {/* Background Glow */}
              <div className="absolute -top-16 -right-16 w-40 h-40 rounded-full bg-orange-400/20 blur-3xl opacity-0 group-hover:opacity-100 duration-500"></div>

              {/* Icon */}
              <div className="relative z-10 w-16 h-16 rounded-full bg-orange-500 text-white flex items-center justify-center text-3xl mb-6 transition-all duration-500 group-hover:bg-white group-hover:text-orange-500 group-hover:scale-110">

                {item.icon}

              </div>

              {/* Title */}
              <h3 className="relative z-10 text-2xl font-bold text-[#0B1F3A] transition-all duration-500 group-hover:text-white">

                {item.title}

              </h3>

              {/* Description */}
              <p className="relative z-10 mt-4 leading-7 text-gray-600 transition-all duration-500 group-hover:text-gray-200">

                {item.description}

              </p>

              {/* Bottom Line */}
              <div className="relative z-10 mt-8 h-1 w-12 rounded-full bg-orange-500 transition-all duration-500 group-hover:w-24 group-hover:bg-white"></div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;