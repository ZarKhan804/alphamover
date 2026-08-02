import { Link } from "react-router-dom";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import ContactForm from "../Components/ContactForm";
import CTA from "../Components/CTA";
import WhatsAppButton from "../Components/WhatsAppButton";
import ScrollToTop from "../Components/ScrollToTop";

function Multan() {
  return (
    <>
      <Navbar />

      {/* ================= HERO SECTION ================= */}

      <section
        className="relative h-[380px] md:h-[500px] lg:h-[600px] flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/Faisal_Masjid%2C_Islamabad.jpg/330px-Faisal_Masjid%2C_Islamabad.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 max-w-6xl px-6 text-center text-white">

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
            Professional Packers & Movers
            <br />
            in Islamabad
          </h1>

          <p className="mt-6 text-lg md:text-xl leading-9 max-w-3xl mx-auto">
            Reliable House Shifting, Office Relocation,
            Packing, Transportation & Cargo Services
            Throughout Islamabad.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-10">

            <Link
              to="/quote"
              className="bg-orange-500 hover:bg-orange-600 px-8 py-4 rounded-lg font-semibold duration-300"
            >
              Get Free Quote
            </Link>

            <Link
              to="/contact"
              className="border border-white bg-white text-black hover:bg-white hover:text-black px-8 py-4 rounded-lg duration-300"
            >
              Contact Us
            </Link>

          </div>

        </div>

      </section>

      {/* ================= INTRO ================= */}
<section className="py-20 bg-white">
  <div className="max-w-7xl mx-auto px-5">

    <div className="text-center">

      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0B2D63]">
        Professional Packers and Movers in Islamabad
      </h2>

      <div className="max-w-6xl mx-auto mt-10">

        <p className="text-lg leading-10 text-gray-700">
          Alpha International Packers & Movers is recognized as one of the most trusted relocation companies providing complete packing, moving, transportation and logistics solutions throughout
          <span className="text-orange-500 font-semibold"> Islamabad</span>.
          We proudly serve homeowners, businesses, offices and industrial clients with safe, affordable and professionally managed relocation services. Whether you are planning to move a small apartment, a luxury house, a corporate office or commercial equipment, our experienced relocation specialists ensure that every stage of your move is carefully organized from start to finish. Using premium packing materials, modern handling equipment and well-maintained transportation vehicles, we protect your valuable belongings and deliver them safely to their destination.
        </p>

        <p className="mt-8 text-lg leading-10 text-gray-700">
          Every relocation project begins with proper planning and inspection. Our team carefully evaluates your moving requirements before preparing customized packing and transportation solutions. Fragile items, furniture, electronics, office documents and valuable household belongings are packed using international-quality materials to minimize the risk of damage during transit. From careful loading and secure transportation to organized unloading and placement, we maintain the highest professional standards to provide a smooth and stress-free moving experience. Our goal is not simply to transport your belongings but to deliver complete peace of mind throughout the relocation process.
        </p>

        <p className="mt-8 text-lg leading-10 text-gray-700">
          Besides providing professional relocation services in
          <span className="text-orange-500 font-semibold"> Multan</span>,
          Alpha International Packers & Movers also operates in

          <Link
            to="/lahore-packers-movers"
            className="text-orange-500 font-semibold hover:underline"
          >
            {" "}Lahore
          </Link>,

          <Link
            to="/rawalpindi-packers-movers"
            className="text-orange-500 font-semibold hover:underline"
          >
            {" "}Rawalpindi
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

          Our nationwide relocation network enables us to deliver consistent, reliable and high-quality moving services to customers across Pakistan while maintaining the same professional standards in every city.
        </p>

        <p className="mt-8 text-lg leading-10 text-gray-700">
          Customer satisfaction has always been the foundation of our success. We continuously invest in experienced staff, modern transportation systems and advanced packing techniques to ensure every relocation is completed safely, efficiently and on schedule. Whether you require local house shifting, office relocation, furniture moving, warehouse storage, cargo transportation or complete logistics management, Alpha International Packers & Movers remains committed to delivering dependable services with transparent pricing and exceptional customer support. Our reputation has been built on trust, reliability and professionalism, making us the preferred choice for individuals, families and businesses looking for the best packers and movers in Multan.
        </p>

      </div>

    </div>

  </div>
</section>
            {/* ================= WHY CHOOSE US ================= */}

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-5">

          <div className="text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0B2D63]">
              Why Residents of Islamabad Trust Alpha Packers?
            </h2>

            <p className="mt-5 max-w-3xl mx-auto text-lg text-gray-600 leading-8">
              We provide dependable relocation solutions with experienced
              movers, secure transportation, high-quality packing materials
              and a customer-first approach for every move.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-14">

            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl duration-300">
              <h3 className="text-2xl font-bold text-[#0B2D63]">
                Professional Packing
              </h3>
              <p className="mt-4 text-gray-600 leading-8">
                Every item is packed using premium quality materials to
                reduce the risk of damage during transportation.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl duration-300">
              <h3 className="text-2xl font-bold text-[#0B2D63]">
                Experienced Team
              </h3>
              <p className="mt-4 text-gray-600 leading-8">
                Our trained professionals handle residential and commercial
                moves with complete care and efficiency.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl duration-300">
              <h3 className="text-2xl font-bold text-[#0B2D63]">
                Safe Moving Process
              </h3>
              <p className="mt-4 text-gray-600 leading-8">
                From loading to unloading, every stage follows a secure and
                well-organized moving process.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl duration-300">
              <h3 className="text-2xl font-bold text-[#0B2D63]">
                Affordable Pricing
              </h3>
              <p className="mt-4 text-gray-600 leading-8">
                Transparent pricing with no hidden charges, suitable for
                homes, offices and businesses.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl duration-300">
              <h3 className="text-2xl font-bold text-[#0B2D63]">
                Fast Delivery
              </h3>
              <p className="mt-4 text-gray-600 leading-8">
                We complete every relocation project on time while keeping
                your belongings safe throughout the journey.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl duration-300">
              <h3 className="text-2xl font-bold text-[#0B2D63]">
                Customer Satisfaction
              </h3>
              <p className="mt-4 text-gray-600 leading-8">
                Our commitment to quality service has made us a trusted name
                for relocation services across Multan.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* ================= OUR SERVICES ================= */}

      <section className="py-20 bg-white">

        <div className="max-w-7xl mx-auto px-5">

          <div className="text-center">

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0B2D63]">
              Complete Moving Solutions in  Islamabad
            </h2>

            <p className="mt-5 max-w-3xl mx-auto text-lg text-gray-600 leading-8">
              We offer comprehensive relocation and logistics services
              designed for homeowners, offices and commercial businesses.
            </p>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-14">

            <div className="border rounded-xl p-8 hover:border-orange-500 hover:shadow-lg duration-300">
              <h3 className="text-2xl font-bold text-[#0B2D63]">
                Residential Relocation
              </h3>
              <p className="mt-4 text-gray-600 leading-8">
                Secure home shifting with careful packing, loading,
                transportation and unloading.
              </p>
            </div>

            <div className="border rounded-xl p-8 hover:border-orange-500 hover:shadow-lg duration-300">
              <h3 className="text-2xl font-bold text-[#0B2D63]">
                Corporate Office Moving
              </h3>
              <p className="mt-4 text-gray-600 leading-8">
                Organized office relocation with minimum business downtime.
              </p>
            </div>

            <div className="border rounded-xl p-8 hover:border-orange-500 hover:shadow-lg duration-300">
              <h3 className="text-2xl font-bold text-[#0B2D63]">
                Export & Import Cargo
              </h3>
              <p className="mt-4 text-gray-600 leading-8">
                Reliable domestic and international cargo handling with
                professional logistics support.
              </p>
            </div>

            <div className="border rounded-xl p-8 hover:border-orange-500 hover:shadow-lg duration-300">
              <h3 className="text-2xl font-bold text-[#0B2D63]">
                Furniture Relocation
              </h3>
              <p className="mt-4 text-gray-600 leading-8">
                Safe dismantling, wrapping, transportation and installation
                of home and office furniture.
              </p>
            </div>

            <div className="border rounded-xl p-8 hover:border-orange-500 hover:shadow-lg duration-300">
              <h3 className="text-2xl font-bold text-[#0B2D63]">
                Packing & Unpacking
              </h3>
              <p className="mt-4 text-gray-600 leading-8">
                Complete packing and unpacking services using durable
                protective materials.
              </p>
            </div>

            <div className="border rounded-xl p-8 hover:border-orange-500 hover:shadow-lg duration-300">
              <h3 className="text-2xl font-bold text-[#0B2D63]">
                Warehouse Storage
              </h3>
              <p className="mt-4 text-gray-600 leading-8">
                Safe and secure warehouse storage solutions for short-term
                and long-term requirements.
              </p>
            </div>

          </div>

        </div>
      </section>
            {/* ================= CITIES WE SERVE ================= */}

      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-5">

          <div className="text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0B2D63]">
              Our Network Across Pakistan
            </h2>

            <p className="mt-5 max-w-3xl mx-auto text-lg text-gray-600 leading-8">
              Alpha International Packers & Movers proudly serves customers in
              major cities across Pakistan with reliable packing, relocation,
              cargo and transportation services.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-14">

            <Link
              to="/lahore-packers-movers"
              className="bg-white shadow-lg rounded-xl p-5 text-center font-semibold hover:bg-orange-500 hover:text-white duration-300"
            >
              Lahore
            </Link>

            <Link
              to="/rawalpindi-packers-movers"
              className="bg-white shadow-lg rounded-xl p-5 text-center font-semibold hover:bg-orange-500 hover:text-white duration-300"
            >
              Rawalpindi
            </Link>

            <Link
              to="/multan-packers-movers"
              className="bg-orange-500 text-white shadow-lg rounded-xl p-5 text-center font-semibold"
            >
              Multan
            </Link>

            <Link
              to="/peshawar-packers-movers"
              className="bg-white shadow-lg rounded-xl p-5 text-center font-semibold hover:bg-orange-500 hover:text-white duration-300"
            >
              Peshawar
            </Link>

            <Link
              to="/quetta-packers-movers"
              className="bg-white shadow-lg rounded-xl p-5 text-center font-semibold hover:bg-orange-500 hover:text-white duration-300"
            >
              Quetta
            </Link>

            <Link
              to="/faisalabad-packers-movers"
              className="bg-white shadow-lg rounded-xl p-5 text-center font-semibold hover:bg-orange-500 hover:text-white duration-300"
            >
              Faisalabad
            </Link>

            <Link
              to="/gujranwala-packers-movers"
              className="bg-white shadow-lg rounded-xl p-5 text-center font-semibold hover:bg-orange-500 hover:text-white duration-300"
            >
              Gujranwala
            </Link>

            <Link
              to="/bahawalpur-packers-movers"
              className="bg-white shadow-lg rounded-xl p-5 text-center font-semibold hover:bg-orange-500 hover:text-white duration-300"
            >
              Bahawalpur
            </Link>

          </div>

        </div>
      </section>

      {/* ================= CONTACT SECTION ================= */}

      <ContactForm />

      {/* ================= CALL TO ACTION ================= */}

      <CTA />

      {/* ================= FLOATING BUTTONS ================= */}

      <WhatsAppButton />
      <ScrollToTop />

      {/* ================= FOOTER ================= */}

      <Footer />
    </>
  );
}

export default Multan;