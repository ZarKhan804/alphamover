import React, { useState } from "react";
import { Link } from "react-router-dom";

import { FaBars, FaTimes, FaChevronDown, FaPhoneAlt } from "react-icons/fa";

import MoverLogo from "../assets/mover.jpeg";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const [servicesOpen, setServicesOpen] = useState(false);

  const [internationalOpen, setInternationalOpen] = useState(false);

  const [networkOpen, setNetworkOpen] = useState(false);

  const toggleServices = () => {
    setServicesOpen(!servicesOpen);
    setInternationalOpen(false);
    setNetworkOpen(false);
  };

  const toggleInternational = () => {
    setInternationalOpen(!internationalOpen);
    setServicesOpen(false);
    setNetworkOpen(false);
  };

  const toggleNetwork = () => {
    setNetworkOpen(!networkOpen);
    setServicesOpen(false);
    setInternationalOpen(false);
  };

  const closeMenu = () => {
    setMenuOpen(false);
    setServicesOpen(false);
    setInternationalOpen(false);
    setNetworkOpen(false);
  };

  return (
    <>
      {/* ================= TOP BAR ================= */}

      <div className="bg-[#0B1F3A] text-white">
        <div className="max-w-7xl mx-auto px-4 py-2 flex flex-col md:flex-row justify-between items-center gap-2 text-xs md:text-sm">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-5">
            <a
              href="tel:+923361700018"
              className="hover:text-orange-500 duration-300"
            >
              <h4 className="font-semibold">+92 336 1700018</h4>
            </a>

            <a
              href="mailto:alphapackermover@gmail.com"
              className="flex items-start gap-4 text-gray-300 hover:text-orange-500 duration-300"
            >
              <p>alphapackermover@gmail.com</p>
            </a>
          </div>

          <p className="text-center">
            Professional Packers & Movers | Cargo Services
          </p>
        </div>
      </div>

      {/* ================= NAVBAR ================= */}

      <header className="sticky top-0 z-50 bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 h-[100px] flex items-center  justify-between gap-4">
          {/* ================= LOGO ================= */}

          <Link to="/" className="flex items-center gap-3 shrink-0">
            <div className="w-24 h-12 sm:w-28 sm:h-14 md:w-32 md:h-16 bg-white rounded-lg border border-orange-500 shadow-md flex items-center justify-center p-1">
              <img
                src={MoverLogo}
                alt="Alpha Packers Logo"
                className="max-w-full max-h-full object-contain"
              />
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#0B1F3A]">
                Alpha Packers
              </h2>

              <p className="text-xs text-gray-500">Movers & Cargo Services</p>
            </div>
          </Link>

          {/* ================= DESKTOP MENU ================= */}

          <nav className="hidden lg:flex items-center gap-5 font-medium flex-1 justify-center">
            <Link
              to="/"
              className="hover:text-orange-500 duration-300 whitespace-nowrap"
            >
              Home
            </Link>

            <Link
              to="/about"
              className="hover:text-orange-500 duration-300 whitespace-nowrap"
            >
              About
            </Link>

            {/* ================= SERVICES ================= */}

            <div className="relative group">
              <button className="flex items-center gap-2 hover:text-orange-500 duration-300 whitespace-nowrap">
                Services
                <FaChevronDown className="text-xs" />
              </button>

              <div className="absolute left-0 top-10 w-72 bg-white rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible duration-300 overflow-hidden z-50">
                <Link
                  to="/domestic-moving"
                  className="block px-5 py-3 hover:bg-orange-50"
                >
                  Domestic Moving
                </Link>

                <Link
                  to="/office-relocation"
                  className="block px-5 py-3 hover:bg-orange-50"
                >
                  Office Relocation
                </Link>

                <Link
                  to="/packing-services"
                  className="block px-5 py-3 hover:bg-orange-50"
                >
                  Packing Services
                </Link>

                <Link
                  to="/warehouse-storage"
                  className="block px-5 py-3 hover:bg-orange-50"
                >
                  Warehouse Storage
                </Link>

                <Link
                  to="/vehicle-transportation"
                  className="block px-5 py-3 hover:bg-orange-50"
                >
                  Vehicle Transportation
                </Link>
              </div>
            </div>

            {/* ================= INTERNATIONAL ================= */}

            <div className="relative group">
              <button className="flex items-center gap-2 hover:text-orange-500 duration-300 whitespace-nowrap">
                International
                <FaChevronDown className="text-xs" />
              </button>

              <div className="absolute left-0 top-10 w-72 bg-white rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible duration-300 overflow-hidden z-50">
                <Link
                  to="/international-moving"
                  className="block px-5 py-3 hover:bg-orange-50"
                >
                  International Moving
                </Link>

                <Link
                  to="/air-cargo"
                  className="block px-5 py-3 hover:bg-orange-50"
                >
                  Air Cargo
                </Link>

                <Link
                  to="/sea-cargo"
                  className="block px-5 py-3 hover:bg-orange-50"
                >
                  Sea Cargo
                </Link>

                <Link
                  to="/road-freight"
                  className="block px-5 py-3 hover:bg-orange-50"
                >
                  Road Freight
                </Link>
              </div>
            </div>

            {/* ================= OUR NETWORK ================= */}

            <div className="relative group">
              <button className="flex items-center gap-2 hover:text-orange-500 duration-300 whitespace-nowrap">
                Our Network
                <FaChevronDown className="text-xs" />
              </button>

              <div className="absolute left-0 top-10 w-72 bg-white rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible duration-300 overflow-hidden z-50">
                <Link
                  to="/lahore-packers-movers"
                  className="block px-5 py-3 hover:bg-orange-50"
                >
                  Movers in Lahore
                </Link>

                <Link
                  to="/rawalpindi-packers-movers"
                  className="block px-5 py-3 hover:bg-orange-50"
                >
                  Movers in Rawalpindi
                </Link>

                <Link
                  to="/islamabad-packers-movers"
                  className="block px-5 py-3 hover:bg-orange-50"
                >
                  Movers in Islamabad
                </Link>

                <Link
                  to="/faisalabad-packers-movers"
                  className="block px-5 py-3 hover:bg-orange-50"
                >
                  Movers in Faisalabad
                </Link>

                <Link
                  to="/multan-packers-movers"
                  className="block px-5 py-3 hover:bg-orange-50"
                >
                  Movers in Multan
                </Link>

                <Link
                  to="/peshawar-packers-movers"
                  className="block px-5 py-3 hover:bg-orange-50"
                >
                  Movers in Peshawar
                </Link>

                <Link
                  to="/quetta-packers-movers"
                  className="block px-5 py-3 hover:bg-orange-50"
                >
                  Movers in Quetta
                </Link>

                <Link
                  to="/gujranwala-packers-movers"
                  className="block px-5 py-3 hover:bg-orange-50"
                >
                  Movers in Gujranwala
                </Link>

                <Link
                  to="/bahawalpur-packers-movers"
                  className="block px-5 py-3 hover:bg-orange-50"
                >
                  Movers in Bahawalpur
                </Link>
              </div>
            </div>

            <Link
              to="/gallery"
              className="hover:text-orange-500 duration-300 whitespace-nowrap"
            >
              Gallery
            </Link>

            <Link
              to="/contact"
              className="hover:text-orange-500 duration-300 whitespace-nowrap"
            >
              Contact
            </Link>
          </nav>

          {/* ================= RIGHT SIDE ================= */}

          <div className="hidden lg:flex items-center gap-5 shrink-0">
            <div className="flex items-center gap-2">
              <FaPhoneAlt className="text-orange-500" />

              <a
                href="tel:+923361700018"
                className="hover:text-orange-500 duration-300"
              >
                <p className="text-xs text-gray-500">Call Anytime</p>

                <h4 className="font-semibold">+92 336 1700018</h4>
              </a>
            </div>

            <Link
              to="/quote"
              className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-[#0B1F3A] duration-300"
            >
              Get Quote
            </Link>
          </div>

          {/* ================= MOBILE BUTTON ================= */}

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-3xl"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* ================= MOBILE MENU ================= */}

        {menuOpen && (
          <div className="lg:hidden bg-white border-t shadow-xl">
            <Link
              to="/"
              onClick={closeMenu}
              className="block px-6 py-4 border-b hover:bg-orange-50"
            >
              Home
            </Link>

            <Link
              to="/about"
              onClick={closeMenu}
              className="block px-6 py-4 border-b hover:bg-orange-50"
            >
              About
            </Link>

            {/* ================= MOBILE SERVICES ================= */}

            <div className="border-b">
              <button
                onClick={toggleServices}
                className="w-full px-6 py-4 flex justify-between items-center hover:bg-orange-50"
              >
                <span>Services</span>

                <FaChevronDown
                  className={`duration-300 ${servicesOpen ? "rotate-180" : ""}`}
                />
              </button>

              {servicesOpen && (
                <div className="bg-gray-50">
                  <Link
                    to="/domestic-moving"
                    onClick={closeMenu}
                    className="block px-10 py-3 border-t hover:bg-orange-100"
                  >
                    Domestic Moving
                  </Link>

                  <Link
                    to="/office-relocation"
                    onClick={closeMenu}
                    className="block px-10 py-3 border-t hover:bg-orange-100"
                  >
                    Office Relocation
                  </Link>

                  <Link
                    to="/packing-services"
                    onClick={closeMenu}
                    className="block px-10 py-3 border-t hover:bg-orange-100"
                  >
                    Packing Services
                  </Link>

                  <Link
                    to="/warehouse-storage"
                    onClick={closeMenu}
                    className="block px-10 py-3 border-t hover:bg-orange-100"
                  >
                    Warehouse Storage
                  </Link>

                  <Link
                    to="/vehicle-transportation"
                    onClick={closeMenu}
                    className="block px-10 py-3 border-t hover:bg-orange-100"
                  >
                    Vehicle Transportation
                  </Link>
                </div>
              )}
            </div>

            {/* ================= MOBILE INTERNATIONAL ================= */}

            <div className="border-b">
              <button
                onClick={toggleInternational}
                className="w-full px-6 py-4 flex justify-between items-center hover:bg-orange-50"
              >
                <span>International</span>

                <FaChevronDown
                  className={`duration-300 ${
                    internationalOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {internationalOpen && (
                <div className="bg-gray-50">
                  <Link
                    to="/international-moving"
                    onClick={closeMenu}
                    className="block px-10 py-3 border-t hover:bg-orange-100"
                  >
                    International Moving
                  </Link>

                  <Link
                    to="/air-cargo"
                    onClick={closeMenu}
                    className="block px-10 py-3 border-t hover:bg-orange-100"
                  >
                    Air Cargo
                  </Link>

                  <Link
                    to="/sea-cargo"
                    onClick={closeMenu}
                    className="block px-10 py-3 border-t hover:bg-orange-100"
                  >
                    Sea Cargo
                  </Link>

                  <Link
                    to="/road-freight"
                    onClick={closeMenu}
                    className="block px-10 py-3 border-t hover:bg-orange-100"
                  >
                    Road Freight
                  </Link>
                </div>
              )}
            </div>

            {/* ================= MOBILE NETWORK ================= */}

            <div className="border-b">
              <button
                onClick={toggleNetwork}
                className="w-full px-6 py-4 flex justify-between items-center hover:bg-orange-50"
              >
                <span>Our Network</span>

                <FaChevronDown
                  className={`duration-300 ${networkOpen ? "rotate-180" : ""}`}
                />
              </button>

              {networkOpen && (
                <div className="bg-gray-50">
                  {[
                    ["lahore-packers-movers", "Movers in Lahore"],
                    ["rawalpindi-packers-movers", "Movers in Rawalpindi"],
                    ["islamabad-packers-movers", "Movers in Islamabad"],
                    ["faisalabad-packers-movers", "Movers in Faisalabad"],
                    ["multan-packers-movers", "Movers in Multan"],
                    ["peshawar-packers-movers", "Movers in Peshawar"],
                    ["quetta-packers-movers", "Movers in Quetta"],
                    ["gujranwala-packers-movers", "Movers in Gujranwala"],
                    ["bahawalpur-packers-movers", "Movers in Bahawalpur"],
                  ].map((item, index) => (
                    <Link
                      key={index}
                      to={`/${item[0]}`}
                      onClick={closeMenu}
                      className="block px-10 py-3 border-t hover:bg-orange-100"
                    >
                      {item[1]}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/gallery"
              onClick={closeMenu}
              className="block px-6 py-4 border-b hover:bg-orange-50"
            >
              Gallery
            </Link>

            <Link
              to="/contact"
              onClick={closeMenu}
              className="block px-6 py-4 border-b hover:bg-orange-50"
            >
              Contact
            </Link>

            <Link
              to="/quote"
              onClick={closeMenu}
              className="block m-5 bg-orange-500 text-white text-center py-4 rounded-xl font-semibold hover:bg-[#0B1F3A] duration-300"
            >
              Get Quote
            </Link>
          </div>
        )}
      </header>
    </>
  );
};

export default Navbar;
