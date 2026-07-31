import React from "react";
import { FaShieldAlt, FaTruckMoving, FaGlobe, FaHeadset } from "react-icons/fa";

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
              <div className="text-5xl text-orange-400 mb-6">{item.icon}</div>

              <h3 className="text-2xl font-bold mb-4">{item.title}</h3>

              <p className="text-gray-200 leading-7">{item.description}</p>
            </div>
          ))}
        </div>
      </div>


    <section className="mt-8 py-16 md:py-20">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

    <div className="text-center mb-10 md:mb-12">
      <span className="uppercase tracking-[3px] md:tracking-[4px] text-orange-500 font-semibold text-sm md:text-base">
        AlphaPackers.pk
      </span>

      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4 leading-tight">
        Professional Packers and Movers in Pakistan
      </h2>

      <p className="text-white mt-5 md:mt-6 max-w-4xl mx-auto leading-7 md:leading-8 text-sm sm:text-base">
        AlphaPackers.pk provides professional packing, moving, relocation,
        logistics and cargo services across Pakistan. Whether you are moving
        your home, office, apartment or commercial equipment, our experienced
        team ensures every item is packed carefully and transported safely.
      </p>
    </div>

    <div className="max-w-4xl mx-auto space-y-6 md:space-y-8 text-white leading-7 md:leading-8 text-justify text-sm sm:text-base">

      <p>
        Welcome to <strong>AlphaPackers.pk</strong>, one of Pakistan's trusted
        names for professional packing and moving services. We understand that
        relocating a home, office or business is much more than simply moving
        boxes from one location to another. Every move represents valuable
        belongings, important memories and significant investments that deserve
        careful handling. Our experienced team works with dedication, advanced
        packing techniques and reliable transportation to ensure every customer
        enjoys a smooth relocation experience from start to finish.
      </p>

      <p>
        Over the years, AlphaPackers.pk has helped families, businesses,
        students, offices and industries relocate safely across Pakistan. We
        combine professional planning with high-quality packing materials,
        trained movers and modern vehicles to reduce the stress commonly
        associated with moving. Our goal is to provide a service that is safe,
        affordable, punctual and completely focused on customer satisfaction.
      </p>

      <p>
        Every relocation project begins with proper planning. Our specialists
        evaluate the size of the move, understand customer requirements and
        prepare a customized moving strategy. This approach allows us to pack
        fragile items securely, organize furniture efficiently and transport
        everything with maximum protection. Whether you need local house
        shifting or long-distance relocation, our professional movers are ready
        to help.
      </p>

      <p>
        House shifting requires attention to detail because every household
        contains furniture, electronics, kitchen accessories, decorations,
        personal documents and sentimental belongings. At AlphaPackers.pk we
        carefully wrap every item using premium quality packing materials to
        minimize the risk of damage during loading, transportation and
        unloading. Our trained staff follows professional safety procedures to
        ensure each item reaches its destination in excellent condition.
      </p>

      <p>
        Businesses also require efficient relocation services to avoid
        unnecessary downtime. Our office moving solutions are designed to
        relocate workstations, computers, files, office furniture and equipment
        quickly and securely. We coordinate every stage of the relocation so
        companies can resume operations as soon as possible without disrupting
        productivity.
      </p>

    </div>

  </div>
</section>
    </section>
  );
};

export default FeatureSection;
