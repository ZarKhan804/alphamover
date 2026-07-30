import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import CTA from "../Components/CTA";
import WhatsAppButton from "../Components/WhatsAppButton";
import ScrollToTop from "../Components/ScrollToTop";

function DomesticMoving() {
  return (
    <>
      <Navbar />

      {/* Hero Section */}

      {/* Domestic Moving Hero Section */}

      <section
        className="relative min-h-[65vh] flex items-center justify-center bg-cover bg-center overflow-hidden"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=1600')",
        }}
      >
        {/* Overlay */}

        <div className="absolute inset-0 bg-black/40"></div>

        {/* Content */}

        <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mt-6 leading-tight">
            Domestic Moving Services
          </h1>

          <p className="mt-6 text-gray-200 text-lg max-w-3xl mx-auto leading-8">
            We provide safe, affordable and professional domestic moving
            services across Pakistan. Our experienced team ensures your
            belongings are packed, transported and delivered with complete care.
          </p>

          <button
            className="
      mt-10
      bg-orange-500
      text-white
      px-8
      py-4
      rounded-xl
      font-bold
      text-lg
      hover:bg-orange-600
      duration-300
      shadow-xl
      "
          >
            Get Free Quote
          </button>
        </div>
      </section>

      {/* About Service */}

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">


 <div>
            <h2 className="text-4xl font-bold text-[#0B1F3A]">
              Safe Home Relocation
            </h2>

            <p className="text-gray-600 mt-6 leading-8">
              Alpha Packers offers reliable house shifting services for
              apartments, villas and offices. We use premium packing materials
              and modern transport to ensure a smooth moving experience from
              start to finish.
            </p>
          </div>


          <img
            src="https://images.unsplash.com/photo-1600518464441-9154a4dea21b?w=900"
            alt="Domestic Moving"
            className="rounded-2xl shadow-xl"
          />

         
        </div>
      </section>

      {/* Why Choose Our Domestic Moving */}

      <section className="py-20 bg-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#0B1F3A]">
              Why Choose Our Domestic Moving?
            </h2>

            <p className="text-gray-600 mt-4 max-w-3xl mx-auto">
              We make your relocation simple, secure and stress-free with
              professional packing and experienced movers.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <h3 className="text-xl font-bold text-orange-500">
                Expert Packing
              </h3>
              <p className="text-gray-600 mt-3">
                Premium packing materials protect your valuable items.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <h3 className="text-xl font-bold text-orange-500">
                Fast Delivery
              </h3>
              <p className="text-gray-600 mt-3">
                On-time pickup and delivery across Pakistan.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <h3 className="text-xl font-bold text-orange-500">
                Trained Staff
              </h3>
              <p className="text-gray-600 mt-3">
                Skilled movers handle every item with care.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <h3 className="text-xl font-bold text-orange-500">
                Affordable Rates
              </h3>
              <p className="text-gray-600 mt-3">
                Quality moving services at competitive prices.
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
              Our Moving Process
            </h2>

            <p className="text-gray-600 mt-3">
              Four simple steps for a smooth and hassle-free relocation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gray-100 p-6 rounded-2xl text-center shadow-lg">
              <span className="text-4xl">📞</span>
              <h3 className="text-xl font-bold mt-4">Book Service</h3>
              <p className="text-gray-600 mt-2">
                Contact us and schedule your moving date.
              </p>
            </div>

            <div className="bg-gray-100 p-6 rounded-2xl text-center shadow-lg">
              <span className="text-4xl">📦</span>
              <h3 className="text-xl font-bold mt-4">Packing</h3>
              <p className="text-gray-600 mt-2">
                Safe packing using premium quality materials.
              </p>
            </div>

            <div className="bg-gray-100 p-6 rounded-2xl text-center shadow-lg">
              <span className="text-4xl">🚚</span>
              <h3 className="text-xl font-bold mt-4">Transportation</h3>
              <p className="text-gray-600 mt-2">
                Secure delivery with our modern transport fleet.
              </p>
            </div>

            <div className="bg-gray-100 p-6 rounded-2xl text-center shadow-lg">
              <span className="text-4xl">🏠</span>
              <h3 className="text-xl font-bold mt-4">Safe Delivery</h3>
              <p className="text-gray-600 mt-2">
                Unloading and placement at your new location.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Service Features */}

      <section className="py-20 bg-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#0B1F3A]">
              Service Features
            </h2>

            <p className="text-gray-600 mt-3">
              We provide reliable and secure moving solutions for every
              customer.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <h3 className="text-xl font-bold text-orange-500">
                Quality Packing
              </h3>
              <p className="text-gray-600 mt-3">
                Strong packing materials keep your belongings protected.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <h3 className="text-xl font-bold text-orange-500">
                GPS Tracking
              </h3>
              <p className="text-gray-600 mt-3">
                Stay updated with your shipment during transportation.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <h3 className="text-xl font-bold text-orange-500">
                Door-to-Door
              </h3>
              <p className="text-gray-600 mt-3">
                Complete pickup and delivery service from start to finish.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <h3 className="text-xl font-bold text-orange-500">
                Safe Loading
              </h3>
              <p className="text-gray-600 mt-3">
                Professional loading and unloading by trained staff.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <h3 className="text-xl font-bold text-orange-500">
                Affordable Price
              </h3>
              <p className="text-gray-600 mt-3">
                Premium services at competitive and transparent rates.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <h3 className="text-xl font-bold text-orange-500">
                24/7 Support
              </h3>
              <p className="text-gray-600 mt-3">
                Our support team is always ready to assist you.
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
              Our customers trust us for safe and professional moving services.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gray-100 p-6 rounded-2xl shadow-lg">
              <p className="text-gray-600">
                "Excellent service. The team packed everything carefully and
                delivered on time."
              </p>

              <h3 className="font-bold text-[#0B1F3A] mt-5">Ahmed Khan</h3>
            </div>

            <div className="bg-gray-100 p-6 rounded-2xl shadow-lg">
              <p className="text-gray-600">
                "Very professional movers. My house shifting experience was
                smooth and stress-free."
              </p>

              <h3 className="font-bold text-[#0B1F3A] mt-5">Ali Raza</h3>
            </div>

            <div className="bg-gray-100 p-6 rounded-2xl shadow-lg">
              <p className="text-gray-600">
                "Affordable price with great customer support. Highly
                recommended."
              </p>

              <h3 className="font-bold text-[#0B1F3A] mt-5">Usman Tariq</h3>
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
              Common questions about our domestic moving services.
            </p>
          </div>

          <div className="space-y-5">
            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="text-xl font-bold text-[#0B1F3A]">
                How much does domestic moving cost?
              </h3>

              <p className="text-gray-600 mt-3">
                The cost depends on distance, items quantity and required
                services. Contact us for a free quote.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="text-xl font-bold text-[#0B1F3A]">
                Do you provide packing services?
              </h3>

              <p className="text-gray-600 mt-3">
                Yes, our professional team provides complete packing and
                unpacking services.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="text-xl font-bold text-[#0B1F3A]">
                Which cities do you cover?
              </h3>

              <p className="text-gray-600 mt-3">
                We provide domestic moving services across major cities of
                Pakistan.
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

export default DomesticMoving;
