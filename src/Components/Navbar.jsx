import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes, FaChevronDown, FaPhoneAlt } from "react-icons/fa";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const [servicesOpen, setServicesOpen] = useState(false);

  const [internationalOpen, setInternationalOpen] = useState(false);

  

  const toggleServices = () => {
    setServicesOpen(!servicesOpen);
    setInternationalOpen(false);
  };

  const toggleInternational = () => {
    setInternationalOpen(!internationalOpen);
    setServicesOpen(false);
  };

  const closeMenu = () => {
    setMenuOpen(false);
    setServicesOpen(false);
    setInternationalOpen(false);
  };





  return (
    <>
      {/* ===================== TOP BAR ===================== */}

      <div className="bg-[#0B1F3A] text-white">
        <div className="max-w-7xl mx-auto px-4 py-2 flex flex-col md:flex-row justify-between items-center gap-2 text-xs md:text-sm">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-5 text-center">
            <a
              href="tel:+923361700018"
              className="block hover:text-orange-500 duration-300"
            >
              <h4 className="font-semibold">+92 336 1700018</h4>
            </a>
            <p>✉️ info@alphapackers.pk</p>
          </div>

          <p className="text-center">
            Professional Packers & Movers | Cargo Services
          </p>
        </div>
      </div>

      {/* ===================== NAVBAR ===================== */}

      <header className="sticky h-[100px] top-0 z-50 bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
          {/* LOGO */}

          <Link to="/" className="flex items-center gap-3">
            <div
              className="w-16 h-16 rounded-full overflow-hidden border-2 border-orange-500 shadow-lg flex items-center justify-center bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=500')",
              }}
            >
              <span className="text-[8px] leading-tight text-center font-extrabold text-white bg-black/50 px-1 py-0.5 rounded">
                Alpha
                <br />
                Packers
              </span>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#0B1F3A]">
                Alpha Packers
              </h2>

              <p className="text-xs text-gray-500">Movers & Cargo Services</p>
            </div>
          </Link>

          {/* DESKTOP MENU */}

          <nav className="hidden lg:flex items-center gap-8 font-medium">
            <Link to="/" className="hover:text-orange-500 duration-300">
              Home
            </Link>

            <Link to="/about" className="hover:text-orange-500 duration-300">
              About
            </Link>

            {/* SERVICES */}

            <div className="relative group">
              <button className="flex items-center gap-2 hover:text-orange-500 duration-300">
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

            {/* INTERNATIONAL */}

            <div className="relative group">
              <button className="flex items-center gap-2 hover:text-orange-500 duration-300">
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

            <Link to="/gallery" className="hover:text-orange-500 duration-300">
              Gallery
            </Link>

            <Link to="/contact" className="hover:text-orange-500 duration-300">
              Contact
            </Link>
          </nav>

          {/* RIGHT SIDE */}

          <div className="hidden lg:flex items-center gap-5">
            <div className="flex items-center gap-2">
              <FaPhoneAlt className="text-orange-500" />

              <a
                href="tel:+923361700018"
                className="block hover:text-orange-500 duration-300"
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

          {/* MOBILE BUTTON */}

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

            {/* SERVICES */}

            <div className="border-b">
              <button
                onClick={toggleServices}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-orange-50"
              >
                <span className="font-medium">Services</span>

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

            {/* INTERNATIONAL */}

            <div className="border-b">
              <button
                onClick={toggleInternational}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-orange-50"
              >
                <span className="font-medium">International</span>

                <FaChevronDown
                  className={`duration-300 ${internationalOpen ? "rotate-180" : ""}`}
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
