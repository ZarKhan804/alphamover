import { Link } from "react-router-dom";

import {
  FaArrowRight,
  FaHome,
  FaTruckMoving,
  FaWarehouse,
  FaCheckCircle,
  FaShieldAlt,
  FaClock,
  FaStar,
  FaMapMarkerAlt,
} from "react-icons/fa";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import ContactForm from "../Components/ContactForm";
import WhatsAppButton from "../Components/WhatsAppButton";
import ScrollToTop from "../Components/ScrollToTop";

function Faisalabad() {
  return (
    <>
      <Navbar />

      {/* ================= HERO SECTION ================= */}

      <section className="bg-[#071A33] overflow-hidden py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-5">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <span className="inline-flex items-center gap-2 bg-orange-500/20 border border-orange-400 text-orange-400 px-5 py-2 rounded-full font-semibold">
                <FaCheckCircle />
                Trusted Packers & Movers
              </span>

              <h1 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
                Professional
                <br />
                Packers & Movers
                <br />
                in <span className="text-orange-500">Faisalabad</span>
              </h1>

              <p className="mt-6 text-gray-300 text-lg leading-8">
                Alpha International Packers & Movers provides professional house
                shifting, office relocation, factory moving, packing and
                transportation services in Faisalabad with secure handling and
                experienced moving staff.
              </p>

              <div className="flex flex-wrap gap-4 mt-8">
                <Link
                  to="/quote"
                  className="flex items-center gap-3 bg-orange-500 hover:bg-orange-600 px-8 py-3 rounded-xl font-semibold duration-300"
                >
                  Get Free Quote
                  <FaArrowRight />
                </Link>

                <Link
                  to="/contact"
                  className="border border-white px-8 py-3 rounded-xl font-semibold hover:bg-white hover:text-[#071A33] duration-300"
                >
                  Contact Now
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-4 mt-10">
                <div className="bg-white/10 rounded-xl p-4">
                  <h3 className="text-2xl font-bold text-orange-500">15+</h3>
                  <p className="text-sm text-gray-300">Years Experience</p>
                </div>

                <div className="bg-white/10 rounded-xl p-4">
                  <h3 className="text-2xl font-bold text-orange-500">5000+</h3>
                  <p className="text-sm text-gray-300">Successful Moves</p>
                </div>

                <div className="bg-white/10 rounded-xl p-4">
                  <h3 className="text-2xl font-bold text-orange-500">24/7</h3>
                  <p className="text-sm text-gray-300">Support</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
                alt="Faisalabad Packers Movers"
                className="w-full h-[380px] lg:h-[520px] object-cover rounded-[40px] shadow-2xl"
              />

              <div className="absolute bottom-5 left-5 right-5 bg-white/95 rounded-2xl p-5">
                <div className="grid grid-cols-2 gap-5">
                  <div className="flex items-center gap-3">
                    <FaHome className="text-orange-500 text-3xl" />

                    <div>
                      <h4 className="font-bold text-gray-800">Home Shifting</h4>
                      <p className="text-sm text-gray-500">Safe Moving</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <FaTruckMoving className="text-orange-500 text-3xl" />

                    <div>
                      <h4 className="font-bold text-gray-800">
                        Office Relocation
                      </h4>
                      <p className="text-sm text-gray-500">Professional</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SERVICES SECTION ================= */}

      <section className="py-16 bg-[#F7F9FC]">
        <div className="max-w-7xl mx-auto px-5">
          <div className="text-center">
            <span className="text-orange-500 font-semibold">Our Services</span>

            <h2 className="mt-3 text-3xl lg:text-4xl font-bold text-[#0B2D63]">
              Professional Packers & Movers Services in Faisalabad
            </h2>

            <p className="mt-5 max-w-3xl mx-auto text-gray-600 leading-8">
              Complete relocation solutions including house shifting, office
              relocation, factory moving, packing and transportation services
              across Faisalabad.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <div className="bg-white rounded-3xl p-8 shadow-lg hover:-translate-y-2 duration-300">
              <FaHome className="text-orange-500 text-4xl" />

              <h3 className="mt-5 text-xl font-bold text-[#0B2D63]">
                House Shifting Faisalabad
              </h3>

              <p className="mt-3 text-gray-600 leading-7">
                Professional residential moving services with expert packing,
                loading and safe transportation.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-lg hover:-translate-y-2 duration-300">
              <FaTruckMoving className="text-orange-500 text-4xl" />

              <h3 className="mt-5 text-xl font-bold text-[#0B2D63]">
                Office Relocation
              </h3>

              <p className="mt-3 text-gray-600 leading-7">
                Reliable office shifting services with secure handling of office
                equipment.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-lg hover:-translate-y-2 duration-300">
              <FaWarehouse className="text-orange-500 text-4xl" />

              <h3 className="mt-5 text-xl font-bold text-[#0B2D63]">
                Factory & Warehouse Moving
              </h3>

              <p className="mt-3 text-gray-600 leading-7">
                Industrial relocation solutions with professional transportation
                services.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* ================= SEO CONTENT SECTION ================= */}
<section className="py-16 bg-white">
  <div className="max-w-7xl mx-auto px-5">

    <h2 className="text-center text-3xl lg:text-5xl font-bold text-[#0B2D63]">
      Best Packers and Movers in Faisalabad
    </h2>

    <div className="max-w-6xl mx-auto mt-10 space-y-7 text-center">

      <p className="text-lg text-gray-700 leading-9">
        Alpha International Packers & Movers is one of the reliable and
        professional moving companies providing complete relocation solutions
        in Faisalabad. We specialize in house shifting, office relocation,
        factory moving, warehouse shifting, packing services and transportation
        solutions. Our mission is to provide safe, affordable and stress-free
        moving services for families, businesses and industries.
      </p>


      <p className="text-lg text-gray-700 leading-9">
        Faisalabad is one of the largest industrial cities of Pakistan where
        thousands of families and businesses require professional relocation
        services every year. Moving from one place to another requires proper
        planning, experienced workers and secure transportation. Alpha
        International Packers & Movers provides complete moving management
        including packing, loading, transportation, unloading and final
        placement of belongings.
      </p>


      <p className="text-lg text-gray-700 leading-9">
        Our professional team uses high-quality packing materials and modern
        techniques to protect your valuable items during transportation.
        Whether you are shifting a small apartment, a large house, an office
        building or an industrial setup, we provide customized moving solutions
        according to your requirements. Our trained staff carefully handles
        furniture, electronics, office equipment and fragile items with maximum
        safety.
      </p>


      <p className="text-lg text-gray-700 leading-9">
        We provide specialized
        <Link
          to="/house-shifting-faisalabad"
          className="text-orange-500 font-semibold mx-2 hover:underline"
        >
          House Shifting Services Faisalabad
        </Link>
        for residential customers who want a smooth and secure relocation
        experience. Our experts manage complete home moving from packing your
        household items to delivering them safely at your new location.
      </p>


      <p className="text-lg text-gray-700 leading-9">
        For companies and organizations, our
        <Link
          to="/office-relocation-faisalabad"
          className="text-orange-500 font-semibold mx-2 hover:underline"
        >
          Office Relocation Services
        </Link>
        help businesses move their offices without unnecessary delays. We
        understand the importance of business equipment and provide organized
        shifting plans to reduce downtime.
      </p>


      <p className="text-lg text-gray-700 leading-9">
        Alpha International Packers & Movers also provides industrial moving
        solutions for factories, warehouses and commercial units. Our
        experienced movers ensure safe handling of heavy machinery, stock and
        business materials with professional transportation support.
      </p>


      <p className="text-lg text-gray-700 leading-9">
        Our relocation network is not limited to Faisalabad. We also provide
        professional moving services in major cities of Pakistan including
        <Link
          to="/lahore-packers-movers"
          className="text-orange-500 font-semibold mx-2 hover:underline"
        >
          Lahore Packers and Movers
        </Link>,

        <Link
          to="/rawalpindi-packers-movers"
          className="text-orange-500 font-semibold mx-2 hover:underline"
        >
          Rawalpindi Packers and Movers
        </Link>,

        <Link
          to="/islamabad-packers-movers"
          className="text-orange-500 font-semibold mx-2 hover:underline"
        >
          Islamabad Packers and Movers
        </Link>,

        <Link
          to="/multan-packers-movers"
          className="text-orange-500 font-semibold mx-2 hover:underline"
        >
          Multan Packers and Movers
        </Link>,

        <Link
          to="/peshawar-packers-movers"
          className="text-orange-500 font-semibold mx-2 hover:underline"
        >
          Peshawar Packers and Movers
        </Link>

        and other important cities.
      </p>


      <p className="text-lg text-gray-700 leading-9">
        Choosing the right moving company is important for a safe relocation.
        Alpha International Packers & Movers focuses on customer satisfaction,
        transparent pricing, professional packing and timely delivery. Our goal
        is to make every move simple, secure and convenient for our customers.
      </p>


      <p className="text-lg text-gray-700 leading-9">
        If you are searching for the best packers and movers in Faisalabad,
        reliable house shifting services, office movers or professional
        transportation solutions, Alpha International Packers & Movers is ready
        to provide quality moving services with complete dedication and
        responsibility.
      </p>


    </div>

  </div>
</section>
      {/* ================= AREAS WE SERVE ================= */}

      <section className="py-16 bg-[#F7F9FC]">
        <div className="max-w-7xl mx-auto px-5">
          <div className="text-center">
            <span className="text-orange-500 font-semibold">
              Areas We Serve
            </span>

            <h2 className="mt-3 text-3xl lg:text-4xl font-bold text-[#0B2D63]">
              Packers & Movers Services Across Faisalabad
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-7 mt-12">
            <div className="bg-white rounded-3xl p-7 shadow-lg">
              <FaMapMarkerAlt className="text-orange-500 text-3xl" />

              <h3 className="mt-4 text-xl font-bold text-[#0B2D63]">
                Residential Areas
              </h3>

              <p className="mt-3 text-gray-600 leading-7">
                D Ground, Peoples Colony, Madina Town, Gulberg Colony, Jinnah
                Colony and nearby areas.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-7 shadow-lg">
              <FaMapMarkerAlt className="text-orange-500 text-3xl" />

              <h3 className="mt-4 text-xl font-bold text-[#0B2D63]">
                Commercial Areas
              </h3>

              <p className="mt-3 text-gray-600 leading-7">
                Susan Road, Canal Road, Satiana Road, Sargodha Road and business
                locations.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-7 shadow-lg">
              <FaMapMarkerAlt className="text-orange-500 text-3xl" />

              <h3 className="mt-4 text-xl font-bold text-[#0B2D63]">
                Industrial Areas
              </h3>

              <p className="mt-3 text-gray-600 leading-7">
                Factory relocation, warehouse shifting and industrial moving
                services.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-5">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-orange-500 font-semibold">
                Why Choose Us
              </span>

              <h2 className="mt-3 text-3xl lg:text-4xl font-bold text-[#0B2D63]">
                Why Choose Alpha Packers & Movers Faisalabad?
              </h2>

              <p className="mt-5 text-gray-600 leading-8">
                We provide safe and reliable moving services with trained staff,
                quality packing material and secure transportation solutions.
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-3">
                  <FaCheckCircle className="text-orange-500" />
                  <p className="text-gray-700">Experienced Moving Team</p>
                </div>

                <div className="flex items-center gap-3">
                  <FaShieldAlt className="text-orange-500" />
                  <p className="text-gray-700">Safe Packing System</p>
                </div>

                <div className="flex items-center gap-3">
                  <FaClock className="text-orange-500" />
                  <p className="text-gray-700">On Time Delivery</p>
                </div>

                <div className="flex items-center gap-3">
                  <FaStar className="text-orange-500" />
                  <p className="text-gray-700">Customer Satisfaction</p>
                </div>
              </div>
            </div>

            <div className="bg-[#081B33] rounded-[35px] p-10 text-white">
              <h3 className="text-3xl font-bold">
                Stress Free Moving Experience
              </h3>

              <p className="mt-5 text-gray-300 leading-8">
                Our professional movers manage your complete relocation from
                packing to final placement safely.
              </p>

              <div className="grid grid-cols-2 gap-5 mt-8">
                <div className="bg-white/10 rounded-xl p-5">
                  <h4 className="text-3xl font-bold text-orange-500">100%</h4>
                  <p>Secure Handling</p>
                </div>

                <div className="bg-white/10 rounded-xl p-5">
                  <h4 className="text-3xl font-bold text-orange-500">24/7</h4>
                  <p>Support</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= MOVING PROCESS ================= */}

      <section className="py-16 bg-[#F7F9FC]">
        <div className="max-w-7xl mx-auto px-5">
          <h2 className="text-center text-3xl lg:text-4xl font-bold text-[#0B2D63]">
            Our Moving Process
          </h2>

          <div className="grid md:grid-cols-4 gap-6 mt-12">
            {[
              ["01", "Survey", "Understand requirements"],
              ["02", "Packing", "Professional packing"],
              ["03", "Moving", "Safe transportation"],
              ["04", "Delivery", "Final placement"],
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl p-6 text-center shadow-lg"
              >
                <div className="w-14 h-14 mx-auto bg-orange-500 rounded-full text-white flex items-center justify-center font-bold">
                  {item[0]}
                </div>

                <h3 className="mt-5 font-bold text-xl text-[#0B2D63]">
                  {item[1]}
                </h3>

                <p className="mt-3 text-gray-600">{item[2]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* ================= RELATED CITIES ================= */}

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-5">
          <h2 className="text-center text-3xl lg:text-4xl font-bold text-[#0B2D63]">
            Other Cities We Serve
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-10">
            {[
              ["Lahore", "/lahore-packers-movers"],
              ["Rawalpindi", "/rawalpindi-packers-movers"],
              ["Multan", "/multan-packers-movers"],
              ["Gujranwala", "/gujranwala-packers-movers"],
              ["Bahawalpur", "/bahawalpur-packers-movers"],
              ["Peshawar", "/peshawar-packers-movers"],
              ["Quetta", "/quetta-packers-movers"],
              ["Islamabad", "/islamabad-packers-movers"],
            ].map((city, index) => (
              <Link
                key={index}
                to={city[1]}
                className="bg-[#F7F9FC] p-5 rounded-2xl text-center font-semibold text-[#0B2D63] hover:text-orange-500 hover:-translate-y-2 duration-300"
              >
                {city[0]} Packers
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CUSTOMER REVIEWS ================= */}

      <section className="py-16 bg-[#F7F9FC]">
        <div className="max-w-7xl mx-auto px-5">
          <div className="text-center">
            <span className="text-orange-500 font-semibold">
              Customer Reviews
            </span>

            <h2 className="mt-3 text-3xl lg:text-4xl font-bold text-[#0B2D63]">
              What Our Customers Say
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <div className="bg-white rounded-3xl p-7 shadow-lg">
              <div className="flex text-orange-500 gap-1">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </div>

              <p className="mt-5 text-gray-600 leading-7">
                Excellent moving service. Team was professional and handled our
                furniture safely.
              </p>

              <h4 className="mt-5 font-bold text-[#0B2D63]">Muhammad Ali</h4>
            </div>

            <div className="bg-white rounded-3xl p-7 shadow-lg">
              <div className="flex text-orange-500 gap-1">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </div>

              <p className="mt-5 text-gray-600 leading-7">
                Very reliable packers and movers in Faisalabad. Delivery was on
                time and secure.
              </p>

              <h4 className="mt-5 font-bold text-[#0B2D63]">Ahmed Khan</h4>
            </div>

            <div className="bg-white rounded-3xl p-7 shadow-lg">
              <div className="flex text-orange-500 gap-1">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </div>

              <p className="mt-5 text-gray-600 leading-7">
                Professional staff and affordable pricing. Highly recommended
                for shifting.
              </p>

              <h4 className="mt-5 font-bold text-[#0B2D63]">Usman Malik</h4>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}

      <section className="py-20 bg-[#081B33]">
        <div className="max-w-6xl mx-auto px-5 text-center text-white">
          <h2 className="text-3xl md:text-5xl font-bold">
            Ready For A Safe Move?
          </h2>

          <p className="mt-5 text-gray-300 text-lg leading-8">
            Contact Alpha International Packers & Movers Faisalabad today for
            professional packing, shifting and transportation services.
          </p>

          <Link
            to="/quote"
            className="inline-flex items-center gap-3 mt-8 bg-orange-500 hover:bg-orange-600 px-8 py-4 rounded-xl font-semibold duration-300"
          >
            Get Free Quote
            <FaArrowRight />
          </Link>
        </div>
      </section>

      {/* ================= CONTACT SECTION ================= */}

      <ContactForm />

      {/* ================= FLOATING BUTTONS ================= */}

      <WhatsAppButton />

      <ScrollToTop />

      {/* ================= FOOTER ================= */}

      <Footer />
    </>
  );
}

export default Faisalabad;
