import { Link } from "react-router-dom";
import {
  FaShieldAlt,
  FaTruckMoving,
  FaUsers,
  FaArrowRight,
} from "react-icons/fa";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import ContactForm from "../Components/ContactForm";
import CTA from "../Components/CTA";
import WhatsAppButton from "../Components/WhatsAppButton";
import ScrollToTop from "../Components/ScrollToTop";

function Quetta() {
  return (
    <>
      <Navbar />

      {/* ================= HERO ================= */}

     <section
  className="relative overflow-hidden min-h-[420px] lg:min-h-[480px] flex items-center"
  style={{
    backgroundImage:
      "url('https://t3.ftcdn.net/jpg/20/28/38/90/360_F_2028389091_ysf8AICZ3RqljkQi59M51WKxmfll4cbY.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
  <div className="absolute inset-0 bg-[#071B3B]/80"></div>

  <div className="relative max-w-7xl mx-auto w-full px-5 py-12 lg:py-16">
    <div className="grid lg:grid-cols-2 gap-10 items-center">
      {/* LEFT */}

      <div>
        <span className="inline-block bg-orange-500/20 border border-orange-400 text-orange-300 px-5 py-2 rounded-full text-sm font-semibold">
          Trusted Relocation Company in Pakistan
        </span>

        <h1 className="mt-5 text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
          Packers & Movers
          <br />
          <span className="text-orange-500">Quetta</span>
        </h1>

        <p className="mt-5 text-base lg:text-lg leading-8 text-gray-200">
          Professional house shifting, office relocation, cargo
          transportation and complete moving solutions across Quetta with
          safe packing, modern vehicles and experienced movers.
        </p>

        <div className="flex flex-wrap gap-4 mt-8">
          <Link
            to="/quote"
            className="group bg-orange-500 hover:bg-orange-600 px-7 py-3 rounded-lg font-semibold text-white flex items-center gap-3 duration-300 hover:scale-105"
          >
            Get Free Quote
            <FaArrowRight className="group-hover:translate-x-1 duration-300" />
          </Link>

          <Link
            to="/contact"
            className="border border-white px-7 py-3 bg-white text-black rounded-lg  hover:bg-white hover:text-[#0B2D63] duration-300"
          >
            Contact Us
          </Link>
        </div>

        {/* FEATURES */}

        <div className="grid grid-cols-3 gap-5 mt-10">
          <div className="text-center">
            <FaShieldAlt className="text-orange-500 text-4xl mx-auto" />
            <h4 className="text-white mt-3 font-semibold">Safe Packing</h4>
          </div>

          <div className="text-center">
            <FaTruckMoving className="text-orange-500 text-4xl mx-auto" />
            <h4 className="text-white mt-3 font-semibold">Fast Delivery</h4>
          </div>

          <div className="text-center">
            <FaUsers className="text-orange-500 text-4xl mx-auto" />
            <h4 className="text-white mt-3 font-semibold">Expert Team</h4>
          </div>
        </div>
      </div>

      {/* RIGHT */}

      <div className="hidden lg:flex justify-end">
        <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-8 w-[330px] shadow-2xl">
          <h2 className="text-3xl font-bold text-white">
            Why Choose
            <br />
            Alpha Packers?
          </h2>

          <div className="space-y-6 mt-8">
            <div>
              <h3 className="text-4xl font-bold text-orange-400">12+</h3>
              <p className="text-gray-200">Years Experience</p>
            </div>

            <div>
              <h3 className="text-4xl font-bold text-orange-400">8K+</h3>
              <p className="text-gray-200">Successful Relocations</p>
            </div>

            <div>
              <h3 className="text-4xl font-bold text-orange-400">100%</h3>
              <p className="text-gray-200">Customer Satisfaction</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
      {/* ================= ABOUT QUETTA ================= */}

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5">
          <div className="grid lg:grid-cols-12 gap-16 items-start">
            {/* LEFT */}

            <div className="lg:col-span-8">
              <span className="text-orange-500 font-bold uppercase tracking-[3px]">
                Premium Relocation Services
              </span>

              <h2 className="mt-5 text-4xl lg:text-5xl font-extrabold text-[#0B2D63] leading-tight">
                Reliable Packers & Movers
                <br />
                in Quetta
              </h2>

              <div className="w-28 h-1 bg-orange-500 rounded-full mt-6"></div>

              <p className="mt-10 text-lg leading-10 text-gray-700">
                Alpha International Packers & Movers proudly delivers
                professional relocation, packing and transportation services
                across
                <span className="text-orange-500 font-semibold"> Quetta </span>
                with complete dedication and attention to detail. Whether you
                are moving a house, apartment, office, warehouse or commercial
                business, our experienced team ensures every relocation project
                is completed safely, efficiently and without unnecessary delays.
              </p>

              <p className="mt-8 text-lg leading-10 text-gray-700">
                Every successful relocation begins with proper planning. Our
                specialists carefully inspect your moving requirements,
                recommend the most suitable packing methods and prepare a
                customized relocation strategy according to your needs.
                High-quality packing materials, secure wrapping techniques,
                trained staff and modern transportation vehicles allow us to
                move delicate furniture, electronics, office equipment and
                valuable household belongings with maximum protection throughout
                the journey.
              </p>

              <p className="mt-8 text-lg leading-10 text-gray-700">
                Besides providing relocation services in
                <span className="text-orange-500 font-semibold"> Quetta </span>
                we also proudly serve customers in
                <Link
                  to="/lahore-packers-movers"
                  className="text-orange-500 font-semibold hover:underline"
                >
                  {" "}
                  Lahore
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
                  to="/peshawar-packers-movers"
                  className="text-orange-500 font-semibold hover:underline"
                >
                  {" "}
                  Peshawar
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
                and
                <Link
                  to="/bahawalpur-packers-movers"
                  className="text-orange-500 font-semibold hover:underline"
                >
                  {" "}
                  Bahawalpur
                </Link>
                . Our nationwide relocation network enables us to provide
                consistent, secure and professional moving services across
                Pakistan while maintaining the same quality standards in every
                city.
              </p>
            </div>

            {/* RIGHT */}

            <div className="lg:col-span-4">
              <div className="sticky top-28 bg-[#0B2D63] rounded-3xl p-8 text-white shadow-2xl">
                <h3 className="text-3xl font-bold">Moving Facts</h3>

                <div className="space-y-8 mt-10">
                  <div className="border-b border-white/20 pb-6">
                    <h2 className="text-4xl font-extrabold text-orange-400">
                      4500+
                    </h2>

                    <p>Happy Customers</p>
                  </div>

                  <div className="border-b border-white/20 pb-6">
                    <h2 className="text-4xl font-extrabold text-orange-400">
                      24/7
                    </h2>

                    <p>Customer Support</p>
                  </div>

                  <div>
                    <h2 className="text-4xl font-extrabold text-orange-400">
                      100%
                    </h2>

                    <p>Safe & Secure Delivery</p>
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
            <span className="text-orange-500 font-bold uppercase tracking-[3px]">
              Why Choose Us
            </span>

            <h2 className="mt-5 text-4xl lg:text-5xl font-extrabold text-[#0B2D63]">
              Moving Excellence You Can Trust
            </h2>

            <p className="mt-6 max-w-3xl mx-auto text-lg text-gray-600 leading-9">
              We combine professional experience, modern equipment and
              customer-focused relocation solutions to deliver a safe, efficient
              and stress-free moving experience for every client.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
            {[
              {
                title: "Professional Packing",
                text: "Premium packing materials protect furniture, electronics and fragile belongings during transportation.",
              },
              {
                title: "On-Time Delivery",
                text: "Every relocation is carefully scheduled to ensure timely pickup and safe delivery.",
              },
              {
                title: "Experienced Team",
                text: "Our trained movers handle residential and commercial relocation with complete professionalism.",
              },
              {
                title: "Affordable Pricing",
                text: "Transparent pricing with no hidden charges and customized relocation packages.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-3 duration-500 border border-transparent hover:border-orange-500"
              >
                <div className="w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center text-2xl font-bold text-orange-500 group-hover:bg-orange-500 group-hover:text-white duration-300">
                  {index + 1}
                </div>

                <h3 className="mt-8 text-2xl font-bold text-[#0B2D63] group-hover:text-orange-500 duration-300">
                  {item.title}
                </h3>

                <p className="mt-5 text-gray-600 leading-8">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FINAL ARTICLE ================= */}

      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-5 text-center">
          <h2 className="text-4xl font-extrabold text-[#0B2D63]">
            Your Trusted Moving Partner in Quetta
          </h2>

          <p className="mt-10 text-lg leading-10 text-gray-700">
            Customer satisfaction has always remained the foundation of Alpha
            International Packers & Movers. Every relocation project is managed
            with careful planning, experienced supervision and strict quality
            standards to ensure complete peace of mind for our customers.
            Whether you are relocating your family, expanding your business or
            transporting valuable commercial equipment, our experienced team is
            committed to delivering a reliable and hassle-free moving
            experience. We believe every successful move begins with trust,
            professionalism and proper communication.
          </p>

          <p className="mt-8 text-lg leading-10 text-gray-700">
            From your first consultation until the final delivery, our
            relocation specialists remain available to guide you through every
            stage of the moving process. With modern transportation vehicles,
            skilled movers, secure packing materials and nationwide logistics
            support, we continue helping families and businesses relocate
            confidently across Pakistan. Contact Alpha International Packers &
            Movers today for a free quotation and experience professional moving
            services that prioritize safety, efficiency and complete customer
            satisfaction.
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

export default Quetta;
