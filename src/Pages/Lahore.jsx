import { Link } from "react-router-dom";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import ContactForm from "../Components/ContactForm";
import CTA from "../Components/CTA";
import WhatsAppButton from "../Components/WhatsAppButton";
import ScrollToTop from "../Components/ScrollToTop";

function Lahore() {
  return (
    <>
      <Navbar />

      {/* ================= HERO ================= */}

    <section
  className="relative min-h-[420px] sm:min-h-[450px] md:min-h-[500px] lg:min-h-[550px] bg-center bg-cover flex items-center justify-center"
  style={{
    backgroundImage:
      "url('https://i.pinimg.com/originals/cf/c6/0a/cfc60a2bb0af534ee8f7da11f6a73c35.jpg')",
    backgroundPosition: "center",
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
  }}
>


  {/* Overlay */}
  <div className="absolute inset-0 bg-black/60"></div>



  <div className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8 text-center text-white">



    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
      Alpha International Packers & Movers
      <br />
      <span className="text-orange-500">
        in Lahore
      </span>
    </h1>




    <p className="mt-5 sm:mt-6 text-base sm:text-lg md:text-xl leading-7 md:leading-9 max-w-4xl mx-auto">
      Reliable House Shifting, Office Relocation, Furniture Moving,
      Packing, Transportation & Cargo Services Across Lahore.
    </p>





    <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">


      <Link
        to="/quote"
        className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 duration-300 px-8 py-4 rounded-lg font-semibold"
      >
        Get Free Quote
      </Link>



      <Link
        to="/contact"
        className="w-full sm:w-auto border border-white bg-white text-black hover:bg-transparent hover:text-white duration-300 px-8 py-4 rounded-lg font-semibold"
      >
        Contact Us
      </Link>



    </div>



  </div>



</section>

      {/* ================= INTRO ================= */}
<section className="py-16 lg:py-20 bg-white">
  <div className="max-w-7xl mx-auto px-5">
    <h2 className="text-center text-[#0B2D63] text-3xl md:text-4xl lg:text-5xl font-bold">
      Best Packers and Movers in Lahore
    </h2>

    <div className="max-w-6xl mx-auto mt-10 text-center">

      <p className="text-lg leading-10 text-gray-700">
        Alpha International Packers & Movers is one of the leading relocation
        companies providing reliable moving, packing, transportation and cargo
        solutions in
        <span className="text-orange-500 font-semibold"> Lahore</span>.
        We specialize in residential relocation, apartment shifting, office
        moving, commercial transportation and complete logistics services for
        individuals and businesses. Our experienced moving professionals use
        high-quality packing materials, modern equipment and secure loading
        techniques to ensure that every item reaches its destination safely.
        From small household moves to large corporate relocations, we focus on
        careful planning, timely delivery and complete customer satisfaction.
      </p>

      <p className="mt-8 text-lg leading-10 text-gray-700">
        Whether you are relocating within Lahore or moving to another city,
        our professional team manages every stage of the relocation process,
        including packing, loading, transportation, unloading and furniture
        placement. We understand that every move is different, which is why
        we provide customized moving solutions according to your specific
        requirements. Our commitment to quality service, affordable pricing
        and secure transportation has made Alpha International Packers &
        Movers a trusted choice for thousands of satisfied customers across
        Pakistan.
      </p>

      <p className="mt-8 text-lg leading-10 text-gray-700">
        Besides Lahore, our professional relocation services are also available
        in
        <Link
          to="/rawalpindi-packers-movers"
          className="text-orange-500 font-semibold hover:underline"
        >
          {" "}Rawalpindi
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
        Our nationwide network enables us to deliver dependable moving,
        packing and cargo services with the same level of professionalism in
        every city we serve.
      </p>

      <p className="mt-8 text-lg leading-10 text-gray-700">
        Customer satisfaction is at the heart of everything we do. Our trained
        relocation experts carefully handle fragile items, office equipment,
        furniture, electronics and valuable belongings using professional
        packing techniques to minimize the risk of damage during transport.
        Whether you require local house shifting, office relocation,
        international moving, warehouse storage or vehicle transportation,
        Alpha International Packers & Movers is committed to providing a
        smooth, stress-free and cost-effective moving experience. Contact us
        today for a free moving consultation and discover why businesses and
        homeowners continue to trust our relocation services throughout Lahore
        and across Pakistan.
      </p>

    </div>
  </div>
</section>
      {/* ================= WHY CHOOSE US ================= */}

      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-5">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0B2D63]">
              Why Choose Alpha Packers in Lahore?
            </h2>

            <p className="mt-5 text-lg text-gray-600 max-w-3xl mx-auto leading-8">
              We combine years of relocation experience with modern packing
              techniques, trained movers and secure transportation to make every
              move safe, affordable and stress-free.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-14">
            <div className="bg-white rounded-2xl shadow-lg p-8 hover:-translate-y-2 duration-300">
              <div className="text-5xl">📦</div>
              <h3 className="text-2xl font-bold mt-5 text-[#0B2D63]">
                Premium Packing
              </h3>
              <p className="mt-4 text-gray-600 leading-8">
                High-quality packing materials keep furniture, electronics and
                fragile items fully protected during transportation.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 hover:-translate-y-2 duration-300">
              <div className="text-5xl">🚚</div>
              <h3 className="text-2xl font-bold mt-5 text-[#0B2D63]">
                Safe Transportation
              </h3>
              <p className="mt-4 text-gray-600 leading-8">
                Modern moving vehicles with professional loading ensure safe and
                damage-free delivery across Lahore.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 hover:-translate-y-2 duration-300">
              <div className="text-5xl">👨‍🔧</div>
              <h3 className="text-2xl font-bold mt-5 text-[#0B2D63]">
                Skilled Movers
              </h3>
              <p className="mt-4 text-gray-600 leading-8">
                Our experienced relocation team carefully handles packing,
                loading, unloading and furniture placement.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 hover:-translate-y-2 duration-300">
              <div className="text-5xl">🏠</div>
              <h3 className="text-2xl font-bold mt-5 text-[#0B2D63]">
                House Shifting
              </h3>
              <p className="mt-4 text-gray-600 leading-8">
                Complete home relocation services with careful planning,
                dismantling, packing and reinstallation.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 hover:-translate-y-2 duration-300">
              <div className="text-5xl">🏢</div>
              <h3 className="text-2xl font-bold mt-5 text-[#0B2D63]">
                Office Relocation
              </h3>
              <p className="mt-4 text-gray-600 leading-8">
                Fast office shifting with minimum downtime for businesses and
                corporate clients.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 hover:-translate-y-2 duration-300">
              <div className="text-5xl">⏰</div>
              <h3 className="text-2xl font-bold mt-5 text-[#0B2D63]">
                On-Time Delivery
              </h3>
              <p className="mt-4 text-gray-600 leading-8">
                Every project is completed on schedule while maintaining the
                highest standards of safety and customer satisfaction.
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
              Professional Moving Services in Lahore
            </h2>

            <p className="mt-5 max-w-3xl mx-auto text-lg text-gray-600 leading-8">
              Alpha International Packers & Movers offers complete relocation
              solutions for homes, offices and businesses with professional
              packing, transportation and logistics support.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-14">
            <div className="border rounded-xl p-8 hover:border-orange-500 hover:shadow-xl duration-300">
              <h3 className="text-2xl font-bold text-[#0B2D63]">
                House Shifting
              </h3>
              <p className="mt-4 text-gray-600 leading-8">
                Safe and affordable home relocation with complete packing and
                unpacking services.
              </p>
            </div>

            <div className="border rounded-xl p-8 hover:border-orange-500 hover:shadow-xl duration-300">
              <h3 className="text-2xl font-bold text-[#0B2D63]">
                Office Relocation
              </h3>
              <p className="mt-4 text-gray-600 leading-8">
                Efficient office moving services with secure transportation of
                furniture and equipment.
              </p>
            </div>

            <div className="border rounded-xl p-8 hover:border-orange-500 hover:shadow-xl duration-300">
              <h3 className="text-2xl font-bold text-[#0B2D63]">
                Packing Services
              </h3>
              <p className="mt-4 text-gray-600 leading-8">
                Premium packing materials protect your valuable belongings
                during every move.
              </p>
            </div>

            <div className="border rounded-xl p-8 hover:border-orange-500 hover:shadow-xl duration-300">
              <h3 className="text-2xl font-bold text-[#0B2D63]">
                Furniture Moving
              </h3>
              <p className="mt-4 text-gray-600 leading-8">
                Professional dismantling, packing, moving and reinstallation of
                household furniture.
              </p>
            </div>

            <div className="border rounded-xl p-8 hover:border-orange-500 hover:shadow-xl duration-300">
              <h3 className="text-2xl font-bold text-[#0B2D63]">
                Cargo Services
              </h3>
              <p className="mt-4 text-gray-600 leading-8">
                Domestic and international cargo handling with secure logistics
                management.
              </p>
            </div>

            <div className="border rounded-xl p-8 hover:border-orange-500 hover:shadow-xl duration-300">
              <h3 className="text-2xl font-bold text-[#0B2D63]">
                Warehouse Storage
              </h3>
              <p className="mt-4 text-gray-600 leading-8">
                Secure warehouse facilities for short-term and long-term storage
                solutions.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* ================= CITIES WE SERVE ================= */}

      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-5">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center text-[#0B2D63]">
            We Also Serve These Cities
          </h2>

          <p className="text-center text-gray-600 mt-5 max-w-3xl mx-auto leading-8">
            Alpha International Packers & Movers provides professional
            relocation, packing, transportation and cargo services across
            Pakistan.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-12">
            <Link
              to="/lahore-packers-movers"
              className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-[#0B2D63] duration-300"
            >
              Lahore
            </Link>

            <Link
              to="/rawalpindi-packers-movers"
              className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-[#0B2D63] duration-300"
            >
              Rawalpindi
            </Link>

            <Link
              to="/multan-packers-movers"
              className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-[#0B2D63] duration-300"
            >
              Multan
            </Link>

            <Link
              to="/peshawar-packers-movers"
              className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-[#0B2D63] duration-300"
            >
              Peshawar
            </Link>

            <Link
              to="/quetta-packers-movers"
              className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-[#0B2D63] duration-300"
            >
              Quetta
            </Link>

            <Link
              to="/faisalabad-packers-movers"
              className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-[#0B2D63] duration-300"
            >
              Faisalabad
            </Link>

            <Link
              to="/gujranwala-packers-movers"
              className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-[#0B2D63] duration-300"
            >
              Gujranwala
            </Link>

            <Link
              to="/bahawalpur-packers-movers"
              className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-[#0B2D63] duration-300"
            >
              Bahawalpur
            </Link>
          </div>
        </div>
      </section>

      {/* ================= CONTACT ================= */}

      <ContactForm />

      {/* ================= CTA ================= */}

      <CTA />

      {/* ================= FLOATING BUTTONS ================= */}

      <WhatsAppButton />
      <ScrollToTop />

      {/* ================= FOOTER ================= */}

      <Footer />
    </>
  );
}

export default Lahore;
