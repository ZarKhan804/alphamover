import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import CTA from "../Components/CTA";
import WhatsAppButton from "../Components/WhatsAppButton";
import ScrollToTop from "../Components/ScrollToTop";

function AirCargo() {
  return (
    <>
      <Navbar />

      {/* Hero Section */}

     {/* Hero Section */}

<section
  className="relative py-28 bg-cover bg-center bg-no-repeat overflow-hidden"
  style={{
    backgroundImage:
      "url('https://t4.ftcdn.net/jpg/02/10/94/23/360_F_210942390_FVQw9DEE67GupDvM4DDQ8dVDc9XSg9Xm.jpg')",
  }}
>
  {/* Dark Overlay */}
  <div className="absolute inset-0 bg-[#0B1F3A]/80"></div>

  {/* Content */}
  <div className="relative max-w-7xl mx-auto px-6 text-center">

    <span className="inline-block bg-orange-500 text-white px-5 py-2 rounded-full text-sm font-semibold uppercase tracking-widest shadow-lg">
      Fast & Secure
    </span>

    <h1 className="mt-6 text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
      Air Cargo <span className="text-orange-400">Services</span>
    </h1>

    <p className="mt-8 text-lg md:text-xl text-gray-200 max-w-3xl mx-auto leading-8">
      Alpha Packers provides fast, secure, and reliable air cargo
      transportation with professional handling, worldwide logistics,
      customs support, and on-time delivery for businesses and individuals.
    </p>

    <div className="mt-10 flex flex-col sm:flex-row justify-center gap-5">
      <button className="bg-orange-500 text-white hover:bg-orange-600 duration-300 px-8 py-4 rounded-lg font-semibold shadow-lg">
        Get Free Quote
      </button>

      <button className="border-2 bg-white text-black border-white text-white hover:bg-white hover:text-[#0B1F3A] duration-300 px-8 py-4 rounded-lg font-semibold">
        Learn More
      </button>
    </div>

  </div>
</section>



      {/* Introduction Section */}
{/* ================= Air Cargo Introduction ================= */}

<section className="py-20 bg-white overflow-hidden">
  <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

    {/* Image */}
    <div className="overflow-hidden rounded-3xl shadow-2xl group">
      <img
        src="https://images.pexels.com/photos/358319/pexels-photo-358319.jpeg?auto=compress&cs=tinysrgb&w=1200"
        alt="Air Cargo Services"
        className="w-full h-[500px] object-cover group-hover:scale-110 duration-700"
      />
    </div>

    {/* Content */}
    <div>

      <span className="inline-block bg-orange-100 text-orange-600 px-4 py-2 rounded-full text-sm font-semibold uppercase tracking-widest">
        Air Freight Solutions
      </span>

      <h2 className="text-4xl md:text-5xl font-bold text-[#0B1F3A] mt-6 leading-tight">
        Fast & Secure
        <span className="text-orange-500"> Air Cargo Services</span>
      </h2>

      <p className="text-gray-600 mt-6 leading-8 text-lg">
        We provide reliable air freight services for businesses and
        individuals who need fast, secure, and cost-effective cargo
        transportation across domestic and international destinations.
      </p>

      <p className="text-gray-600 mt-5 leading-8 text-lg">
        From cargo packaging and customs documentation to real-time
        tracking and on-time delivery, our experienced logistics team
        manages every shipment with maximum safety and efficiency.
      </p>

      <div className="mt-8 flex flex-wrap gap-4">
        <button className="bg-orange-500 hover:bg-orange-600 duration-300 px-8 py-3 rounded-lg text-white font-semibold shadow-lg">
          Get Free Quote
        </button>

        <button className="border-2 border-[#0B1F3A] text-[#0B1F3A] hover:bg-[#0B1F3A] hover:text-white duration-300 px-8 py-3 rounded-lg font-semibold">
          Contact Us
        </button>
      </div>

    </div>

  </div>
</section>

{/* ================= Air Cargo Features ================= */}

<section className="py-20 bg-gradient-to-b from-gray-100 to-white overflow-hidden">
  <div className="max-w-7xl mx-auto px-6">

    {/* Heading */}
    <div className="text-center mb-14">

      <span className="inline-block bg-orange-100 text-orange-600 px-4 py-2 rounded-full text-sm font-semibold uppercase tracking-wider">
        Premium Features
      </span>

      <h2 className="text-4xl md:text-5xl font-bold text-[#0B1F3A] mt-4">
        Air Cargo Features
      </h2>

      <p className="text-gray-600 mt-4 max-w-2xl mx-auto leading-8">
        Fast, secure and efficient air freight solutions designed for
        businesses and individuals worldwide.
      </p>

    </div>

    {/* Cards */}
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

      {/* Card 1 */}
      <div className="group bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-3 duration-500 border-b-4 border-transparent hover:border-orange-500 cursor-pointer">
        <div className="w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center text-3xl mb-6 group-hover:bg-orange-500 group-hover:text-white duration-500">
          ✈️
        </div>

        <h3 className="text-2xl font-bold text-[#0B1F3A] group-hover:text-orange-500 duration-300">
          Fast Delivery
        </h3>

        <p className="text-gray-600 mt-4 leading-7">
          Express air freight solutions ensuring your urgent shipments
          arrive quickly and safely.
        </p>
      </div>

      {/* Card 2 */}
      <div className="group bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-3 duration-500 border-b-4 border-transparent hover:border-orange-500 cursor-pointer">
        <div className="w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center text-3xl mb-6 group-hover:bg-orange-500 group-hover:text-white duration-500">
          🌍
        </div>

        <h3 className="text-2xl font-bold text-[#0B1F3A] group-hover:text-orange-500 duration-300">
          Global Network
        </h3>

        <p className="text-gray-600 mt-4 leading-7">
          Extensive worldwide airline partnerships connecting cargo
          to hundreds of international destinations.
        </p>
      </div>

      {/* Card 3 */}
      <div className="group bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-3 duration-500 border-b-4 border-transparent hover:border-orange-500 cursor-pointer">
        <div className="w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center text-3xl mb-6 group-hover:bg-orange-500 group-hover:text-white duration-500">
          📦
        </div>

        <h3 className="text-2xl font-bold text-[#0B1F3A] group-hover:text-orange-500 duration-300">
          Secure Handling
        </h3>

        <p className="text-gray-600 mt-4 leading-7">
          Professional packaging and careful handling for fragile,
          valuable and sensitive cargo.
        </p>
      </div>

      {/* Card 4 */}
      <div className="group bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-3 duration-500 border-b-4 border-transparent hover:border-orange-500 cursor-pointer">
        <div className="w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center text-3xl mb-6 group-hover:bg-orange-500 group-hover:text-white duration-500">
          📄
        </div>

        <h3 className="text-2xl font-bold text-[#0B1F3A] group-hover:text-orange-500 duration-300">
          Documentation
        </h3>

        <p className="text-gray-600 mt-4 leading-7">
          Complete support with customs clearance and shipping
          documentation for smooth transportation.
        </p>
      </div>

      {/* Card 5 */}
      <div className="group bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-3 duration-500 border-b-4 border-transparent hover:border-orange-500 cursor-pointer">
        <div className="w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center text-3xl mb-6 group-hover:bg-orange-500 group-hover:text-white duration-500">
          📍
        </div>

        <h3 className="text-2xl font-bold text-[#0B1F3A] group-hover:text-orange-500 duration-300">
          Live Tracking
        </h3>

        <p className="text-gray-600 mt-4 leading-7">
          Monitor your shipment with real-time updates from pickup
          until final delivery.
        </p>
      </div>

      {/* Card 6 */}
      <div className="group bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-3 duration-500 border-b-4 border-transparent hover:border-orange-500 cursor-pointer">
        <div className="w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center text-3xl mb-6 group-hover:bg-orange-500 group-hover:text-white duration-500">
          🤝
        </div>

        <h3 className="text-2xl font-bold text-[#0B1F3A] group-hover:text-orange-500 duration-300">
          Expert Team
        </h3>

        <p className="text-gray-600 mt-4 leading-7">
          Dedicated logistics professionals ensuring every shipment
          reaches its destination safely and on schedule.
        </p>
      </div>

    </div>

  </div>
</section>

            {/* Air Cargo Benefits */}

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-12">

            <h2 className="text-4xl font-bold text-[#0B1F3A]">
              Benefits Of Air Cargo Services
            </h2>

            <p className="text-gray-600 mt-3">
              Reliable air freight solutions designed for speed and safety.
            </p>

          </div>


          <div className="grid md:grid-cols-3 gap-6">


            <div className="bg-gray-100 p-6 rounded-2xl shadow-lg">

              <h3 className="text-xl font-bold text-orange-500">
                Faster Shipping
              </h3>

              <p className="text-gray-600 mt-3">
                Air cargo provides quick delivery for urgent and important
                shipments.
              </p>

            </div>



            <div className="bg-gray-100 p-6 rounded-2xl shadow-lg">

              <h3 className="text-xl font-bold text-orange-500">
                Worldwide Reach
              </h3>

              <p className="text-gray-600 mt-3">
                Send your goods to international destinations with ease.
              </p>

            </div>



            <div className="bg-gray-100 p-6 rounded-2xl shadow-lg">

              <h3 className="text-xl font-bold text-orange-500">
                High Security
              </h3>

              <p className="text-gray-600 mt-3">
                Your cargo receives professional care throughout the journey.
              </p>

            </div>


          </div>

        </div>
      </section>

            {/* Air Cargo Shipping Process */}

      <section className="py-20 bg-gray-100">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-12">

            <h2 className="text-4xl font-bold text-[#0B1F3A]">
              Our Air Cargo Process
            </h2>

            <p className="text-gray-600 mt-3">
              Simple and professional process for smooth air shipments.
            </p>

          </div>


          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">


            <div className="bg-white p-6 rounded-2xl shadow text-center">

              <h3 className="text-xl font-bold text-orange-500">
                01. Booking
              </h3>

              <p className="text-gray-600 mt-3">
                We collect shipment details and arrange the best air cargo solution.
              </p>

            </div>



            <div className="bg-white p-6 rounded-2xl shadow text-center">

              <h3 className="text-xl font-bold text-orange-500">
                02. Packaging
              </h3>

              <p className="text-gray-600 mt-3">
                Cargo is packed according to safety and transportation standards.
              </p>

            </div>



            <div className="bg-white p-6 rounded-2xl shadow text-center">

              <h3 className="text-xl font-bold text-orange-500">
                03. Air Shipping
              </h3>

              <p className="text-gray-600 mt-3">
                Your goods are transported securely through air freight networks.
              </p>

            </div>



            <div className="bg-white p-6 rounded-2xl shadow text-center">

              <h3 className="text-xl font-bold text-orange-500">
                04. Delivery
              </h3>

              <p className="text-gray-600 mt-3">
                Final delivery is completed safely at the destination.
              </p>

            </div>


          </div>

        </div>
      </section>

            {/* Customer Reviews */}

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-12">

            <h2 className="text-4xl font-bold text-[#0B1F3A]">
              Customer Reviews
            </h2>

            <p className="text-gray-600 mt-3">
              Trusted by businesses for fast and secure air cargo services.
            </p>

          </div>


          <div className="grid md:grid-cols-3 gap-6">


            <div className="bg-gray-100 p-6 rounded-2xl shadow-lg">

              <p className="text-gray-600">
                "Alpha Packers provided excellent air cargo service.
                My shipment arrived safely and on time."
              </p>

              <h3 className="font-bold text-[#0B1F3A] mt-5">
                Ahmed Khan
              </h3>

            </div>



            <div className="bg-gray-100 p-6 rounded-2xl shadow-lg">

              <p className="text-gray-600">
                "Professional team with great communication and
                reliable international shipping support."
              </p>

              <h3 className="font-bold text-[#0B1F3A] mt-5">
                Hassan Ali
              </h3>

            </div>



            <div className="bg-gray-100 p-6 rounded-2xl shadow-lg">

              <p className="text-gray-600">
                "Fast delivery, secure handling and excellent customer
                service experience."
              </p>

              <h3 className="font-bold text-[#0B1F3A] mt-5">
                Bilal Ahmed
              </h3>

            </div>


          </div>

        </div>
      </section>

            {/* FAQ Section */}

      <section className="py-20 bg-gray-100">
        <div className="max-w-5xl mx-auto px-6">

          <div className="text-center mb-12">

            <h2 className="text-4xl font-bold text-[#0B1F3A]">
              Frequently Asked Questions
            </h2>

            <p className="text-gray-600 mt-3">
              Common questions about our air cargo services.
            </p>

          </div>


          <div className="space-y-5">


            <div className="bg-white p-6 rounded-xl shadow">

              <h3 className="text-xl font-bold text-[#0B1F3A]">
                What type of goods can be shipped through air cargo?
              </h3>

              <p className="text-gray-600 mt-3">
                We handle commercial goods, documents, electronics and
                various other shipments according to requirements.
              </p>

            </div>



            <div className="bg-white p-6 rounded-xl shadow">

              <h3 className="text-xl font-bold text-[#0B1F3A]">
                How fast is air cargo delivery?
              </h3>

              <p className="text-gray-600 mt-3">
                Air cargo is one of the fastest transportation methods.
                Delivery time depends on destination and shipment type.
              </p>

            </div>



            <div className="bg-white p-6 rounded-xl shadow">

              <h3 className="text-xl font-bold text-[#0B1F3A]">
                Do you provide international air shipping?
              </h3>

              <p className="text-gray-600 mt-3">
                Yes, we provide international air cargo solutions with
                professional documentation support.
              </p>

            </div>


          </div>

        </div>
      </section>
      <CTA />

      <WhatsAppButton />

      <ScrollToTop />

      <Footer />

    </>
  );
}

export default AirCargo;