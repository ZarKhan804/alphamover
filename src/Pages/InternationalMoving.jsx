import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import CTA from "../Components/CTA";
import WhatsAppButton from "../Components/WhatsAppButton";
import ScrollToTop from "../Components/ScrollToTop";

function InternationalMoving() {
  return (
    <>
      <Navbar />

      {/* Hero Section */}

   <section
  className="relative text-white py-24 bg-cover bg-center bg-no-repeat"
  style={{
    backgroundImage:
      "url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUICHOZJD_pMyyEJYkigcpO07QQLU-1luzAIzQFn9kGigRofvwXJt9rTg&s=10')",
  }}
>
  {/* Dark Overlay */}
  <div className="absolute inset-0 bg-[#0B1F3A]/75"></div>

  {/* Content */}
  <div className="relative max-w-7xl mx-auto px-6 text-center">
    <h1 className="text-5xl md:text-6xl font-bold">
      International Moving Services
    </h1>

    <p className="mt-6 text-gray-200 max-w-3xl mx-auto leading-8 text-lg">
      Alpha Packers provides professional international relocation
      services with secure packing, global transportation and complete
      logistics support.
    </p>
  </div>
</section>

{/* Service Introduction */}

<section className="py-20 bg-white">
  <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">

    {/* Image */}
    <div className="overflow-hidden rounded-2xl shadow-2xl">
      <img
        src="https://images.pexels.com/photos/2199293/pexels-photo-2199293.jpeg?auto=compress&cs=tinysrgb&w=1200"
        alt="International Moving Services"
        className="w-full h-[450px] object-cover hover:scale-105 duration-500"
      />
    </div>

    {/* Content */}
    <div>
      <h2 className="text-4xl md:text-5xl font-bold text-[#0B1F3A] leading-tight">
        Move Anywhere Around The World
      </h2>

      <p className="text-gray-600 mt-6 leading-8 text-lg">
        We help individuals, families, and businesses relocate internationally
        with secure packing, customs assistance, and reliable transportation
        solutions. Our experienced team ensures every shipment reaches its
        destination safely and on time.
      </p>

      <p className="text-gray-600 mt-4 leading-8 text-lg">
        From documentation and customs clearance to final delivery, we manage
        every step of your international relocation, giving you a smooth,
        stress-free moving experience anywhere in the world.
      </p>

      <button className="mt-8 bg-[#0B1F3A] hover:bg-[#F7941D] duration-300 text-white px-8 py-3 rounded-lg font-semibold">
        Get Free Quote
      </button>
    </div>

  </div>
</section>



      {/* Benefits Section */}
{/* Why Choose International Moving */}

<section className="py-20 bg-gradient-to-b from-gray-100 to-white overflow-hidden">
  <div className="max-w-7xl mx-auto px-6">

    {/* Heading */}
    <div className="text-center mb-14">
      <span className="inline-block bg-orange-100 text-orange-600 px-4 py-2 rounded-full text-sm font-semibold tracking-wide uppercase">
        Why Choose Us
      </span>

      <h2 className="text-4xl md:text-5xl font-bold text-[#0B1F3A] mt-4">
        Why Choose International Moving?
      </h2>

      <p className="text-gray-600 mt-4 max-w-2xl mx-auto leading-8">
        Complete global relocation solutions with secure packing,
        professional logistics, and trusted international transportation
        services.
      </p>
    </div>

    {/* Cards */}
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

      {/* Card 1 */}
      <div className="group bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 border-t-4 border-transparent hover:border-orange-500 cursor-pointer">
        <div className="w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center text-3xl mb-6 group-hover:bg-orange-500 group-hover:text-white duration-500">
          🌍
        </div>

        <h3 className="text-2xl font-bold text-[#0B1F3A] group-hover:text-orange-500 duration-300">
          Global Network
        </h3>

        <p className="text-gray-600 mt-4 leading-7">
          Reliable international partners ensuring seamless relocation and
          logistics support across the globe.
        </p>
      </div>

      {/* Card 2 */}
      <div className="group bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 border-t-4 border-transparent hover:border-orange-500 cursor-pointer">
        <div className="w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center text-3xl mb-6 group-hover:bg-orange-500 group-hover:text-white duration-500">
          📑
        </div>

        <h3 className="text-2xl font-bold text-[#0B1F3A] group-hover:text-orange-500 duration-300">
          Customs Support
        </h3>

        <p className="text-gray-600 mt-4 leading-7">
          Complete documentation assistance and hassle-free customs clearance
          for every international shipment.
        </p>
      </div>

      {/* Card 3 */}
      <div className="group bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 border-t-4 border-transparent hover:border-orange-500 cursor-pointer">
        <div className="w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center text-3xl mb-6 group-hover:bg-orange-500 group-hover:text-white duration-500">
          📦
        </div>

        <h3 className="text-2xl font-bold text-[#0B1F3A] group-hover:text-orange-500 duration-300">
          Secure Packing
        </h3>

        <p className="text-gray-600 mt-4 leading-7">
          High-quality packing materials and expert handling to protect your
          belongings during overseas transportation.
        </p>
      </div>

      {/* Card 4 */}
      <div className="group bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 border-t-4 border-transparent hover:border-orange-500 cursor-pointer">
        <div className="w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center text-3xl mb-6 group-hover:bg-orange-500 group-hover:text-white duration-500">
          🚚
        </div>

        <h3 className="text-2xl font-bold text-[#0B1F3A] group-hover:text-orange-500 duration-300">
          Safe Delivery
        </h3>

        <p className="text-gray-600 mt-4 leading-7">
          Timely and secure delivery with real-time tracking until your
          shipment reaches its final destination.
        </p>
      </div>

    </div>
  </div>
</section>

            {/* Moving Process */}

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#0B1F3A]">
              International Moving Process
            </h2>

            <p className="text-gray-600 mt-3">
              Simple steps for a smooth worldwide relocation.
            </p>
          </div>


          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

            <div className="bg-gray-100 p-6 rounded-2xl text-center shadow">
              <h3 className="text-xl font-bold text-orange-500">
                01. Consultation
              </h3>
              <p className="text-gray-600 mt-3">
                We understand your requirements and create a moving plan.
              </p>
            </div>


            <div className="bg-gray-100 p-6 rounded-2xl text-center shadow">
              <h3 className="text-xl font-bold text-orange-500">
                02. Packing
              </h3>
              <p className="text-gray-600 mt-3">
                Your items are packed safely using international standards.
              </p>
            </div>


            <div className="bg-gray-100 p-6 rounded-2xl text-center shadow">
              <h3 className="text-xl font-bold text-orange-500">
                03. Shipping
              </h3>
              <p className="text-gray-600 mt-3">
                We manage air and sea transportation with proper tracking.
              </p>
            </div>


            <div className="bg-gray-100 p-6 rounded-2xl text-center shadow">
              <h3 className="text-xl font-bold text-orange-500">
                04. Delivery
              </h3>
              <p className="text-gray-600 mt-3">
                Safe delivery and setup at your new location.
              </p>
            </div>


          </div>

        </div>
      </section>

            {/* Service Features */}
{/* International Moving Features */}

<section className="py-20 bg-gradient-to-b from-gray-100 to-white overflow-hidden">
  <div className="max-w-7xl mx-auto px-6">

    {/* Heading */}
    <div className="text-center mb-14">
      <span className="inline-block bg-orange-100 text-orange-600 px-4 py-2 rounded-full text-sm font-semibold uppercase tracking-wider">
        Premium Features
      </span>

      <h2 className="text-4xl md:text-5xl font-bold text-[#0B1F3A] mt-4">
        International Moving Features
      </h2>

      <p className="text-gray-600 mt-4 max-w-2xl mx-auto leading-8">
        Comprehensive international relocation services designed to make your
        move secure, efficient, and completely hassle-free.
      </p>
    </div>

    {/* Feature Cards */}
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

      {/* Card 1 */}
      <div className="group bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 border-b-4 border-transparent hover:border-orange-500 cursor-pointer">
        <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center text-3xl mb-6 group-hover:bg-orange-500 group-hover:text-white duration-500">
          ✈️
        </div>

        <h3 className="text-2xl font-bold text-[#0B1F3A] group-hover:text-orange-500 duration-300">
          Air & Sea Cargo
        </h3>

        <p className="text-gray-600 mt-4 leading-7">
          Choose between air freight or sea cargo with flexible shipping
          solutions tailored to your relocation needs.
        </p>
      </div>

      {/* Card 2 */}
      <div className="group bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 border-b-4 border-transparent hover:border-orange-500 cursor-pointer">
        <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center text-3xl mb-6 group-hover:bg-orange-500 group-hover:text-white duration-500">
          📄
        </div>

        <h3 className="text-2xl font-bold text-[#0B1F3A] group-hover:text-orange-500 duration-300">
          Documentation
        </h3>

        <p className="text-gray-600 mt-4 leading-7">
          Complete assistance with customs paperwork, permits, and every
          required international shipping document.
        </p>
      </div>

      {/* Card 3 */}
      <div className="group bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 border-b-4 border-transparent hover:border-orange-500 cursor-pointer">
        <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center text-3xl mb-6 group-hover:bg-orange-500 group-hover:text-white duration-500">
          📍
        </div>

        <h3 className="text-2xl font-bold text-[#0B1F3A] group-hover:text-orange-500 duration-300">
          Shipment Tracking
        </h3>

        <p className="text-gray-600 mt-4 leading-7">
          Stay informed with real-time shipment tracking from pickup until
          final delivery.
        </p>
      </div>

      {/* Card 4 */}
      <div className="group bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 border-b-4 border-transparent hover:border-orange-500 cursor-pointer">
        <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center text-3xl mb-6 group-hover:bg-orange-500 group-hover:text-white duration-500">
          🚛
        </div>

        <h3 className="text-2xl font-bold text-[#0B1F3A] group-hover:text-orange-500 duration-300">
          Door Delivery
        </h3>

        <p className="text-gray-600 mt-4 leading-7">
          Convenient door-to-door pickup and delivery services for a smooth
          relocation experience.
        </p>
      </div>

      {/* Card 5 */}
      <div className="group bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 border-b-4 border-transparent hover:border-orange-500 cursor-pointer">
        <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center text-3xl mb-6 group-hover:bg-orange-500 group-hover:text-white duration-500">
          🏢
        </div>

        <h3 className="text-2xl font-bold text-[#0B1F3A] group-hover:text-orange-500 duration-300">
          Storage Facility
        </h3>

        <p className="text-gray-600 mt-4 leading-7">
          Secure and climate-controlled storage facilities for short-term and
          long-term requirements.
        </p>
      </div>

      {/* Card 6 */}
      <div className="group bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 border-b-4 border-transparent hover:border-orange-500 cursor-pointer">
        <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center text-3xl mb-6 group-hover:bg-orange-500 group-hover:text-white duration-500">
          🤝
        </div>

        <h3 className="text-2xl font-bold text-[#0B1F3A] group-hover:text-orange-500 duration-300">
          Expert Support
        </h3>

        <p className="text-gray-600 mt-4 leading-7">
          Our relocation specialists provide professional guidance and support
          throughout your international moving journey.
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
              Our clients trust us for reliable international relocation.
            </p>
          </div>


          <div className="grid md:grid-cols-3 gap-6">

            <div className="bg-gray-100 p-6 rounded-2xl shadow-lg">
              <p className="text-gray-600">
                "Alpha Packers made my international move very easy.
                Professional team and excellent service."
              </p>

              <h3 className="font-bold text-[#0B1F3A] mt-5">
                Hassan Ali
              </h3>
            </div>


            <div className="bg-gray-100 p-6 rounded-2xl shadow-lg">
              <p className="text-gray-600">
                "Great packing quality and smooth shipping process.
                Highly recommended."
              </p>

              <h3 className="font-bold text-[#0B1F3A] mt-5">
                Bilal Ahmed
              </h3>
            </div>


            <div className="bg-gray-100 p-6 rounded-2xl shadow-lg">
              <p className="text-gray-600">
                "The team handled all documentation and delivery perfectly."
              </p>

              <h3 className="font-bold text-[#0B1F3A] mt-5">
                Sara Khan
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
              Common questions about international relocation.
            </p>
          </div>


          <div className="space-y-5">

            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="text-xl font-bold text-[#0B1F3A]">
                How long does international moving take?
              </h3>

              <p className="text-gray-600 mt-3">
                Delivery time depends on destination, shipping method and customs process.
              </p>
            </div>


            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="text-xl font-bold text-[#0B1F3A]">
                Do you handle customs clearance?
              </h3>

              <p className="text-gray-600 mt-3">
                Yes, we provide guidance and support for customs documentation.
              </p>
            </div>


            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="text-xl font-bold text-[#0B1F3A]">
                Do you provide door-to-door delivery?
              </h3>

              <p className="text-gray-600 mt-3">
                Yes, we offer complete pickup and delivery solutions worldwide.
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

export default InternationalMoving;