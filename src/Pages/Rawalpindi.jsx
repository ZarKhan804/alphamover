import { Link } from "react-router-dom";

import {
  FaArrowRight,
  FaHome,
  FaTruckMoving,
  FaWarehouse,
  FaPhoneAlt,
  FaCheckCircle,
} from "react-icons/fa";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import ContactForm from "../Components/ContactForm";
import CTA from "../Components/CTA";
import WhatsAppButton from "../Components/WhatsAppButton";
import ScrollToTop from "../Components/ScrollToTop";

function Rawalpindi() {
  return (
    <>
      <Navbar />

      {/* ================= RAWALPINDI HERO SECTION ================= */}

      <section className="bg-[#081B33] overflow-hidden py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-5">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* LEFT CONTENT */}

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
                in
                <span className="text-orange-500"> Rawalpindi</span>
              </h1>

              <p className="mt-6 text-gray-300 text-lg leading-8">
                Alpha International Packers & Movers provides reliable house
                shifting, office relocation, packing, transportation and storage
                solutions in Rawalpindi with safe handling, professional staff
                and affordable moving packages.
              </p>

              <div className="flex flex-wrap gap-4 mt-8">
                <Link
                  to="/quote"
                  className="bg-orange-500 hover:bg-orange-600 duration-300 px-7 py-3 rounded-xl flex items-center gap-3 font-semibold"
                >
                  Get Free Quote
                  <FaArrowRight />
                </Link>

                <Link
                  to="/contact"
                  className="border border-white hover:bg-white hover:text-[#081B33] duration-300 px-7 py-3 rounded-xl font-semibold"
                >
                  Contact Now
                </Link>
              </div>

              {/* SMALL STATS */}

              <div className="grid grid-cols-3 gap-4 mt-10">
                <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                  <h3 className="text-2xl font-bold text-orange-500">15+</h3>

                  <p className="text-sm text-gray-300">Years</p>
                </div>

                <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                  <h3 className="text-2xl font-bold text-orange-500">500+</h3>

                  <p className="text-sm text-gray-300">Moves</p>
                </div>

                <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                  <h3 className="text-2xl font-bold text-orange-500">24/7</h3>

                  <p className="text-sm text-gray-300">Support</p>
                </div>
              </div>
            </div>

            {/* RIGHT IMAGE */}

            <div className="relative">
              <img
                src="https://visitinpakistan.com/wp-content/uploads/2023/07/Golra-Sharif-Rawalpindi.jpg"
                alt="Rawalpindi Packers and Movers"
                className="rounded-[35px] h-[350px] lg:h-[450px] w-full object-cover shadow-2xl"
              />

              {/* FLOAT CARD */}

              <div className="absolute bottom-5 left-5 right-5 bg-white/90 backdrop-blur-md rounded-2xl p-5 shadow-xl">
                <div className="grid grid-cols-2 gap-4">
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
                      <h4 className="font-bold text-gray-800">Office Move</h4>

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
              Professional Packers & Movers Services in Rawalpindi
            </h2>

            <p className="mt-5 text-gray-600 max-w-3xl mx-auto leading-8">
              Alpha International Packers & Movers provides complete relocation
              solutions including house shifting, office relocation, packing,
              transportation and storage services in Rawalpindi.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <div className="bg-white rounded-3xl p-8 shadow-lg hover:-translate-y-2 duration-300">
              <FaHome className="text-orange-500 text-4xl" />

              <h3 className="mt-5 text-xl font-bold text-[#0B2D63]">
                House Shifting Rawalpindi
              </h3>

              <p className="mt-3 text-gray-600 leading-7">
                Safe residential moving services with professional packing,
                loading and secure transportation.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-lg hover:-translate-y-2 duration-300">
              <FaTruckMoving className="text-orange-500 text-4xl" />

              <h3 className="mt-5 text-xl font-bold text-[#0B2D63]">
                Office Relocation
              </h3>

              <p className="mt-3 text-gray-600 leading-7">
                Complete office shifting solutions for companies and businesses.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-lg hover:-translate-y-2 duration-300">
              <FaWarehouse className="text-orange-500 text-4xl" />

              <h3 className="mt-5 text-xl font-bold text-[#0B2D63]">
                Storage Services
              </h3>

              <p className="mt-3 text-gray-600 leading-7">
                Secure storage solutions for furniture, equipment and goods.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SEO ARTICLE ================= */}

     {/* ================= SEO ARTICLE SECTION ================= */}

<section className="py-16 lg:py-20 bg-white">

  <div className="max-w-7xl mx-auto px-5">

    <h2 className="text-center text-[#0B2D63] text-3xl md:text-4xl lg:text-5xl font-bold">

      Best Packers and Movers in Rawalpindi

    </h2>


    <div className="max-w-6xl mx-auto mt-10 text-center">


      <p className="text-lg leading-10 text-gray-700">

        Alpha International Packers & Movers is one of the trusted relocation
        companies providing professional moving, packing, transportation and
        cargo solutions in
        <span className="text-orange-500 font-semibold"> Rawalpindi</span>.
        We specialize in house shifting, apartment relocation, office moving,
        commercial transportation and complete logistics services for
        individuals and businesses. Our experienced moving team uses quality
        packing materials, secure loading methods and professional handling
        techniques to ensure safe delivery of every item. From small household
        moves to large corporate relocations, we focus on proper planning,
        timely transportation and complete customer satisfaction.

      </p>




      <p className="mt-8 text-lg leading-10 text-gray-700">

        Whether you are moving within Rawalpindi, relocating to Islamabad or
        shifting to another city in Pakistan, our professional movers manage
        every stage of the relocation process including packing, loading,
        transportation, unloading and furniture placement. We provide
        customized moving solutions according to customer requirements.
        Our commitment to affordable pricing, reliable service and secure
        transportation has made Alpha International Packers & Movers a
        preferred choice for families and businesses.

      </p>




      <p className="mt-8 text-lg leading-10 text-gray-700">

        Besides Rawalpindi, our professional relocation services are also
        available in

        <Link
          to="/lahore-packers-movers"
          className="text-orange-500 font-semibold hover:underline"
        >
          {" "}Lahore
        </Link>,

        <Link
          to="/multan-packers-movers"
          className="text-orange-500 font-semibold hover:underline"
        >
          {" "}Multan
        </Link>,

        <Link
          to="/peshawar-packers-movers"
          className="text-orange-500 font-semibold hover:underline"
        >
          {" "}Peshawar
        </Link>,

        <Link
          to="/quetta-packers-movers"
          className="text-orange-500 font-semibold hover:underline"
        >
          {" "}Quetta
        </Link>,

        <Link
          to="/faisalabad-packers-movers"
          className="text-orange-500 font-semibold hover:underline"
        >
          {" "}Faisalabad
        </Link>,

        <Link
          to="/gujranwala-packers-movers"
          className="text-orange-500 font-semibold hover:underline"
        >
          {" "}Gujranwala
        </Link>

        and

        <Link
          to="/bahawalpur-packers-movers"
          className="text-orange-500 font-semibold hover:underline"
        >
          {" "}Bahawalpur
        </Link>.

        Our nationwide moving network helps us provide reliable packing,
        shifting and transportation services with the same professional
        standards in every location.

      </p>




      <p className="mt-8 text-lg leading-10 text-gray-700">

        Customer satisfaction is our top priority. Our trained relocation
        experts carefully handle furniture, electronics, office equipment,
        fragile items and valuable belongings using professional packing
        techniques. Whether you need local house shifting, office relocation,
        warehouse storage, cargo transportation or complete moving solutions,
        Alpha International Packers & Movers provides a safe, smooth and
        affordable relocation experience.

        Contact us today for a free moving consultation and discover why
        customers trust our professional packers and movers services across
        Rawalpindi and Pakistan.

      </p>


    </div>


  </div>


</section>

      {/* ================= WHY CHOOSE + FAQ ================= */}

      <section className="py-16 bg-[#F7F9FC]">
        <div className="max-w-6xl mx-auto px-5">
          <h2 className="text-center text-3xl lg:text-4xl font-bold text-[#0B2D63]">
            Why Choose Alpha Packers & Movers Rawalpindi?
          </h2>

          <div className="grid md:grid-cols-2 gap-8 mt-10">
            <div className="bg-white p-8 rounded-3xl shadow">
              <ul className="space-y-4 text-gray-700">
                <li className="flex gap-3">
                  <FaCheckCircle className="text-orange-500" />
                  Experienced Moving Team
                </li>

                <li className="flex gap-3">
                  <FaCheckCircle className="text-orange-500" />
                  Affordable Packages
                </li>

                <li className="flex gap-3">
                  <FaCheckCircle className="text-orange-500" />
                  Safe Packing System
                </li>

                <li className="flex gap-3">
                  <FaCheckCircle className="text-orange-500" />
                  24/7 Customer Support
                </li>
              </ul>
            </div>

            <div className="bg-[#081B33] text-white p-8 rounded-3xl">
              <h3 className="text-2xl font-bold">Frequently Asked Questions</h3>

              <p className="mt-5 text-gray-300">
                <strong>Do you provide packing services?</strong>
                <br />
                Yes, we provide complete packing solutions.
              </p>

              <p className="mt-5 text-gray-300">
                <strong>Do you cover Islamabad?</strong>
                <br />
                Yes, we provide services in Rawalpindi, Islamabad and nearby
                areas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FINAL COMPONENTS ================= */}

      <CTA />

      <WhatsAppButton />

      <ScrollToTop />

      <Footer />
    </>
  );
}

export default Rawalpindi;
