import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import CTA from "../Components/CTA";
import WhatsAppButton from "../Components/WhatsAppButton";
import ScrollToTop from "../Components/ScrollToTop";

function RoadFreight() {
  return (
    <>
      <Navbar />

      {/* Hero Section */}

     {/* ================= Road Freight Hero Section ================= */}

<section
  className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-cover bg-center"
  style={{
    backgroundImage:
      "url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwhiTMniCtrps8gyh6pBvP-Zuip5ihfawkrh0Lrxa_nZqju07kvLja3Dcf&s=10')",
  }}
>
  {/* Gradient Overlay */}
  <div className="absolute inset-0 bg-gradient-to-r from-[#08192F]/90 via-[#0B1F3A]/70 to-[#0B1F3A]/40"></div>

  {/* Decorative Blur Circle */}
  <div className="absolute top-20 left-16 w-52 h-52 bg-orange-500/20 rounded-full blur-3xl"></div>
  <div className="absolute bottom-20 right-16 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl"></div>

  {/* Content */}
  <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-10 items-center">

    {/* Left Content */}
    <div>

      <span className="inline-block bg-orange-500 text-white px-5 py-2 rounded-full text-sm font-semibold uppercase tracking-[3px] shadow-lg">
        Reliable Logistics
      </span>

      <h1 className="mt-6  text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
        Road Freight
        <br />
        <span className="text-orange-400">
          Transportation
        </span>
      </h1>

      <p className="mt-8 text-lg md:text-xl text-gray-200 leading-8 max-w-xl">
        Alpha Packers delivers secure and cost-effective road freight
        solutions with nationwide transportation, experienced drivers,
        real-time tracking, and on-time delivery for every shipment.
      </p>

      <div className="mt-10 flex flex-wrap gap-5">

        <button className="bg-orange-500 text-white hover:bg-orange-600 duration-300 px-8 py-4 rounded-xl font-semibold shadow-xl">
          Get Free Quote
        </button>

        <button className="border-2 bg-white text-black text-white border-white hover:bg-white hover:text-[#0B1F3A] duration-300 px-8 py-4 rounded-xl font-semibold">
          Explore Services
        </button>

      </div>

    </div>

    {/* Right Stats Card */}
    <div className="hidden lg:flex justify-end">

      <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 w-[360px] shadow-2xl">

        <h3 className="text-3xl font-bold text-white mb-8">
          Why Choose Us?
        </h3>

        <div className="space-y-6">

          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-orange-500 flex items-center justify-center text-2xl">
              🚚
            </div>

            <div>
              <h4 className="font-semibold text-lg">Fast Delivery</h4>
              <p className="text-gray-300 text-sm">
                On-time nationwide transportation.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-orange-500 flex items-center justify-center text-2xl">
              📍
            </div>

            <div>
              <h4 className="font-semibold text-lg">Live Tracking</h4>
              <p className="text-gray-300 text-sm">
                Monitor your shipment anytime.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-orange-500 flex items-center justify-center text-2xl">
              🛡️
            </div>

            <div>
              <h4 className="font-semibold text-lg">Safe Transport</h4>
              <p className="text-gray-300 text-sm">
                Maximum protection for every load.
              </p>
            </div>
          </div>

        </div>

      </div>

    </div>

  </div>
</section>


      {/* Introduction Section */}
{/* ================= Road Freight Introduction ================= */}

<section className="py-20 bg-white overflow-hidden">
  <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

    {/* Image */}
    <div className="group overflow-hidden rounded-3xl shadow-2xl">
      <img
        src="https://images.pexels.com/photos/2199293/pexels-photo-2199293.jpeg?auto=compress&cs=tinysrgb&w=1200"
        alt="Road Freight"
        className="w-full h-[520px] object-cover group-hover:scale-110 duration-700"
      />
    </div>

    {/* Content */}
    <div>

      <span className="inline-block px-5 py-2 rounded-full bg-orange-100 text-orange-600 font-semibold uppercase tracking-widest text-sm">
        Road Logistics
      </span>

      <h2 className="mt-6 text-4xl md:text-5xl font-bold text-[#0B1F3A] leading-tight">
        Reliable &
        <span className="text-orange-500">
          {" "}Fast Road Freight
        </span>
        <br />
        Transportation
      </h2>

      <p className="mt-6 text-lg text-gray-600 leading-8">
        Alpha Packers provides reliable road freight solutions for
        businesses and individuals across the country. Our modern fleet,
        experienced drivers, and professional logistics team ensure safe,
        efficient, and timely transportation of every shipment.
      </p>

      <p className="mt-5 text-lg text-gray-600 leading-8">
        Whether you need local deliveries or long-distance freight
        transportation, we offer flexible logistics solutions with
        secure handling, real-time tracking, and dependable customer
        support from pickup to final delivery.
      </p>

      <div className="mt-8 flex flex-wrap gap-4">

        <button className="bg-orange-500 hover:bg-orange-600 duration-300 text-white px-8 py-3 rounded-xl shadow-lg font-semibold">
          Get Free Quote
        </button>

        <button className="border-2 border-[#0B1F3A] hover:bg-[#0B1F3A] hover:text-white duration-300 px-8 py-3 rounded-xl font-semibold text-[#0B1F3A]">
          Learn More
        </button>

      </div>

    </div>

  </div>
</section>

{/* ================= Road Freight Features ================= */}

<section className="py-20 bg-gradient-to-b from-gray-100 to-white">
  <div className="max-w-7xl mx-auto px-6">

    <div className="text-center mb-14">

      <span className="inline-block px-5 py-2 rounded-full bg-orange-100 text-orange-600 font-semibold uppercase tracking-widest text-sm">
        Our Features
      </span>

      <h2 className="mt-5 text-4xl md:text-5xl font-bold text-[#0B1F3A]">
        Road Freight Features
      </h2>

      <p className="mt-4 text-gray-600 max-w-2xl mx-auto leading-8">
        Smart transportation solutions designed to deliver your cargo
        safely, quickly, and efficiently.
      </p>

    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

      {[
        {
          icon: "🚚",
          title: "Fast Transportation",
          desc: "Quick and dependable transportation services for local and long-distance deliveries."
        },
        {
          icon: "🗺️",
          title: "Wide Route Network",
          desc: "Extensive transportation routes covering cities and regional destinations."
        },
        {
          icon: "📦",
          title: "Secure Loading",
          desc: "Professional cargo loading techniques for maximum shipment protection."
        },
        {
          icon: "🚛",
          title: "Flexible Vehicles",
          desc: "Modern trucks and transport vehicles suitable for every cargo size."
        },
        {
          icon: "📍",
          title: "Live Tracking",
          desc: "Track your shipment in real time until it reaches its destination."
        },
        {
          icon: "👨‍✈️",
          title: "Professional Drivers",
          desc: "Experienced and trained drivers ensure safe and timely transportation."
        }
      ].map((item, index) => (

        <div
          key={index}
          className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-3 duration-500 border-b-4 border-transparent hover:border-orange-500"
        >

          <div className="w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center text-3xl group-hover:bg-orange-500 group-hover:text-white duration-500">
            {item.icon}
          </div>

          <h3 className="mt-6 text-2xl font-bold text-[#0B1F3A] group-hover:text-orange-500 duration-300">
            {item.title}
          </h3>

          <p className="mt-4 text-gray-600 leading-7">
            {item.desc}
          </p>

        </div>

      ))}

    </div>

  </div>
</section>

{/* ================= Road Freight Benefits ================= */}

<section className="py-20 bg-white">
  <div className="max-w-7xl mx-auto px-6">

    <div className="text-center mb-14">

      <span className="inline-block px-5 py-2 rounded-full bg-orange-100 text-orange-600 font-semibold uppercase tracking-widest text-sm">
        Advantages
      </span>

      <h2 className="mt-5 text-4xl md:text-5xl font-bold text-[#0B1F3A]">
        Benefits of Road Freight
      </h2>

      <p className="mt-4 text-gray-600 max-w-2xl mx-auto leading-8">
        Efficient logistics services designed for businesses and
        individuals who require dependable transportation.
      </p>

    </div>

    <div className="grid md:grid-cols-3 gap-8">

      <div className="group bg-gray-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-3 duration-500 border-t-4 border-transparent hover:border-orange-500">

        <div className="text-5xl">💰</div>

        <h3 className="mt-5 text-2xl font-bold text-[#0B1F3A] group-hover:text-orange-500 duration-300">
          Affordable Pricing
        </h3>

        <p className="mt-4 text-gray-600 leading-7">
          Cost-effective transportation services without compromising
          quality, speed, or cargo safety.
        </p>

      </div>

      <div className="group bg-gray-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-3 duration-500 border-t-4 border-transparent hover:border-orange-500">

        <div className="text-5xl">🏠</div>

        <h3 className="mt-5 text-2xl font-bold text-[#0B1F3A] group-hover:text-orange-500 duration-300">
          Door-to-Door Delivery
        </h3>

        <p className="mt-4 text-gray-600 leading-7">
          Complete pickup and delivery solutions that save time and
          simplify your logistics process.
        </p>

      </div>

      <div className="group bg-gray-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-3 duration-500 border-t-4 border-transparent hover:border-orange-500">

        <div className="text-5xl">⏰</div>

        <h3 className="mt-5 text-2xl font-bold text-[#0B1F3A] group-hover:text-orange-500 duration-300">
          Flexible Scheduling
        </h3>

        <p className="mt-4 text-gray-600 leading-7">
          Transportation schedules customized according to your business
          timeline and delivery requirements.
        </p>

      </div>

    </div>

  </div>
</section>
            {/* Road Freight Transportation Process */}

      <section className="py-20 bg-gray-100">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-12">

            <h2 className="text-4xl font-bold text-[#0B1F3A]">
              Our Road Freight Process
            </h2>

            <p className="text-gray-600 mt-3">
              Simple and reliable process for smooth transportation.
            </p>

          </div>


          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">


            <div className="bg-white p-6 rounded-2xl shadow text-center">

              <h3 className="text-xl font-bold text-orange-500">
                01. Booking
              </h3>

              <p className="text-gray-600 mt-3">
                We collect your shipment details and plan the best route.
              </p>

            </div>



            <div className="bg-white p-6 rounded-2xl shadow text-center">

              <h3 className="text-xl font-bold text-orange-500">
                02. Loading
              </h3>

              <p className="text-gray-600 mt-3">
                Goods are carefully loaded using professional methods.
              </p>

            </div>



            <div className="bg-white p-6 rounded-2xl shadow text-center">

              <h3 className="text-xl font-bold text-orange-500">
                03. Transportation
              </h3>

              <p className="text-gray-600 mt-3">
                Our drivers deliver your cargo safely through planned routes.
              </p>

            </div>



            <div className="bg-white p-6 rounded-2xl shadow text-center">

              <h3 className="text-xl font-bold text-orange-500">
                04. Delivery
              </h3>

              <p className="text-gray-600 mt-3">
                Final delivery is completed safely at your destination.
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
              Customers trust us for safe and reliable road freight services.
            </p>

          </div>


          <div className="grid md:grid-cols-3 gap-6">


            <div className="bg-gray-100 p-6 rounded-2xl shadow-lg">

              <p className="text-gray-600">
                "Excellent road freight service. My goods reached safely
                and on time."
              </p>

              <h3 className="font-bold text-[#0B1F3A] mt-5">
                Ahmed Khan
              </h3>

            </div>



            <div className="bg-gray-100 p-6 rounded-2xl shadow-lg">

              <p className="text-gray-600">
                "Professional drivers and great communication throughout
                the delivery process."
              </p>

              <h3 className="font-bold text-[#0B1F3A] mt-5">
                Hassan Ali
              </h3>

            </div>



            <div className="bg-gray-100 p-6 rounded-2xl shadow-lg">

              <p className="text-gray-600">
                "Affordable and reliable transportation solution for our
                business shipments."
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
              Common questions about our road freight services.
            </p>

          </div>


          <div className="space-y-5">


            <div className="bg-white p-6 rounded-xl shadow">

              <h3 className="text-xl font-bold text-[#0B1F3A]">
                What type of goods can be transported by road?
              </h3>

              <p className="text-gray-600 mt-3">
                We transport household goods, commercial products,
                equipment and different types of cargo safely.
              </p>

            </div>



            <div className="bg-white p-6 rounded-xl shadow">

              <h3 className="text-xl font-bold text-[#0B1F3A]">
                Do you provide local and long-distance delivery?
              </h3>

              <p className="text-gray-600 mt-3">
                Yes, we provide both local and long-distance road freight
                transportation solutions.
              </p>

            </div>



            <div className="bg-white p-6 rounded-xl shadow">

              <h3 className="text-xl font-bold text-[#0B1F3A]">
                Can I track my shipment during transportation?
              </h3>

              <p className="text-gray-600 mt-3">
                Yes, we provide shipment updates so you can stay informed
                about your cargo status.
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

export default RoadFreight;