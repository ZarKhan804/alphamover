import React from "react";
import {
  FaTruckMoving,
  FaShieldAlt,
  FaClock,
  FaUsers,
  FaWarehouse,
  FaGlobeAsia,
} from "react-icons/fa";
import { Link } from "react-router-dom";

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
    <section className=" bg-gray-50">
      <section className="py-16 lg:py-20 bg-[#F9FAFB]">
        <div className="max-w-7xl mx-auto px-5">
          <h2
            className="text-center text-[#0B2D63] font-extrabold leading-tight
text-3xl sm:text-4xl lg:text-5xl"
          >
            Alpha International Packers & Movers -
            <br />
            Trusted Moving & Relocation Experts in Lahore
          </h2>

          <div className="mt-10 max-w-6xl mx-auto text-center">
            <p className="text-lg leading-10 text-black">
              Alpha International Packers & Movers is one of the most trusted
              packing and moving companies in Pakistan, providing professional
              relocation, transportation, cargo and logistics solutions for
              residential and commercial customers. Our mission is to make every
              relocation simple, secure and stress-free by providing complete
              moving assistance from planning to final delivery. With
              experienced movers, modern transportation vehicles and
              high-quality packing materials, we ensure that your valuable
              belongings are handled with maximum care and responsibility. We
              provide complete house shifting services in 
              <Link
                to="/lahore-packers-movers"
                className="text-orange-500 font-semibold hover:underline"
              >
                Lahore 
              </Link>
              including apartment shifting, luxury home relocation, furniture
              moving, packing and safe transportation. Our professional team
              understands that moving a home requires proper planning and
              attention, therefore we carefully pack every item including
              furniture, electronics, kitchen items and personal belongings to
              prevent any damage during transportation.
            </p>

            <p className="mt-8 text-lg leading-10 text-black">
              Along with Lahore, Alpha International Packers & Movers provides
              reliable moving services in major cities of Pakistan. Our
              professional network covers
              <Link
                to="/islamabad-packers-movers"
                className="text-orange-500 font-semibold hover:underline"
              >
                {" "}
                Islamabad
              </Link>
              ,
              <Link
                to="/rawalpindi-packers-movers"
                className="text-orange-500 font-semibold hover:underline"
              >
                {" "}
                Rawalpindi
              </Link>
              ,
              <Link
                to="/multan-packers-movers"
                className="text-orange-500 font-semibold hover:underline"
              >
                {" "}
                Multan
              </Link>
              ,
              <Link
                to="/faisalabad-packers-movers"
                className="text-orange-500 font-semibold hover:underline"
              >
                {" "}
                Faisalabad
              </Link>
              ,
              <Link
                to="/gujranwala-packers-movers"
                className="text-orange-500 font-semibold hover:underline"
              >
                {" "}
                Gujranwala
              </Link>
              ,
              <Link
                to="/peshawar-packers-movers"
                className="text-orange-500 font-semibold hover:underline"
              >
                {" "}
                Peshawar
              </Link>
              ,
              <Link
                to="/quetta-packers-movers"
                className="text-orange-500 font-semibold hover:underline"
              >
                {" "}
                Quetta
              </Link>
              and
              <Link
                to="/bahawalpur-packers-movers"
                className="text-orange-500 font-semibold hover:underline"
              >
                {" "}
                Bahawalpur
              </Link>
              . Our nationwide moving network allows customers to get the same
              professional quality services in different cities with reliable
              support.
            </p>

            <p className="mt-8 text-lg leading-10 text-black">
              Our office relocation services are specially designed for
              businesses that need safe and organized moving solutions. We
              understand that office shifting requires minimum downtime and
              careful handling of expensive equipment. Our trained staff manages
              office furniture, computers, documents and other business items
              with complete professionalism. From packing and loading to
              transportation and installation, we provide complete office
              relocation services according to customer requirements.
            </p>

            <p className="mt-8 text-lg leading-10 text-black">
              Alpha International Packers & Movers also specializes in
              commercial moving, warehouse shifting, cargo transportation and
              logistics management. Businesses can depend on our secure
              transportation solutions for moving goods, machinery, equipment
              and commercial products. Our team follows proper safety procedures
              and uses suitable packing techniques to ensure every shipment
              reaches its destination safely.
            </p>

            <p className="mt-8 text-lg leading-10 text-black">
              Choosing the right moving company is extremely important because
              your belongings require professional care and secure handling.
              Alpha International Packers & Movers focuses on customer
              satisfaction, transparent pricing, quality service and timely
              delivery. Our experienced movers provide complete support
              throughout the relocation process, making your moving experience
              easy and comfortable. Whether you need house shifting, office
              relocation, furniture transportation, packing services or cargo
              solutions, our team is always ready to provide professional
              assistance.
            </p>

            <p className="mt-8 text-lg leading-10 text-black">
              If you are searching for the best packers and movers in Pakistan,
              reliable house shifting services, professional office movers or
              affordable relocation solutions, Alpha International Packers &
              Movers is your trusted partner. With years of experience and a
              commitment to excellence, we continue to help families and
              businesses move safely across Pakistan.
            </p>
          </div>
        </div>
      </section>

      <div>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center">
            <span className="text-orange-500 font-semibold uppercase tracking-widest">
              Why Choose Us
            </span>

            <h2 className="text-4xl lg:text-5xl font-bold text-[#0B1F3A] mt-4">
              Trusted Packers & Movers
            </h2>

            <p className="max-w-3xl mx-auto mt-6 text-gray-600 leading-8">
              Alpha Packers offers premium relocation and cargo services backed
              by experienced professionals, modern transport, secure packing,
              and customer-first support.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16 ">
            {features.map((item) => (
              <div
                key={item.id}
                className="group relative overflow-hidden  rounded-3xl bg-orange-400/20  border border-gray-200 p-8 shadow-lg transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl hover:bg-gradient-to-br hover:from-[#0B1F3A] hover:via-[#163A63] hover:to-[#F97316]"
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
      </div>
    </section>
  );
};

export default WhyChooseUs;
