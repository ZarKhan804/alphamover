import React from "react";
import { Link } from "react-router-dom";
import { FaPhoneAlt, FaArrowRight } from "react-icons/fa";

const CTA = () => {
  return (
    <section className="relative py-24 overflow-hidden">

      {/* Background */}

      <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F3A] via-[#163A63] to-[#0B1F3A]"></div>

      {/* Orange Circle */}

      <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-orange-500/20 blur-3xl"></div>

      <div className="absolute -bottom-20 -right-20 w-72 h-72 rounded-full bg-orange-500/20 blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-10 items-center">

          {/* Left */}

          <div>

            <span className="uppercase tracking-[4px] text-orange-400 font-semibold">

              Ready To Move?

            </span>

            <h2 className="text-4xl lg:text-6xl font-bold text-white mt-5 leading-tight">

              Let's Make Your
              <br />
              Move Stress Free

            </h2>

            <p className="text-gray-300 mt-8 leading-8 text-lg">

              Whether you are moving your home, office or sending cargo
              internationally, Alpha Packers provides reliable,
              affordable and professional relocation services.

            </p>

            <div className="flex flex-wrap gap-5 mt-10">

              <Link
                to="/quote"
                className="bg-orange-500 hover:bg-orange-600 duration-300 px-8 py-4 rounded-xl text-white font-semibold flex items-center gap-3"
              >
                Get Free Quote
                <FaArrowRight />
              </Link>

              <a
                href="tel:+923001234567"
                className="border border-white bg-white text-black hover:bg-white hover:text-[#0B1F3A] duration-300 px-8 py-4 rounded-xl  font-semibold flex items-center gap-3"
              >
                <FaPhoneAlt />
                Call Now
              </a>

            </div>

          </div>

          {/* Right */}

          <div>

            <div className="bg-white rounded-3xl p-10 shadow-2xl">

              <h3 className="text-3xl font-bold text-[#0B1F3A]">

                Why Choose Alpha Packers?

              </h3>

              <div className="mt-8 space-y-5">

                <div className="flex gap-4">

                  <div className="w-4 h-4 rounded-full bg-orange-500 mt-2"></div>

                  <p>Professional & Experienced Moving Team</p>

                </div>

                <div className="flex gap-4">

                  <div className="w-4 h-4 rounded-full bg-orange-500 mt-2"></div>

                  <p>100% Safe Packing Materials</p>

                </div>

                <div className="flex gap-4">

                  <div className="w-4 h-4 rounded-full bg-orange-500 mt-2"></div>

                  <p>Affordable & Transparent Pricing</p>

                </div>

                <div className="flex gap-4">

                  <div className="w-4 h-4 rounded-full bg-orange-500 mt-2"></div>

                  <p>Door To Door Moving Services</p>

                </div>

                <div className="flex gap-4">

                  <div className="w-4 h-4 rounded-full bg-orange-500 mt-2"></div>

                  <p>24/7 Customer Support</p>

                </div>

                <div className="flex gap-4">

                  <div className="w-4 h-4 rounded-full bg-orange-500 mt-2"></div>

                  <p>Domestic & International Cargo</p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default CTA;