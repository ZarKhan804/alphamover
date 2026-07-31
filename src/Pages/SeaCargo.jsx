import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import CTA from "../Components/CTA";
import WhatsAppButton from "../Components/WhatsAppButton";
import ScrollToTop from "../Components/ScrollToTop";

function SeaCargo() {
  return (
    <>
      <Navbar />

      {/* Hero Section */}

     {/* ================= Sea Cargo Hero Section ================= */}

<section
  className="relative py-28 bg-cover bg-center bg-no-repeat overflow-hidden"
  style={{
    backgroundImage:
      "url('https://i.pinimg.com/736x/b0/b0/7c/b0b07c38a5474369d99eed454ed35379.jpg')",
  }}
>
  {/* Dark Overlay */}
  <div className="absolute inset-0 bg-[#0B1F3A]/75"></div>

  {/* Content */}
  <div className="relative max-w-7xl mx-auto px-6 text-center">

    <span className="inline-block bg-orange-500 text-white px-5 py-2 rounded-full text-sm font-semibold uppercase tracking-widest shadow-lg">
      Worldwide Shipping
    </span>

    <h1 className="mt-6 text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
      Sea Cargo <span className="text-orange-400">Services</span>
    </h1>

    <p className="mt-8 text-lg md:text-xl text-gray-200 max-w-3xl mx-auto leading-8">
      Alpha Packers provides reliable and cost-effective sea cargo
      transportation with secure container handling, international
      logistics support, customs clearance, and safe worldwide delivery
      for businesses and individuals.
    </p>

    <div className="mt-10 flex flex-col sm:flex-row justify-center gap-5">

      <button className="bg-orange-500 text-white hover:bg-orange-600 duration-300 px-8 py-4 rounded-lg font-semibold shadow-lg">
        Get Free Quote
      </button>

      <button className="border-2 bg-white text-black border-white hover:bg-white hover:text-[#0B1F3A]  duration-300 px-8 py-4 rounded-lg font-semibold">
        Learn More
      </button>

    </div>

  </div>
</section>


      {/* Introduction Section */}
{/* ================= Sea Cargo Introduction ================= */}

<section className="py-20 bg-white overflow-hidden">
  <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

    {/* Image */}
    <div className="overflow-hidden rounded-3xl shadow-2xl group">
      <img
        src="https://images.pexels.com/photos/163726/belgium-antwerp-shipping-container-163726.jpeg?auto=compress&cs=tinysrgb&w=1200"
        alt="Sea Cargo Services"
        className="w-full h-[500px] object-cover group-hover:scale-110 duration-700"
      />
    </div>

    {/* Content */}
    <div>

      <span className="inline-block bg-orange-100 text-orange-600 px-4 py-2 rounded-full text-sm font-semibold uppercase tracking-widest">
        Sea Freight Solutions
      </span>

      <h2 className="text-4xl md:text-5xl font-bold text-[#0B1F3A] mt-6 leading-tight">
        Reliable & Affordable
        <span className="text-orange-500"> Sea Cargo Services</span>
      </h2>

      <p className="text-gray-600 mt-6 text-lg leading-8">
        We provide dependable sea freight solutions for businesses and
        individuals who require secure, affordable, and efficient
        international cargo transportation.
      </p>

      <p className="text-gray-600 mt-5 text-lg leading-8">
        From container booking and customs documentation to cargo
        handling and final delivery, our logistics experts ensure your
        shipment reaches its destination safely and on schedule.
      </p>

      <div className="mt-8 flex flex-wrap gap-4">
        <button className="bg-orange-500 hover:bg-orange-600 duration-300 px-8 py-3 rounded-lg text-white font-semibold shadow-lg">
          Get Free Quote
        </button>

        <button className="border-2 border-[#0B1F3A] text-[#0B1F3A] hover:bg-[#0B1F3A] hover:text-white duration-300 px-8 py-3 rounded-lg font-semibold">
          Learn More
        </button>
      </div>

    </div>

  </div>
</section>

{/* ================= Sea Cargo Features ================= */}

<section className="py-20 bg-gradient-to-b from-gray-100 to-white overflow-hidden">
  <div className="max-w-7xl mx-auto px-6">

    {/* Heading */}
    <div className="text-center mb-14">

      <span className="inline-block bg-orange-100 text-orange-600 px-4 py-2 rounded-full text-sm font-semibold uppercase tracking-widest">
        Our Features
      </span>

      <h2 className="text-4xl md:text-5xl font-bold text-[#0B1F3A] mt-4">
        Sea Cargo Features
      </h2>

      <p className="text-gray-600 mt-4 max-w-2xl mx-auto leading-8">
        Affordable, secure, and reliable international sea freight
        solutions tailored for every shipping requirement.
      </p>

    </div>

    {/* Cards */}
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

      {/* Card 1 */}
      <div className="group bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 border-b-4 border-transparent hover:border-orange-500 cursor-pointer">
        <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center text-3xl mb-6 group-hover:bg-orange-500 group-hover:text-white duration-500">
          🚢
        </div>

        <h3 className="text-2xl font-bold text-[#0B1F3A] group-hover:text-orange-500 duration-300">
          Global Shipping
        </h3>

        <p className="text-gray-600 mt-4 leading-7">
          Worldwide sea freight services connecting your cargo with major
          international ports safely and efficiently.
        </p>
      </div>

      {/* Card 2 */}
      <div className="group bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 border-b-4 border-transparent hover:border-orange-500 cursor-pointer">
        <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center text-3xl mb-6 group-hover:bg-orange-500 group-hover:text-white duration-500">
          💰
        </div>

        <h3 className="text-2xl font-bold text-[#0B1F3A] group-hover:text-orange-500 duration-300">
          Cost Effective
        </h3>

        <p className="text-gray-600 mt-4 leading-7">
          Affordable shipping solutions for heavy, commercial, and
          large-volume cargo worldwide.
        </p>
      </div>

      {/* Card 3 */}
      <div className="group bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 border-b-4 border-transparent hover:border-orange-500 cursor-pointer">
        <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center text-3xl mb-6 group-hover:bg-orange-500 group-hover:text-white duration-500">
          📦
        </div>

        <h3 className="text-2xl font-bold text-[#0B1F3A] group-hover:text-orange-500 duration-300">
          Secure Handling
        </h3>

        <p className="text-gray-600 mt-4 leading-7">
          Professional cargo handling with maximum protection for every
          shipment throughout its journey.
        </p>
      </div>

      {/* Card 4 */}
      <div className="group bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 border-b-4 border-transparent hover:border-orange-500 cursor-pointer">
        <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center text-3xl mb-6 group-hover:bg-orange-500 group-hover:text-white duration-500">
          📦
        </div>

        <h3 className="text-2xl font-bold text-[#0B1F3A] group-hover:text-orange-500 duration-300">
          Container Services
        </h3>

        <p className="text-gray-600 mt-4 leading-7">
          Flexible container options including FCL and LCL shipping for
          all types of cargo.
        </p>
      </div>

      {/* Card 5 */}
      <div className="group bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 border-b-4 border-transparent hover:border-orange-500 cursor-pointer">
        <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center text-3xl mb-6 group-hover:bg-orange-500 group-hover:text-white duration-500">
          📄
        </div>

        <h3 className="text-2xl font-bold text-[#0B1F3A] group-hover:text-orange-500 duration-300">
          Documentation
        </h3>

        <p className="text-gray-600 mt-4 leading-7">
          Complete customs documentation and shipping paperwork handled
          by our experienced logistics team.
        </p>
      </div>

      {/* Card 6 */}
      <div className="group bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 border-b-4 border-transparent hover:border-orange-500 cursor-pointer">
        <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center text-3xl mb-6 group-hover:bg-orange-500 group-hover:text-white duration-500">
          📍
        </div>

        <h3 className="text-2xl font-bold text-[#0B1F3A] group-hover:text-orange-500 duration-300">
          Live Tracking
        </h3>

        <p className="text-gray-600 mt-4 leading-7">
          Monitor your shipment with real-time tracking updates until it
          reaches its final destination.
        </p>
      </div>

    </div>

  </div>
</section>

            {/* Sea Cargo Benefits */}
{/* ================= Sea Cargo Benefits ================= */}

<section className="py-20 bg-white overflow-hidden">
  <div className="max-w-7xl mx-auto px-6">

    <div className="text-center mb-14">
      <span className="inline-block bg-orange-100 text-orange-600 px-4 py-2 rounded-full text-sm font-semibold uppercase tracking-widest">
        Key Benefits
      </span>

      <h2 className="text-4xl md:text-5xl font-bold text-[#0B1F3A] mt-4">
        Benefits of Sea Cargo Services
      </h2>

      <p className="text-gray-600 mt-4 max-w-2xl mx-auto leading-8">
        Cost-effective, reliable and secure shipping solutions for
        international commercial and personal cargo.
      </p>
    </div>

    <div className="grid md:grid-cols-3 gap-8">

      <div className="group bg-gray-50 p-8 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-3 duration-500 border-b-4 border-transparent hover:border-orange-500">
        <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center text-3xl mb-6 group-hover:bg-orange-500 group-hover:text-white duration-500">
          🚢
        </div>

        <h3 className="text-2xl font-bold text-[#0B1F3A] group-hover:text-orange-500 duration-300">
          Large Capacity
        </h3>

        <p className="text-gray-600 mt-4 leading-7">
          Easily transport heavy machinery, bulk cargo and large
          commercial shipments worldwide.
        </p>
      </div>

      <div className="group bg-gray-50 p-8 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-3 duration-500 border-b-4 border-transparent hover:border-orange-500">
        <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center text-3xl mb-6 group-hover:bg-orange-500 group-hover:text-white duration-500">
          💰
        </div>

        <h3 className="text-2xl font-bold text-[#0B1F3A] group-hover:text-orange-500 duration-300">
          Affordable Shipping
        </h3>

        <p className="text-gray-600 mt-4 leading-7">
          A budget-friendly solution for businesses requiring
          international freight transportation.
        </p>
      </div>

      <div className="group bg-gray-50 p-8 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-3 duration-500 border-b-4 border-transparent hover:border-orange-500">
        <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center text-3xl mb-6 group-hover:bg-orange-500 group-hover:text-white duration-500">
          🌍
        </div>

        <h3 className="text-2xl font-bold text-[#0B1F3A] group-hover:text-orange-500 duration-300">
          Global Reach
        </h3>

        <p className="text-gray-600 mt-4 leading-7">
          Expand your business with dependable shipping to ports across
          the world.
        </p>
      </div>

    </div>

  </div>
</section>

{/* ================= Shipping Process ================= */}

<section className="py-20 bg-gradient-to-b from-gray-100 to-white overflow-hidden">
  <div className="max-w-7xl mx-auto px-6">

    <div className="text-center mb-14">
      <span className="inline-block bg-orange-100 text-orange-600 px-4 py-2 rounded-full text-sm font-semibold uppercase tracking-widest">
        Shipping Process
      </span>

      <h2 className="text-4xl md:text-5xl font-bold text-[#0B1F3A] mt-4">
        Our Sea Cargo Process
      </h2>

      <p className="text-gray-600 mt-4 max-w-2xl mx-auto leading-8">
        A streamlined logistics process ensuring secure and timely
        international sea freight delivery.
      </p>
    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

      {[
        {
          no: "01",
          icon: "📋",
          title: "Booking",
          desc: "Receive shipment details and choose the best shipping solution.",
        },
        {
          no: "02",
          icon: "📄",
          title: "Documentation",
          desc: "Prepare customs paperwork and export/import documentation.",
        },
        {
          no: "03",
          icon: "🚢",
          title: "Sea Transport",
          desc: "Cargo is securely loaded and transported through global routes.",
        },
        {
          no: "04",
          icon: "📦",
          title: "Final Delivery",
          desc: "Safe unloading and delivery directly to the destination.",
        },
      ].map((item) => (
        <div
          key={item.no}
          className="group bg-white p-8 rounded-3xl shadow-lg text-center hover:shadow-2xl hover:-translate-y-3 duration-500 border-t-4 border-transparent hover:border-orange-500"
        >
          <div className="w-16 h-16 mx-auto rounded-full bg-orange-100 flex items-center justify-center text-3xl group-hover:bg-orange-500 group-hover:text-white duration-500">
            {item.icon}
          </div>

          <h4 className="text-orange-500 font-bold mt-6 text-lg">
            {item.no}
          </h4>

          <h3 className="text-2xl font-bold text-[#0B1F3A] mt-2 group-hover:text-orange-500 duration-300">
            {item.title}
          </h3>

          <p className="text-gray-600 mt-4 leading-7">
            {item.desc}
          </p>
        </div>
      ))}

    </div>

  </div>
</section>

{/* ================= Customer Reviews ================= */}

<section className="py-20 bg-white overflow-hidden">
  <div className="max-w-7xl mx-auto px-6">

    <div className="text-center mb-14">
      <span className="inline-block bg-orange-100 text-orange-600 px-4 py-2 rounded-full text-sm font-semibold uppercase tracking-widest">
        Testimonials
      </span>

      <h2 className="text-4xl md:text-5xl font-bold text-[#0B1F3A] mt-4">
        Customer Reviews
      </h2>

      <p className="text-gray-600 mt-4 max-w-2xl mx-auto leading-8">
        Trusted by businesses and families for reliable international
        sea cargo services.
      </p>
    </div>

    <div className="grid md:grid-cols-3 gap-8">

      {[
        {
          name: "Ahmed Khan",
          review:
            "Excellent sea cargo service. The shipment arrived safely and exactly on schedule.",
        },
        {
          name: "Usman Ali",
          review:
            "Professional staff handled all documentation perfectly. Highly satisfied with the experience.",
        },
        {
          name: "Bilal Ahmed",
          review:
            "Affordable pricing, secure transportation and outstanding customer support throughout.",
        },
      ].map((item, index) => (
        <div
          key={index}
          className="group bg-gray-50 p-8 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-3 duration-500 border-b-4 border-transparent hover:border-orange-500"
        >
          <div className="text-5xl text-orange-500">❝</div>

          <p className="text-gray-600 leading-8 mt-4 italic">
            {item.review}
          </p>

          <div className="flex text-yellow-400 text-xl mt-6">
            ⭐⭐⭐⭐⭐
          </div>

          <h3 className="font-bold text-xl text-[#0B1F3A] mt-5 group-hover:text-orange-500 duration-300">
            {item.name}
          </h3>
        </div>
      ))}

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
              Common questions about our sea cargo services.
            </p>

          </div>


          <div className="space-y-5">


            <div className="bg-white p-6 rounded-xl shadow">

              <h3 className="text-xl font-bold text-[#0B1F3A]">
                What type of goods can be shipped through sea cargo?
              </h3>

              <p className="text-gray-600 mt-3">
                We handle commercial goods, machinery, furniture and
                large shipments through secure sea freight solutions.
              </p>

            </div>



            <div className="bg-white p-6 rounded-xl shadow">

              <h3 className="text-xl font-bold text-[#0B1F3A]">
                Is sea cargo cheaper than air cargo?
              </h3>

              <p className="text-gray-600 mt-3">
                Yes, sea cargo is generally more affordable for large
                and heavy shipments.
              </p>

            </div>



            <div className="bg-white p-6 rounded-xl shadow">

              <h3 className="text-xl font-bold text-[#0B1F3A]">
                Do you provide international sea shipping?
              </h3>

              <p className="text-gray-600 mt-3">
                Yes, we provide international sea freight services with
                complete documentation support.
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

export default SeaCargo;