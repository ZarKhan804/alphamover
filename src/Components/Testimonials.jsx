import React from "react";
import { FaStar, FaQuoteLeft } from "react-icons/fa";

const testimonials = [
  {
    id: 1,
    name: "Ahmed Khan",
    city: "Lahore",
    image:
      "https://randomuser.me/api/portraits/men/32.jpg",
    review:
      "Alpha Packers made our house shifting completely stress-free. The team arrived on time, packed everything professionally, and delivered all our furniture without any damage.",
  },
  {
    id: 2,
    name: "Sarah Ali",
    city: "Islamabad",
    image:
      "https://randomuser.me/api/portraits/women/44.jpg",
    review:
      "Highly professional movers with excellent customer support. Their office relocation service was fast, organized and affordable.",
  },
  {
    id: 3,
    name: "Usman Tariq",
    city: "Karachi",
    image:
      "https://randomuser.me/api/portraits/men/65.jpg",
    review:
      "Excellent packing quality and timely delivery. I will definitely recommend Alpha Packers to anyone looking for reliable moving services.",
  },
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <span className="text-orange-500 uppercase tracking-[4px] font-semibold">
            Testimonials
          </span>

          <h2 className="text-4xl lg:text-5xl font-bold text-[#0B1F3A] mt-4">
            What Our Clients Say
          </h2>

          <p className="text-gray-600 mt-6 max-w-3xl mx-auto leading-8">
            Customer satisfaction is our highest priority. Here are some reviews
            from our happy clients.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {testimonials.map((item) => (

            <div
              key={item.id}
              className="bg-gray-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl duration-500 hover:-translate-y-3"
            >

              <FaQuoteLeft className="text-4xl text-orange-500 mb-6" />

              <p className="text-gray-600 leading-8">
                {item.review}
              </p>

              <div className="flex items-center mt-8">

                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 rounded-full object-cover"
                />

                <div className="ml-4">

                  <h3 className="text-xl font-bold text-[#0B1F3A]">
                    {item.name}
                  </h3>

                  <p className="text-gray-500">
                    {item.city}
                  </p>

                  <div className="flex text-yellow-400 mt-2">

                    <FaStar />
                    <FaStar />
                    <FaStar />
                    <FaStar />
                    <FaStar />

                  </div>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
};

export default Testimonials;