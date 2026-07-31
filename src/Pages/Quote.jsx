import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import CTA from "../Components/CTA";
import WhatsAppButton from "../Components/WhatsAppButton";
import ScrollToTop from "../Components/ScrollToTop";

function Quote() {
  return (
    <>
      <Navbar />

      {/* Quote Hero Section */}

     {/* Quote Hero Section */}

<section
  className="relative h-[65vh] flex items-center justify-center bg-cover bg-center bg-no-repeat overflow-hidden"
  style={{
    backgroundImage:
      "url('https://thumbs.dreamstime.com/b/logistics-import-export-background-transport-industry-container-cargo-freight-ship-sunset-sky-137520342.jpg')",
  }}
>
  {/* Dark Overlay */}
  <div className="absolute inset-0 bg-[#0B1F3A]/75"></div>

  <div className="relative z-10 max-w-5xl mx-auto text-center px-6">
    <span className="uppercase tracking-[5px] text-orange-400 font-semibold">
      Get Your Free Quote
    </span>

    <h1 className="text-5xl lg:text-7xl font-extrabold text-white mt-6">
      Request A Moving Quote
    </h1>

    <p className="text-gray-200 text-lg leading-8 mt-8 max-w-3xl mx-auto">
      Tell us about your moving requirements and our professional team
      will provide you with a customized quotation.
    </p>
  </div>
</section>

      {/* Moving Details Section */}

      <section className="py-20 bg-white">
        {/* Quote Summary Section */}

        <section className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-12">
              <span className="uppercase tracking-[4px] text-orange-500 font-semibold">
                Quote Summary
              </span>

              <h2 className="text-4xl font-bold text-[#0B1F3A] mt-4">
                Your Moving Estimate
              </h2>

              <p className="text-gray-600 mt-4">
                Our experts review your details and prepare a customized moving
                plan.
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Basic */}

              <div className="bg-gray-100 rounded-3xl p-8 shadow-lg">
                <h3 className="text-2xl font-bold text-[#0B1F3A]">
                  Basic Move
                </h3>

                <p className="text-gray-600 mt-4">
                  Suitable for small home shifting and simple relocation.
                </p>

                <ul className="mt-6 space-y-3 text-gray-600">
                  <li>✓ Basic Packing</li>

                  <li>✓ Transportation</li>

                  <li>✓ Loading & Unloading</li>
                </ul>

                <h4 className="text-3xl font-bold text-orange-500 mt-8">
                  Custom
                </h4>
              </div>

              {/* Standard */}

              <div className="bg-[#0B1F3A] rounded-3xl p-8 shadow-2xl">
                <div className="bg-orange-500 text-white inline-block px-4 py-2 rounded-full text-sm">
                  Popular
                </div>

                <h3 className="text-2xl font-bold text-white mt-5">
                  Standard Move
                </h3>

                <p className="text-gray-300 mt-4">
                  Best solution for complete home and office relocation.
                </p>

                <ul className="mt-6 space-y-3 text-gray-300">
                  <li>✓ Complete Packing</li>

                  <li>✓ Secure Transport</li>

                  <li>✓ Furniture Setup</li>

                  <li>✓ Customer Support</li>
                </ul>

                <h4 className="text-3xl font-bold text-orange-400 mt-8">
                  Recommended
                </h4>
              </div>

              {/* Premium */}

              <div className="bg-gray-100 rounded-3xl p-8 shadow-lg">
                <h3 className="text-2xl font-bold text-[#0B1F3A]">
                  Premium Move
                </h3>

                <p className="text-gray-600 mt-4">
                  Complete relocation solution with additional services.
                </p>

                <ul className="mt-6 space-y-3 text-gray-600">
                  <li>✓ Full Packing Service</li>

                  <li>✓ Storage Facility</li>

                  <li>✓ Insurance Support</li>

                  <li>✓ Priority Delivery</li>
                </ul>

                <h4 className="text-3xl font-bold text-orange-500 mt-8">
                  Premium
                </h4>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}

        <section className="py-20 bg-gray-100">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-14">
              <span className="uppercase tracking-[4px] text-orange-500 font-semibold">
                Why Choose Alpha Packers
              </span>

              <h2 className="text-4xl lg:text-5xl font-bold text-[#0B1F3A] mt-4">
                Reliable Moving Partner For Your Journey
              </h2>

              <p className="text-gray-600 mt-5 max-w-3xl mx-auto leading-8">
                We provide professional packing and relocation solutions with
                experienced staff, secure transportation and customer-focused
                services.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Card 1 */}

              <div className="bg-white rounded-3xl p-8 shadow-lg hover:-translate-y-3 duration-500">
                <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center text-white text-3xl">
                  📦
                </div>

                <h3 className="text-2xl font-bold text-[#0B1F3A] mt-6">
                  Safe Packing
                </h3>

                <p className="text-gray-600 mt-4 leading-7">
                  Premium quality packing materials ensure maximum protection of
                  your valuable belongings.
                </p>
              </div>

              {/* Card 2 */}

              <div className="bg-white rounded-3xl p-8 shadow-lg hover:-translate-y-3 duration-500">
                <div className="w-16 h-16 bg-[#0B1F3A] rounded-full flex items-center justify-center text-white text-3xl">
                  🚛
                </div>

                <h3 className="text-2xl font-bold text-[#0B1F3A] mt-6">
                  Secure Transport
                </h3>

                <p className="text-gray-600 mt-4 leading-7">
                  Modern vehicles and professional drivers provide safe
                  transportation services.
                </p>
              </div>

              {/* Card 3 */}

              <div className="bg-white rounded-3xl p-8 shadow-lg hover:-translate-y-3 duration-500">
                <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center text-white text-3xl">
                  ⭐
                </div>

                <h3 className="text-2xl font-bold text-[#0B1F3A] mt-6">
                  Trusted Service
                </h3>

                <p className="text-gray-600 mt-4 leading-7">
                  Thousands of customers trust our professional relocation
                  services.
                </p>
              </div>

              {/* Card 4 */}

              <div className="bg-white rounded-3xl p-8 shadow-lg hover:-translate-y-3 duration-500">
                <div className="w-16 h-16 bg-[#0B1F3A] rounded-full flex items-center justify-center text-white text-3xl">
                  💬
                </div>

                <h3 className="text-2xl font-bold text-[#0B1F3A] mt-6">
                  24/7 Support
                </h3>

                <p className="text-gray-600 mt-4 leading-7">
                  Our support team is always available to help with your moving
                  requirements.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA Section */}

        <section className="py-24 bg-[#0B1F3A]">
          <div className="max-w-7xl mx-auto px-6">
            <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-3xl p-10 lg:p-16 text-center">
              <h2 className="text-4xl lg:text-5xl font-bold text-white">
                Ready To Start Your Move?
              </h2>

              <p className="text-white/90 text-lg mt-6 max-w-3xl mx-auto leading-8">
                Get your free moving quote today and experience safe, reliable
                and professional packing services with Alpha Packers.
              </p>

              <div className="flex flex-col sm:flex-row justify-center gap-5 mt-10">
                <a
                  href="tel:+923361700018"
                  className="bg-white text-[#0B1F3A] px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 duration-300 text-center"
                >
                  Call Now
                </a>

                <button className="bg-[#0B1F3A] text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-black duration-300">
                  Get Free Quote
                </button>
              </div>
            </div>
          </div>
        </section>
      </section>

      <CTA />

      <WhatsAppButton />

      <ScrollToTop />

      <Footer />
    </>
  );
}

export default Quote;
