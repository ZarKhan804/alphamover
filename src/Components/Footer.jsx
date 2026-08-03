import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaArrowRight,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer
      className="relative bg-cover bg-center bg-no-repeat text-white"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1600')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-[#08192F]/90"></div>

      {/* Content */}
      <div className="relative z-10">

        {/* Top */}
        <div className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-4 md:grid-cols-2 gap-12">

          {/* Company */}
          <div>

            <h2 className="text-4xl font-bold text-orange-500">
              Alpha Packers
            </h2>

            <div className="w-20 h-1 bg-orange-500 mt-3 rounded-full"></div>

            <p className="mt-6 text-gray-300 leading-8">
              Alpha Packers provides trusted packing, moving, cargo,
              relocation and logistics services across Pakistan and
              worldwide. Our experienced team ensures every shipment
              reaches safely and on time.
            </p>

            {/* Social */}
            <div className="flex gap-4 mt-8">

              <a
                href="https://facebook.com/"
                target="_blank"
                rel="noreferrer"
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-orange-500 duration-300 flex items-center justify-center text-lg"
              >
                <FaFacebookF />
              </a>

              <a
                href="https://instagram.com/"
                target="_blank"
                rel="noreferrer"
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-orange-500 duration-300 flex items-center justify-center text-lg"
              >
                <FaInstagram />
              </a>

              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="noreferrer"
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-orange-500 duration-300 flex items-center justify-center text-lg"
              >
                <FaLinkedinIn />
              </a>

              <a
                href="https://wa.me/"
                target="_blank"
                rel="noreferrer"
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-orange-500 duration-300 flex items-center justify-center text-lg"
              >
                <FaWhatsapp />
              </a>

            </div>

          </div>
                    {/* Quick Links */}

          <div>

            <h3 className="text-2xl font-bold mb-6">
              Quick Links
            </h3>

            <div className="w-16 h-1 bg-orange-500 rounded-full mb-6"></div>

            <div className="flex flex-col gap-4">

              <Link
                to="/"
                className="flex items-center gap-3 text-gray-300 hover:text-orange-500 duration-300"
              >
                <FaArrowRight className="text-sm" />
                Home
              </Link>

              <Link
                to="/about"
                className="flex items-center gap-3 text-gray-300 hover:text-orange-500 duration-300"
              >
                <FaArrowRight className="text-sm" />
                About
              </Link>

              <Link
                to="/services"
                className="flex items-center gap-3 text-gray-300 hover:text-orange-500 duration-300"
              >
                <FaArrowRight className="text-sm" />
                Services
              </Link>

              <Link
                to="/gallery"
                className="flex items-center gap-3 text-gray-300 hover:text-orange-500 duration-300"
              >
                <FaArrowRight className="text-sm" />
                Gallery
              </Link>

              <Link
                to="/contact"
                className="flex items-center gap-3 text-gray-300 hover:text-orange-500 duration-300"
              >
                <FaArrowRight className="text-sm" />
                Contact
              </Link>

            </div>

          </div>

          {/* Services */}

          <div>

            <h3 className="text-2xl font-bold mb-6">
              Our Services
            </h3>

            <div className="w-16 h-1 bg-orange-500 rounded-full mb-6"></div>

            <div className="flex flex-col gap-4">

              <Link
                to="/domestic-moving"
                className="flex items-center gap-3 text-gray-300 hover:text-orange-500 duration-300"
              >
                <FaArrowRight className="text-sm" />
                Domestic Moving
              </Link>

              <Link
                to="/international-moving"
                className="flex items-center gap-3 text-gray-300 hover:text-orange-500 duration-300"
              >
                <FaArrowRight className="text-sm" />
                International Moving
              </Link>

              <Link
                to="/air-cargo"
                className="flex items-center gap-3 text-gray-300 hover:text-orange-500 duration-300"
              >
                <FaArrowRight className="text-sm" />
                Air Cargo
              </Link>

              <Link
                to="/sea-cargo"
                className="flex items-center gap-3 text-gray-300 hover:text-orange-500 duration-300"
              >
                <FaArrowRight className="text-sm" />
                Sea Cargo
              </Link>

              <Link
                to="/road-freight"
                className="flex items-center gap-3 text-gray-300 hover:text-orange-500 duration-300"
              >
                <FaArrowRight className="text-sm" />
                Road Freight
              </Link>

            </div>

          </div>

          {/* Contact */}

          <div>

            <h3 className="text-2xl font-bold mb-6">
              Contact Us
            </h3>

            <div className="w-16 h-1 bg-orange-500 rounded-full mb-6"></div>

            <div className="space-y-6">

              {/* Phone */}

              <a
                href="tel:+923361700018"
                className="flex items-start gap-4 text-gray-300 hover:text-orange-500 duration-300"
              >
                <FaPhoneAlt className="text-orange-500 mt-1" />

                <div>
                  <h4 className="font-semibold text-white">
                    Phone
                  </h4>

                  <p>+92 3361700018</p>
                </div>

              </a>

              {/* Email */}

              <a
                href="mailto:alphapackermover@gmail.com"
                className="flex items-start gap-4 text-gray-300 hover:text-orange-500 duration-300"
              >
                <FaEnvelope className="text-orange-500 mt-1" />

                <div>
                  <h4 className="font-semibold text-white">
                    Email
                  </h4>

                  <p>alphapackermover@gmail.com</p>
                </div>

              </a>

              {/* Islamabad */}

              <a
                href="https://maps.app.goo.gl/1oyhZS8SHFQ3dscL8"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 text-gray-300 hover:text-orange-500 duration-300"
              >
                <FaMapMarkerAlt className="text-orange-500 mt-1" />

                <div>
                  <h4 className="font-semibold text-white">
                    Islamabad Office
                  </h4>

                  <p>Islamabad, Pakistan</p>
                </div>

              </a>

              {/* Lahore */}

              <a
                href="https://maps.app.goo.gl/nyNfK9PA3CAEkUd76"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 text-gray-300 hover:text-orange-500 duration-300"
              >
                <FaMapMarkerAlt className="text-orange-500 mt-1" />

                <div>
                  <h4 className="font-semibold text-white">
                    Lahore Office
                  </h4>

                  <p>Lahore, Pakistan</p>
                </div>

              </a>

            </div>

          </div>

        </div>

        {/* Bottom */}

        <div className="border-t border-white/20">

          <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4">

            <p className="text-gray-400 text-center md:text-left">
              © 2026 Alpha Packers. All Rights Reserved.
            </p>

            <p className="text-gray-400 text-sm text-center">
              Designed & Developed with ❤️ by Alpha Packers
            </p>

          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;