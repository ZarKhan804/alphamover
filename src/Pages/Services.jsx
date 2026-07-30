import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import CTA from "../Components/CTA";
import WhatsAppButton from "../Components/WhatsAppButton";
import ScrollToTop from "../Components/ScrollToTop";

function Services() {
  return (
    <>
      {/* Navbar */}

      <Navbar />

      {/* Hero Section */}

      <section className="relative h-[70vh] flex items-center justify-center bg-gradient-to-r from-[#0B1F3A] via-[#163A63] to-[#0B1F3A] overflow-hidden">

        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative z-10 text-center max-w-5xl px-6">

          <span className="uppercase tracking-[5px] text-orange-500 font-semibold">
            Alpha Packers Services
          </span>

          <h1 className="text-5xl lg:text-7xl font-bold text-white mt-6">
            Professional Packing & Moving Services
          </h1>

          <p className="text-gray-300 mt-8 text-lg leading-8 max-w-3xl mx-auto">
            We provide complete relocation, packing, logistics,
            warehouse storage and cargo solutions for residential,
            commercial and international customers.
          </p>

        </div>

      </section>

      {/* Introduction */}

      <section className="py-24 bg-white">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Image */}

            <div>

              <img
                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=900"
                alt="Services"
                className="rounded-3xl shadow-2xl w-full h-[550px] object-cover"
              />

            </div>

            {/* Content */}

            <div>

              <span className="uppercase tracking-[4px] text-orange-500 font-semibold">
                What We Offer
              </span>

              <h2 className="text-4xl lg:text-5xl font-bold text-[#0B1F3A] mt-5">
                Complete Logistics & Relocation Solutions
              </h2>

              <p className="text-gray-600 mt-8 leading-8">
                Alpha Packers offers complete moving solutions
                including home relocation, office shifting,
                warehouse storage, vehicle transportation,
                air cargo, sea cargo and international moving.
              </p>

              <p className="text-gray-600 mt-6 leading-8">
                Every project is completed using professional
                packing materials, trained staff and modern
                transportation vehicles to ensure complete safety.
              </p>

              <div className="grid grid-cols-2 gap-6 mt-10">

                <div className="bg-orange-50 rounded-2xl p-6">

                  <h3 className="text-3xl font-bold text-orange-500">
                    24/7
                  </h3>

                  <p className="mt-3 font-semibold">
                    Customer Support
                  </p>

                </div>

                <div className="bg-orange-50 rounded-2xl p-6">

                  <h3 className="text-3xl font-bold text-orange-500">
                    100%
                  </h3>

                  <p className="mt-3 font-semibold">
                    Safe Delivery
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>



      {/* Our Services */}

<section className="py-20 bg-gray-100">
  <div className="max-w-7xl mx-auto px-6">

    <div className="text-center mb-12">
      <h2 className="text-4xl font-bold text-[#0B1F3A]">
        Our Services
      </h2>

      <p className="text-gray-600 mt-4">
        Professional moving and logistics solutions for every need.
      </p>
    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

      <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl duration-300">
       
        <p className="text-gray-600 mt-3">
          Safe and secure home relocation services.
        </p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl duration-300">
        <h3 className="text-xl font-bold text-orange-500">
          Office Relocation
        </h3>
        <p className="text-gray-600 mt-3">
          Fast office moving with minimum downtime.
        </p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl duration-300">
        <h3 className="text-xl font-bold text-orange-500">
          Packing Services
        </h3>
        <p className="text-gray-600 mt-3">
          Premium packing materials for maximum safety.
        </p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl duration-300">
        <h3 className="text-xl font-bold text-orange-500">
          Air & Sea Cargo
        </h3>
        <p className="text-gray-600 mt-3">
          International cargo with secure delivery.
        </p>
      </div>

    </div>

  </div>
</section>



      {/* Why Choose Our Services */}

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-14">

            <span className="text-orange-500 font-semibold uppercase tracking-[4px]">
              Why Choose Us
            </span>

            <h2 className="text-4xl font-bold text-[#0B1F3A] mt-4">
              We Make Every Move Simple & Safe
            </h2>

            <p className="text-gray-600 mt-4 max-w-3xl mx-auto">
              We combine professional packing techniques, experienced staff
              and modern transportation to provide secure relocation services
              for homes, offices and businesses.
            </p>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            <div className="bg-gray-50 p-8 rounded-2xl shadow-md hover:shadow-xl duration-300">
              <div className="text-5xl">📦</div>

              <h3 className="text-2xl font-bold mt-5 text-[#0B1F3A]">
                Secure Packing
              </h3>

              <p className="text-gray-600 mt-4 leading-7">
                High-quality packing materials protect your valuable
                belongings during transportation.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-2xl shadow-md hover:shadow-xl duration-300">
              <div className="text-5xl">🚛</div>

              <h3 className="text-2xl font-bold mt-5 text-[#0B1F3A]">
                Fast Delivery
              </h3>

              <p className="text-gray-600 mt-4 leading-7">
                Our logistics team ensures timely pickup and delivery
                without unnecessary delays.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-2xl shadow-md hover:shadow-xl duration-300">
              <div className="text-5xl">🛡️</div>

              <h3 className="text-2xl font-bold mt-5 text-[#0B1F3A]">
                Fully Protected
              </h3>

              <p className="text-gray-600 mt-4 leading-7">
                Every shipment is handled carefully with safety
                procedures to minimize any risk of damage.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-2xl shadow-md hover:shadow-xl duration-300">
              <div className="text-5xl">👨‍🔧</div>

              <h3 className="text-2xl font-bold mt-5 text-[#0B1F3A]">
                Expert Team
              </h3>

              <p className="text-gray-600 mt-4 leading-7">
                Skilled professionals with years of experience in
                packing, loading and transportation.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-2xl shadow-md hover:shadow-xl duration-300">
              <div className="text-5xl">🌍</div>

              <h3 className="text-2xl font-bold mt-5 text-[#0B1F3A]">
                Worldwide Moving
              </h3>

              <p className="text-gray-600 mt-4 leading-7">
                Domestic and international relocation solutions
                designed for individuals and businesses.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-2xl shadow-md hover:shadow-xl duration-300">
              <div className="text-5xl">💬</div>

              <h3 className="text-2xl font-bold mt-5 text-[#0B1F3A]">
                24/7 Support
              </h3>

              <p className="text-gray-600 mt-4 leading-7">
                Our support team is always available to answer your
                questions before and after your move.
              </p>
            </div>

          </div>

        </div>
      </section>

            {/* Working Process */}

      <section className="py-20 bg-gray-100">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-14">

            <span className="text-orange-500 font-semibold uppercase tracking-[4px]">
              Working Process
            </span>

            <h2 className="text-4xl font-bold text-[#0B1F3A] mt-4">
              Our Simple 4 Step Process
            </h2>

            <p className="text-gray-600 mt-4 max-w-3xl mx-auto">
              We follow a professional relocation process to ensure your move
              is safe, smooth and completely stress-free.
            </p>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:-translate-y-2 duration-300">

              <div className="w-16 h-16 mx-auto rounded-full bg-orange-500 text-white flex items-center justify-center text-2xl font-bold">
                01
              </div>

              <h3 className="text-2xl font-bold text-[#0B1F3A] mt-6">
                Free Survey
              </h3>

              <p className="text-gray-600 mt-4 leading-7">
                Our experts inspect your moving requirements and provide a free quotation.
              </p>

            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:-translate-y-2 duration-300">

              <div className="w-16 h-16 mx-auto rounded-full bg-orange-500 text-white flex items-center justify-center text-2xl font-bold">
                02
              </div>

              <h3 className="text-2xl font-bold text-[#0B1F3A] mt-6">
                Secure Packing
              </h3>

              <p className="text-gray-600 mt-4 leading-7">
                We pack every item using premium quality materials for maximum protection.
              </p>

            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:-translate-y-2 duration-300">

              <div className="w-16 h-16 mx-auto rounded-full bg-orange-500 text-white flex items-center justify-center text-2xl font-bold">
                03
              </div>

              <h3 className="text-2xl font-bold text-[#0B1F3A] mt-6">
                Transportation
              </h3>

              <p className="text-gray-600 mt-4 leading-7">
                Your belongings are transported safely using modern vehicles and trained drivers.
              </p>

            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:-translate-y-2 duration-300">

              <div className="w-16 h-16 mx-auto rounded-full bg-orange-500 text-white flex items-center justify-center text-2xl font-bold">
                04
              </div>

              <h3 className="text-2xl font-bold text-[#0B1F3A] mt-6">
                Safe Delivery
              </h3>

              <p className="text-gray-600 mt-4 leading-7">
                We unload and arrange your belongings carefully at the destination.
              </p>

            </div>

          </div>

        </div>
      </section>


      {/* Pricing Plans */}

<section className="py-20 bg-white">
  <div className="max-w-7xl mx-auto px-6">

    <div className="text-center mb-12">
      <h2 className="text-4xl font-bold text-[#0B1F3A]">
        Affordable Pricing
      </h2>

      <p className="text-gray-600 mt-3">
        Flexible moving plans according to your requirements.
      </p>
    </div>

    <div className="grid md:grid-cols-3 gap-8">

      <div className="bg-gray-100 p-8 rounded-2xl shadow-lg text-center">
        <h3 className="text-2xl font-bold text-orange-500">
          Basic Plan
        </h3>

        <p className="mt-4 text-gray-600">
          Home shifting for small families with secure packing.
        </p>

        <button className="mt-6 bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 duration-300">
          Get Quote
        </button>
      </div>

      <div className="bg-[#0B1F3A] p-8 rounded-2xl shadow-lg text-center">
        <h3 className="text-2xl font-bold text-white">
          Standard Plan
        </h3>

        <p className="mt-4 text-gray-300">
          Ideal for medium-size homes and office relocation.
        </p>

        <button className="mt-6 bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 duration-300">
          Get Quote
        </button>
      </div>

      <div className="bg-gray-100 p-8 rounded-2xl shadow-lg text-center">
        <h3 className="text-2xl font-bold text-orange-500">
          Premium Plan
        </h3>

        <p className="mt-4 text-gray-600">
          Complete packing, moving, unloading and setup service.
        </p>

        <button className="mt-6 bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 duration-300">
          Get Quote
        </button>
      </div>

    </div>

  </div>
</section>

{/* Customer Reviews */}

<section className="py-20 bg-gray-100">
  <div className="max-w-7xl mx-auto px-6">

    <div className="text-center mb-12">
      <h2 className="text-4xl font-bold text-[#0B1F3A]">
        What Our Clients Say
      </h2>

      <p className="text-gray-600 mt-3">
        Customer satisfaction is our biggest achievement.
      </p>
    </div>

    <div className="grid md:grid-cols-3 gap-8">

      <div className="bg-white p-6 rounded-2xl shadow-lg">
        <p className="text-gray-600 italic">
          "Excellent packing service and on-time delivery. Highly recommended!"
        </p>
        <h4 className="mt-5 font-bold text-[#0B1F3A]">
          Ahmed Raza
        </h4>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-lg">
        <p className="text-gray-600 italic">
          "Professional team, affordable pricing and very careful handling."
        </p>
        <h4 className="mt-5 font-bold text-[#0B1F3A]">
          Sarah Khan
        </h4>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-lg">
        <p className="text-gray-600 italic">
          "Best moving company I've used. Everything arrived safely."
        </p>
        <h4 className="mt-5 font-bold text-[#0B1F3A]">
          Usman Ali
        </h4>
      </div>

    </div>

  </div>
</section>

{/* FAQ Section */}

<section className="py-20 bg-white">
  <div className="max-w-5xl mx-auto px-6">

    <div className="text-center mb-12">
      <h2 className="text-4xl font-bold text-[#0B1F3A]">
        Frequently Asked Questions
      </h2>

      <p className="text-gray-600 mt-3">
        Find answers to the most common questions about our services.
      </p>
    </div>

    <div className="space-y-5">

      <div className="bg-gray-100 p-6 rounded-xl shadow">
        <h3 className="text-xl font-semibold text-[#0B1F3A]">
          How do I book your moving service?
        </h3>
        <p className="text-gray-600 mt-2">
          Contact us by phone, WhatsApp, or fill out the quote form to schedule your move.
        </p>
      </div>

      <div className="bg-gray-100 p-6 rounded-xl shadow">
        <h3 className="text-xl font-semibold text-[#0B1F3A]">
          Do you provide packing materials?
        </h3>
        <p className="text-gray-600 mt-2">
          Yes, we use high-quality packing materials to keep your items safe during transportation.
        </p>
      </div>

      <div className="bg-gray-100 p-6 rounded-xl shadow">
        <h3 className="text-xl font-semibold text-[#0B1F3A]">
          Do you offer international moving?
        </h3>
        <p className="text-gray-600 mt-2">
          Yes, we provide international relocation and cargo services with secure delivery.
        </p>
      </div>

    </div>

  </div>
</section>

      {/* CTA */}

      <CTA />

      {/* WhatsApp */}

      <WhatsAppButton />

      {/* Scroll */}

      <ScrollToTop />

      {/* Footer */}

      <Footer />

    </>
  );
}

export default Services;