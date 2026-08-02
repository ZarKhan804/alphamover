import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaHome,
  FaTruckMoving,
  FaWarehouse,
  FaPhoneAlt,
} from "react-icons/fa";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import ContactForm from "../Components/ContactForm";
import CTA from "../Components/CTA";
import WhatsAppButton from "../Components/WhatsAppButton";
import ScrollToTop from "../Components/ScrollToTop";

function Bahawalpur() {
  return (
    <>
      <Navbar />

      {/* ================= HERO SECTION ================= */}

     <section
  className="bg-[#F9FAFB] overflow-hidden min-h-[320px] lg:min-h-[360px] flex items-center"
>
  <div className="max-w-7xl mx-auto w-full px-5 py-8 lg:py-10">

    <div className="grid lg:grid-cols-2 gap-8 items-center">

      {/* LEFT IMAGE */}

      <div className="relative">

        <img
          src="https://as1.ftcdn.net/v2/jpg/13/53/81/36/1000_F_1353813675_FUzjhVktXoEJ29LIeRdZylngbxM88IP7.jpg"
          alt="Bahawalpur Packers"
          className="rounded-[30px] h-[300px] lg:h-[500px] w-full object-cover shadow-2xl"
        />

        <div className="absolute bottom-4 left-4 bg-white rounded-2xl shadow-xl px-5 py-4">

          <h3 className="text-2xl font-bold text-orange-500">
            15+
          </h3>

          <p className="text-sm text-gray-600 font-medium">
            Years Experience
          </p>

        </div>

      </div>

      {/* RIGHT CONTENT */}

      <div>

        <span className="inline-block bg-orange-100 text-orange-600 font-semibold px-4 py-2 rounded-full text-sm">

          Trusted Packers & Movers

        </span>

        <h1 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight text-[#0B2D63]">

          Professional
          <br />

          Moving Services
          <br />

          in
          <span className="text-orange-500">
            {" "}Bahawalpur
          </span>

        </h1>

        <p className="mt-4 text-base leading-7 text-gray-600">

          Alpha International Packers & Movers delivers premium relocation,
          office shifting, packing, cargo and transportation services
          throughout Bahawalpur with complete safety, professionalism
          and affordable pricing.

        </p>

        <div className="flex flex-wrap gap-3 mt-6">

          <Link
            to="/quote"
            className="bg-orange-500 hover:bg-orange-600 duration-300 text-white px-6 py-3 rounded-xl flex items-center gap-2 font-semibold hover:scale-105"
          >
            Get Free Quote
            <FaArrowRight />
          </Link>

          <Link
            to="/contact"
            className="border-2 border-[#0B2D63] hover:bg-[#0B2D63] hover:text-white duration-300 px-6 py-3 rounded-xl font-semibold"
          >
            Contact Now
          </Link>

        </div>

        {/* FEATURES */}

        <div className="grid grid-cols-2 gap-3 mt-6">

          <div className="bg-white rounded-2xl p-4 shadow-lg hover:-translate-y-2 hover:shadow-xl duration-300">

            <FaHome className="text-orange-500 text-2xl" />

            <h3 className="font-bold text-lg mt-3">
              House Shifting
            </h3>

          </div>

          <div className="bg-white rounded-2xl p-4 shadow-lg hover:-translate-y-2 hover:shadow-xl duration-300">

            <FaTruckMoving className="text-orange-500 text-2xl" />

            <h3 className="font-bold text-lg mt-3">
              Office Moving
            </h3>

          </div>

          <div className="bg-white rounded-2xl p-4 shadow-lg hover:-translate-y-2 hover:shadow-xl duration-300">

            <FaWarehouse className="text-orange-500 text-2xl" />

            <h3 className="font-bold text-lg mt-3">
              Warehouse
            </h3>

          </div>

          <div className="bg-white rounded-2xl p-4 shadow-lg hover:-translate-y-2 hover:shadow-xl duration-300">

            <FaPhoneAlt className="text-orange-500 text-2xl" />

            <h3 className="font-bold text-lg mt-3">
              24/7 Support
            </h3>

          </div>

        </div>

      </div>

    </div>

  </div>

</section>
            {/* ================= ABOUT BAHAWALPUR ================= */}

      <section className="py-24 bg-white">

        <div className="max-w-7xl mx-auto px-5">

          <div className="text-center">

            <span className="text-orange-500 uppercase tracking-[4px] font-bold">

              Complete Relocation Solutions

            </span>

            <h2 className="mt-5 text-4xl lg:text-5xl font-extrabold text-[#0B2D63]">

              Best Packers & Movers
              <br />
              in Bahawalpur

            </h2>

            <div className="w-28 h-1 bg-orange-500 mx-auto rounded-full mt-6"></div>

          </div>

          <div className="grid lg:grid-cols-12 gap-14 mt-16">

            {/* LEFT */}

            <div className="lg:col-span-8">

              <p className="text-lg leading-10 text-gray-700">

                Alpha International Packers & Movers proudly provides
                professional relocation, packing, loading and transportation
                services across
                <span className="text-orange-500 font-semibold">
                  {" "}Bahawalpur{" "}
                </span>
                with complete safety and reliability. Whether you are moving
                your home, apartment, office, warehouse or commercial business,
                our experienced relocation experts carefully plan every step
                to ensure a smooth and stress-free moving experience. We use
                premium packing materials, advanced equipment and trained
                professionals to protect valuable furniture, electronics,
                office equipment and fragile household items during every
                stage of transportation.

              </p>

              <p className="mt-8 text-lg leading-10 text-gray-700">

                Every relocation project is different, which is why our team
                provides customized moving solutions according to your specific
                requirements. From careful packing and secure loading to
                organized transportation, unloading and placement, we maintain
                the highest quality standards throughout the entire relocation
                process. Our experienced movers work efficiently to reduce
                delays, protect your belongings and deliver exceptional
                customer service from the beginning of the move until final
                delivery. Customer satisfaction remains our highest priority,
                making Alpha International Packers & Movers a trusted name for
                reliable relocation services in Bahawalpur.

              </p>

              <p className="mt-8 text-lg leading-10 text-gray-700">

                In addition to serving
                <span className="text-orange-500 font-semibold">
                  {" "}Bahawalpur{" "}
                </span>
                we proudly offer professional relocation services in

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
                  to="/rawalpindi-packers-movers"
                  className="text-orange-500 font-semibold hover:underline"
                >
                  {" "}Rawalpindi
                </Link>,

                <Link
                  to="/faisalabad-packers-movers"
                  className="text-orange-500 font-semibold hover:underline"
                >
                  {" "}Faisalabad
                </Link>

                and

                <Link
                  to="/gujranwala-packers-movers"
                  className="text-orange-500 font-semibold hover:underline"
                >
                  {" "}Gujranwala
                </Link>,

                providing the same professional moving standards and reliable
                transportation services across Pakistan.

              </p>

            </div>

            {/* RIGHT */}

            <div className="lg:col-span-4">

              <div className="bg-[#0B2D63] rounded-3xl p-8 text-white shadow-2xl">

                <h3 className="text-3xl font-bold">

                  Why Clients Trust Us

                </h3>

                <div className="space-y-8 mt-10">

                  <div className="border-b border-white/20 pb-5">

                    <h2 className="text-4xl font-extrabold text-orange-400">
                      15+
                    </h2>

                    <p>Years of Experience</p>

                  </div>

                  <div className="border-b border-white/20 pb-5">

                    <h2 className="text-4xl font-extrabold text-orange-400">
                      6000+
                    </h2>

                    <p>Successful Moves</p>

                  </div>

                  <div>

                    <h2 className="text-4xl font-extrabold text-orange-400">
                      24/7
                    </h2>

                    <p>Customer Assistance</p>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>
            {/* ================= WHY CHOOSE US ================= */}

      <section className="py-24 bg-[#F8FAFC]">

        <div className="max-w-7xl mx-auto px-5">

          <div className="text-center">

            <span className="text-orange-500 uppercase tracking-[3px] font-bold">
              Why Alpha International Packers?
            </span>

            <h2 className="mt-5 text-4xl lg:text-5xl font-extrabold text-[#0B2D63]">
              Complete Moving Solutions
              <br />
              Designed Around Your Needs
            </h2>

            <p className="mt-6 max-w-3xl mx-auto text-lg text-gray-600 leading-9">
              We combine professional planning, modern transportation,
              experienced movers and premium packing materials to provide
              a completely stress-free relocation experience.
            </p>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

            {[
              {
                title: "Professional Packing",
                text: "Every item is packed carefully using premium quality materials for maximum protection.",
              },
              {
                title: "Secure Transportation",
                text: "Modern moving vehicles ensure your belongings arrive safely and on schedule.",
              },
              {
                title: "Experienced Movers",
                text: "Our trained relocation specialists manage residential and commercial moves professionally.",
              },
              {
                title: "Affordable Packages",
                text: "Customized relocation plans with transparent pricing and no hidden charges.",
              },
            ].map((item, index) => (

              <div
                key={index}
                className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-3 duration-500 border border-transparent hover:border-orange-500"
              >

                <div className="w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center text-orange-500 text-2xl font-bold group-hover:bg-orange-500 group-hover:text-white duration-300">
                  {index + 1}
                </div>

                <h3 className="mt-8 text-2xl font-bold text-[#0B2D63] group-hover:text-orange-500 duration-300">
                  {item.title}
                </h3>

                <p className="mt-5 text-gray-600 leading-8">
                  {item.text}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* ================= FINAL ARTICLE ================= */}

      <section className="py-24 bg-white">

        <div className="max-w-6xl mx-auto px-5 text-center">

          <h2 className="text-4xl lg:text-5xl font-extrabold text-[#0B2D63]">
            Choose Alpha International Packers & Movers
            <br />
            for Reliable Relocation in Bahawalpur
          </h2>

          <div className="w-28 h-1 bg-orange-500 rounded-full mx-auto mt-6"></div>

          <p className="mt-10 text-lg leading-10 text-gray-700">

            Whether you are planning a local move within Bahawalpur or
            relocating to another city in Pakistan, Alpha International
            Packers & Movers is committed to delivering a smooth,
            secure and professionally managed moving experience.
            Our dedicated relocation consultants carefully understand
            your requirements before preparing a customized moving plan
            that ensures maximum efficiency while protecting every item
            throughout the relocation process. From small apartments to
            luxury homes, offices, warehouses and commercial facilities,
            every project receives the same level of care and attention.

          </p>

          <p className="mt-8 text-lg leading-10 text-gray-700">

            Our reputation has been built on trust, punctuality,
            transparent pricing and customer satisfaction. We continue
            investing in skilled professionals, modern equipment and
            advanced logistics to provide dependable relocation
            solutions for families and businesses across Pakistan.
            If you are searching for experienced Packers & Movers in
            Bahawalpur, Alpha International Packers & Movers is your
            trusted relocation partner for safe packing, secure
            transportation and on-time delivery. Contact our team today
            for a free consultation and discover why thousands of
            customers rely on our professional moving services every
            year.

          </p>

        </div>

      </section>

      <ContactForm />

      <CTA />

      <WhatsAppButton />

      <ScrollToTop />

      <Footer />

    </>
  );
}

export default Bahawalpur;