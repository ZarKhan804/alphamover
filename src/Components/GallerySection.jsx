import React from "react";

const galleryImages = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800",
    title: "House Shifting",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800",
    title: "Cargo Services",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=800",
    title: "Office Relocation",
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1553413077-190dd305871c?w=800",
    title: "Warehouse Storage",
  },
  {
    id: 5,
    image:
      "https://images.unsplash.com/photo-1494412651409-8963ce7935a7?w=800",
    title: "Professional Packing",
  },
  {
    id: 6,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAldQUBJcL5O8jJLWrTnGKqhIK3SiXiTukv52y0TU0KGuv8RCa6gv7bTM&s=10",
    title: "International Shipping",
  },
];

const GallerySection = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-16">

          <span className="uppercase tracking-[4px] text-orange-500 font-semibold">
            Our Gallery
          </span>

          <h2 className="text-4xl lg:text-5xl font-bold text-[#0B1F3A] mt-4">
            Our Recent Moving Projects
          </h2>

          <p className="max-w-3xl mx-auto text-gray-600 mt-6 leading-8">
            Take a look at some of our successful residential,
            commercial and international moving projects completed
            by our professional team.
          </p>

        </div>

        {/* Gallery */}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {galleryImages.map((item) => (

            <div
              key={item.id}
              className="relative overflow-hidden rounded-3xl group shadow-lg"
            >

              <img
                src={item.image}
                alt={item.title}
                className="w-full h-[320px] object-cover group-hover:scale-110 duration-700"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

              <div className="absolute bottom-6 left-6">

                <h3 className="text-white text-2xl font-bold">
                  {item.title}
                </h3>

                <p className="text-gray-200 mt-2">
                  Alpha Packers Professional Services
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
};

export default GallerySection;