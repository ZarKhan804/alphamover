import React from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
} from "react-icons/fa";

const ContactForm = () => {
  return (
    <section className="py-24 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-16">

          <span className="uppercase tracking-[4px] text-orange-500 font-semibold">
            Contact Us
          </span>

          <h2 className="text-4xl lg:text-5xl font-bold text-[#0B1F3A] mt-4">
            Request A Free Moving Quote
          </h2>

          <p className="text-gray-600 mt-6 max-w-3xl mx-auto leading-8">
            Contact Alpha Packers today for professional moving,
            packing, storage and cargo services. Our experts are
            ready to help you 24/7.
          </p>

        </div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Left Side */}

          <div className="bg-[#0B1F3A] text-white rounded-3xl p-10">

            <h3 className="text-3xl font-bold">
              Contact Information
            </h3>

            <p className="text-gray-300 mt-5 leading-8">
              Our friendly team is available to answer your questions
              and provide a free quotation for your moving project.
            </p>

            <div className="space-y-8 mt-10">

              <div className="flex items-start gap-5">

                <div className="w-14 h-14 rounded-full bg-orange-500 flex items-center justify-center">
                  <FaPhoneAlt />
                </div>

                <div>

                  <h4 className="font-bold text-xl">
                    Phone Number
                  </h4>

                  <p className="text-gray-300 mt-2">
                    +92 300 1234567
                  </p>

                </div>

              </div>

              <div className="flex items-start gap-5">

                <div className="w-14 h-14 rounded-full bg-orange-500 flex items-center justify-center">
                  <FaEnvelope />
                </div>

                <div>

                  <h4 className="font-bold text-xl">
                    Email Address
                  </h4>

                  <p className="text-gray-300 mt-2">
                    info@alphapackers.com
                  </p>

                </div>

              </div>

              <div className="flex items-start gap-5">

                <div className="w-14 h-14 rounded-full bg-orange-500 flex items-center justify-center">
                  <FaMapMarkerAlt />
                </div>

                <div>

                  <h4 className="font-bold text-xl">
                    Office Address
                  </h4>

                  <p className="text-gray-300 mt-2">
                    Lahore, Punjab, Pakistan
                  </p>

                </div>

              </div>

              <div className="flex items-start gap-5">

                <div className="w-14 h-14 rounded-full bg-orange-500 flex items-center justify-center">
                  <FaClock />
                </div>

                <div>

                  <h4 className="font-bold text-xl">
                    Working Hours
                  </h4>

                  <p className="text-gray-300 mt-2">
                    Monday - Saturday
                  </p>

                  <p className="text-gray-300">
                    09:00 AM - 08:00 PM
                  </p>

                </div>

              </div>

            </div>

          </div>

          {/* Right Side */}

          <div className="bg-white rounded-3xl shadow-xl p-10">

            <form className="space-y-6">

              <input
                type="text"
                placeholder="Full Name"
                className="w-full border rounded-xl p-4 outline-none focus:border-orange-500"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full border rounded-xl p-4 outline-none focus:border-orange-500"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full border rounded-xl p-4 outline-none focus:border-orange-500"
              />

              <select className="w-full border rounded-xl p-4 outline-none focus:border-orange-500">
                <option>Select Service</option>
                <option>Domestic Moving</option>
                <option>International Moving</option>
                <option>Office Relocation</option>
                <option>Packing Services</option>
                <option>Warehouse Storage</option>
                <option>Vehicle Transportation</option>
              </select>

              <textarea
                rows="6"
                placeholder="Write Your Message..."
                className="w-full border rounded-xl p-4 outline-none resize-none focus:border-orange-500"
              ></textarea>

              <button
                type="submit"
                className="w-full bg-orange-500 hover:bg-orange-600 duration-300 text-white py-4 rounded-xl font-bold text-lg"
              >
                Send Message
              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
};

export default ContactForm;