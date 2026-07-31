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

{/* ================== SEO ARTICLE ================== */}

<section className="py-16 md:py-20">
  <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

    <div className="text-center mb-12">
      <span className="text-orange-500 uppercase tracking-[3px] font-semibold text-sm">
        AlphaPackers.pk
      </span>

      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black mt-4 leading-tight">
        Trusted Packers and Movers in Pakistan
      </h2>

      <p className="text-black mt-5 max-w-3xl mx-auto leading-8 text-sm sm:text-base">
        Professional house shifting, office relocation, packing, logistics,
        cargo and transportation services across Pakistan.
      </p>
    </div>

    <div className="max-w-4xl mx-auto text-gray-200 space-y-7 leading-8 text-justify text-sm sm:text-base">

      <h3 className="text-2xl font-bold text-orange-500">
        Professional Moving Services by AlphaPackers.pk
      </h3>

      <p className="text-black">
        AlphaPackers.pk is a trusted name for professional packing and moving
        services in Pakistan. Moving from one location to another can be
        stressful, whether you are relocating your home, apartment, office or
        commercial business. Our experienced team is dedicated to making every
        relocation simple, secure and well organized. We use modern packing
        techniques, premium quality materials and reliable transportation to
        ensure your valuable belongings reach their destination safely and on
        time.
      </p>

      <p className="text-black">
        Every customer has different moving requirements, which is why we offer
        customized relocation solutions instead of a one-size-fits-all
        approach. Before every move, our experts carefully assess the items,
        plan the packing process and arrange the most suitable transportation.
        This professional planning helps reduce delays, prevent damage and
        create a smooth moving experience for families and businesses alike.
      </p>

      <h3 className="text-2xl font-bold text-orange-500">
        Safe House Shifting and Office Relocation
      </h3>

      <p className="text-black">
        House shifting requires extra care because every home contains valuable
        furniture, electronics, kitchen appliances, decorations and personal
        belongings. At AlphaPackers.pk, our trained movers carefully wrap,
        protect and transport every item using durable packing materials. We
        also provide professional office relocation services for companies that
        need to move computers, office furniture, important documents and
        equipment without interrupting daily business operations.
      </p>

      <p className="text-black">
        Our transportation network covers major cities throughout Pakistan,
        allowing us to provide dependable relocation services for both local
        and long-distance moves. Every vehicle is maintained to ensure safe
        transportation while our staff follows professional handling procedures
        during loading and unloading.
      </p>

      <h3 className="text-2xl font-bold text-orange-500">
        Customer Satisfaction is Our Priority
      </h3>

      <p className="text-black">
        Customer satisfaction is the foundation of our business. We believe
        every successful relocation depends on clear communication, careful
        planning and professional execution. From the first consultation until
        the final delivery, our team remains available to answer questions,
        provide updates and ensure complete peace of mind. Our goal is not only
        to move your belongings but also to build long-term trust through
        reliable and honest service.
      </p>

      <p className="text-black">
        Whether you require furniture moving, home relocation, office shifting,
        cargo transportation or complete logistics support, AlphaPackers.pk has
        the experience and resources to deliver professional results. We
        continue improving our services by adopting modern moving practices,
        maintaining high safety standards and focusing on customer needs. If
        you are looking for a dependable moving company in Pakistan,
        AlphaPackers.pk is ready to provide a secure, affordable and efficient
        relocation experience that you can trust.
      </p>

    </div>

  </div>
</section>

{/* ================== SEO ARTICLE END ================== */}
      
    </section>
  );
};

export default WhyChooseUs;