import { Link } from "react-router-dom";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import ContactForm from "../Components/ContactForm";
import CTA from "../Components/CTA";
import WhatsAppButton from "../Components/WhatsAppButton";
import ScrollToTop from "../Components/ScrollToTop";

function Peshawar() {
  return (
    <>
      <Navbar />

      {/* ================= HERO ================= */}

      <section
        className="relative h-[380px] md:h-[500px] lg:h-[600px] bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage:
            "url('https://thumbs.dreamstime.com/b/islamia-college-peshawar-pakistan-educational-institution-located-city-khyber-pakhtunkhwa-province-50150158.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 text-center text-white px-6 max-w-6xl">

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
            Professional Packers & Movers
            <br />
            in Peshawar
          </h1>

          <p className="mt-6 text-lg md:text-xl leading-9 max-w-3xl mx-auto">
            Trusted House Shifting, Office Relocation,
            Packing, Transportation and Cargo
            Services Across Peshawar.
          </p>

          <div className="flex justify-center flex-wrap gap-4 mt-10">

            <Link
              to="/quote"
              className="bg-orange-500 hover:bg-orange-600 duration-300 px-8 py-4 rounded-lg font-semibold"
            >
              Get Free Quote
            </Link>

            <Link
              to="/contact"
              className="border border-white bg-white text-black hover:bg-white hover:text-black duration-300 px-8 py-4 rounded-lg font-semibold"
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

      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0B2D63] leading-tight">
        Professional Packers and Movers in Peshawar
      </h2>

      <div className="max-w-6xl mx-auto mt-10">

        <p className="text-lg leading-10 text-gray-700">

          Alpha International Packers & Movers is proud to provide reliable,
          secure and affordable relocation services throughout
          <span className="text-orange-500 font-semibold"> Peshawar</span>.
          We understand that moving to a new home or relocating an office is
          more than simply transporting furniture—it requires careful planning,
          professional packing and experienced handling to ensure everything
          arrives safely. Our dedicated relocation specialists are trained to
          manage every stage of the moving process with precision, giving our
          customers complete peace of mind.

        </p>

        <p className="mt-8 text-lg leading-10 text-gray-700">

          From small residential moves to large commercial relocations,
          Alpha International Packers & Movers provides customized moving
          solutions designed to meet the unique requirements of every client.
          We use premium packing materials, advanced wrapping techniques and
          modern transportation vehicles to protect valuable household goods,
          office equipment, furniture and fragile belongings throughout the
          entire journey. Every relocation project is carefully planned,
          professionally managed and completed on schedule, making us one of
          the most trusted moving companies serving Peshawar and surrounding
          areas.

        </p>
                <p className="mt-8 text-lg leading-10 text-gray-700">

          Our comprehensive relocation services include house shifting,
          apartment moving, office relocation, furniture transportation,
          packing and unpacking, warehouse storage, cargo handling and
          complete logistics management. Every service is performed by
          experienced professionals who understand the importance of
          protecting your valuable belongings throughout the relocation
          process. Whether you are moving within Peshawar or planning a
          long-distance relocation, our team focuses on delivering safe,
          efficient and cost-effective moving solutions with exceptional
          customer service.

        </p>

        <p className="mt-8 text-lg leading-10 text-gray-700">

          In addition to providing professional relocation services in
          <span className="text-orange-500 font-semibold"> Peshawar</span>,
          Alpha International Packers & Movers proudly serves customers across
          Pakistan, including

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
            to="/rawalpindi-packers-movers"
            className="text-orange-500 font-semibold hover:underline"
          >
            {" "}Rawalpindi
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
          </Link>,

          ensuring the same professional standards, reliable transportation
          and customer-focused moving solutions in every city we serve.

        </p>
                <p className="mt-8 text-lg leading-10 text-gray-700">

          Customer satisfaction has always remained the driving force behind
          our success. Our mission is to deliver relocation services that are
          not only fast and affordable but also completely secure and
          stress-free. Every member of our moving team is trained to handle
          delicate household items, office furniture, electronic equipment,
          business inventory and valuable possessions with the highest level
          of care and professionalism. We continuously improve our packing
          techniques, transportation methods and customer support to ensure
          every relocation project exceeds expectations. Our transparent
          pricing policy, professional work ethic and commitment to quality
          have earned the trust of families, corporate organizations and
          businesses throughout Peshawar.

        </p>

        <p className="mt-8 text-lg leading-10 text-gray-700">

          Whether you are planning a local move, relocating your office,
          shifting your complete household or transporting commercial goods,
          Alpha International Packers & Movers is your reliable relocation
          partner. From the initial consultation to the final delivery,
          we provide complete moving solutions tailored to your specific
          requirements. Our experienced professionals work efficiently to
          reduce moving stress while ensuring every item reaches its
          destination safely and on time. Contact Alpha International
          Packers & Movers today to receive a free quotation and discover
          why countless homeowners, business owners and organizations trust
          our professional moving services in
          <span className="text-orange-500 font-semibold"> Peshawar</span>
          and across Pakistan. We remain committed to delivering excellence,
          reliability and complete customer satisfaction with every move,
          making us one of the preferred packers and movers for residential,
          commercial and corporate relocation services.

        </p>

      </div>

    </div>

  </div>

</section>

      {/* ================= WHY CHOOSE US ================= */}

<section className="py-20 bg-gradient-to-b from-gray-50 to-white">

  <div className="max-w-7xl mx-auto px-5">

    <div className="text-center">

      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0B2D63]">

        Why Choose Alpha Packers in Peshawar?

      </h2>

      <p className="mt-6 max-w-3xl mx-auto text-lg text-gray-600 leading-8">

        We combine experience, modern packing methods,
        secure transportation and professional customer
        support to make every relocation smooth,
        affordable and stress-free.

      </p>

    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

      <div className="group bg-white rounded-2xl shadow-md hover:shadow-2xl hover:-translate-y-3 duration-500 p-8 border border-gray-100 hover:border-orange-500">

        <div className="text-5xl group-hover:scale-110 duration-500">
          📦
        </div>

        <h3 className="text-2xl font-bold mt-6 text-[#0B2D63]">
          Secure Packing
        </h3>

        <p className="mt-4 text-gray-600 leading-8">
          Every item is professionally wrapped using
          premium packing materials to ensure complete
          protection during transportation.
        </p>

      </div>

      <div className="group bg-white rounded-2xl shadow-md hover:shadow-2xl hover:-translate-y-3 duration-500 p-8 border border-gray-100 hover:border-orange-500">

        <div className="text-5xl group-hover:scale-110 duration-500">
          🚛
        </div>

        <h3 className="text-2xl font-bold mt-6 text-[#0B2D63]">

          Fast Transportation

        </h3>

        <p className="mt-4 text-gray-600 leading-8">

          Our modern moving fleet guarantees safe,
          efficient and on-time delivery across
          Peshawar and surrounding areas.

        </p>

      </div>

      <div className="group bg-white rounded-2xl shadow-md hover:shadow-2xl hover:-translate-y-3 duration-500 p-8 border border-gray-100 hover:border-orange-500">

        <div className="text-5xl group-hover:scale-110 duration-500">
          👨‍🔧
        </div>

        <h3 className="text-2xl font-bold mt-6 text-[#0B2D63]">

          Skilled Professionals

        </h3>

        <p className="mt-4 text-gray-600 leading-8">

          Our trained relocation specialists manage
          packing, loading, transportation and
          unloading with maximum care.

        </p>

      </div>

      <div className="group bg-white rounded-2xl shadow-md hover:shadow-2xl hover:-translate-y-3 duration-500 p-8 border border-gray-100 hover:border-orange-500">

        <div className="text-5xl group-hover:scale-110 duration-500">
          🏠
        </div>

        <h3 className="text-2xl font-bold mt-6 text-[#0B2D63]">

          House Relocation

        </h3>

        <p className="mt-4 text-gray-600 leading-8">

          Complete home shifting solutions including
          packing, dismantling, transportation and
          furniture setup.

        </p>

      </div>

      <div className="group bg-white rounded-2xl shadow-md hover:shadow-2xl hover:-translate-y-3 duration-500 p-8 border border-gray-100 hover:border-orange-500">

        <div className="text-5xl group-hover:scale-110 duration-500">
          🏢
        </div>

        <h3 className="text-2xl font-bold mt-6 text-[#0B2D63]">

          Office Moving

        </h3>

        <p className="mt-4 text-gray-600 leading-8">

          Professional office relocation with
          minimum downtime and organized equipment
          handling.

        </p>

      </div>

      <div className="group bg-white rounded-2xl shadow-md hover:shadow-2xl hover:-translate-y-3 duration-500 p-8 border border-gray-100 hover:border-orange-500">

        <div className="text-5xl group-hover:scale-110 duration-500">
          ⭐
        </div>

        <h3 className="text-2xl font-bold mt-6 text-[#0B2D63]">

          Trusted Company

        </h3>

        <p className="mt-4 text-gray-600 leading-8">

          Thousands of satisfied customers trust
          Alpha International Packers & Movers for
          reliable relocation services.

        </p>

      </div>

    </div>

  </div>

</section>

{/* ================= OUR MOVING SERVICES ================= */}

<section className="py-20 bg-white">

  <div className="max-w-7xl mx-auto px-5">

    <div className="text-center">

      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0B2D63]">

        Our Professional Services in Peshawar

      </h2>

      <p className="mt-6 max-w-3xl mx-auto text-lg text-gray-600 leading-8">

        We provide complete relocation and logistics
        services designed to meet residential,
        commercial and industrial moving needs.

      </p>

    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

      {[
        "House Shifting",
        "Office Relocation",
        "Packing Services",
        "Furniture Moving",
        "Cargo Services",
        "Warehouse Storage"
      ].map((service) => (

        <div
          key={service}
          className="group border rounded-2xl p-8 hover:border-orange-500 hover:shadow-xl hover:-translate-y-2 duration-500 cursor-pointer"
        >

          <h3 className="text-2xl font-bold text-[#0B2D63] group-hover:text-orange-500 duration-300">

            {service}

          </h3>

          <p className="mt-5 text-gray-600 leading-8">

            Professional, reliable and affordable
            relocation solutions delivered by our
            experienced moving specialists.

          </p>

        </div>

      ))}

    </div>

  </div>

</section>
      {/* ================= OUR NETWORK ================= */}

      <section className="py-20 bg-[#F8FAFC]">

        <div className="max-w-7xl mx-auto px-5">

          <div className="text-center">

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0B2D63]">

              Explore Our Network Across Pakistan

            </h2>

            <p className="mt-6 max-w-3xl mx-auto text-lg text-gray-600 leading-8">

              Alpha International Packers & Movers proudly
              serves customers in Pakistan's major cities.
              Click below to explore relocation services
              available in your city.

            </p>

          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">

            <Link
              to="/lahore-packers-movers"
              className="group bg-white rounded-xl shadow-md p-6 text-center hover:bg-orange-500 hover:text-white duration-300 hover:-translate-y-2"
            >
              <h3 className="font-bold text-lg">Lahore</h3>
            </Link>

            <Link
              to="/multan-packers-movers"
              className="group bg-white rounded-xl shadow-md p-6 text-center hover:bg-orange-500 hover:text-white duration-300 hover:-translate-y-2"
            >
              <h3 className="font-bold text-lg">Multan</h3>
            </Link>

            <Link
              to="/peshawar-packers-movers"
              className="group bg-orange-500 text-white rounded-xl shadow-md p-6 text-center"
            >
              <h3 className="font-bold text-lg">Peshawar</h3>
            </Link>

            <Link
              to="/quetta-packers-movers"
              className="group bg-white rounded-xl shadow-md p-6 text-center hover:bg-orange-500 hover:text-white duration-300 hover:-translate-y-2"
            >
              <h3 className="font-bold text-lg">Quetta</h3>
            </Link>

            <Link
              to="/rawalpindi-packers-movers"
              className="group bg-white rounded-xl shadow-md p-6 text-center hover:bg-orange-500 hover:text-white duration-300 hover:-translate-y-2"
            >
              <h3 className="font-bold text-lg">Rawalpindi</h3>
            </Link>

            <Link
              to="/faisalabad-packers-movers"
              className="group bg-white rounded-xl shadow-md p-6 text-center hover:bg-orange-500 hover:text-white duration-300 hover:-translate-y-2"
            >
              <h3 className="font-bold text-lg">Faisalabad</h3>
            </Link>

            <Link
              to="/gujranwala-packers-movers"
              className="group bg-white rounded-xl shadow-md p-6 text-center hover:bg-orange-500 hover:text-white duration-300 hover:-translate-y-2"
            >
              <h3 className="font-bold text-lg">Gujranwala</h3>
            </Link>

            <Link
              to="/bahawalpur-packers-movers"
              className="group bg-white rounded-xl shadow-md p-6 text-center hover:bg-orange-500 hover:text-white duration-300 hover:-translate-y-2"
            >
              <h3 className="font-bold text-lg">Bahawalpur</h3>
            </Link>

          </div>

        </div>

      </section>

      {/* ================= WHY CLIENTS CHOOSE US ================= */}

      <section className="py-20 bg-gradient-to-r from-[#0B2D63] to-[#123F84] text-white">

        <div className="max-w-7xl mx-auto px-5 text-center">

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">

            Ready To Move With Confidence?

          </h2>

          <p className="mt-6 text-lg leading-9 max-w-3xl mx-auto">

            Whether you are moving your house,
            office or commercial equipment,
            Alpha International Packers & Movers
            is committed to delivering a secure,
            affordable and hassle-free relocation
            experience across Peshawar.

          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-5">

            <Link
              to="/quote"
              className="bg-orange-500 hover:bg-orange-600 px-8 py-4 rounded-lg font-semibold duration-300 hover:scale-105"
            >
              Get Free Quote
            </Link>

            <Link
              to="/contact"
              className="border border-white px-8 py-4 rounded-lg hover:bg-white hover:text-[#0B2D63] duration-300"
            >
              Contact Now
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

export default Peshawar;