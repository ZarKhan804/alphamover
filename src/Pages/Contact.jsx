import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import CTA from "../Components/CTA";
import WhatsAppButton from "../Components/WhatsAppButton";
import ScrollToTop from "../Components/ScrollToTop";

function Contact() {
  return (
    <>
      <Navbar />

      <section
        className="relative h-[80vh] bg-cover bg-center flex items-center overflow-hidden"
        style={{
          backgroundImage:
            "url('https://media.istockphoto.com/id/1426898810/photo/customer-service-concept-contact-us-businessman-touching-on-screen-contact-us-icon.jpg?s=1024x1024&w=is&k=20&c=5XG2oQfGf6Xn4Z3Wwq4c8bqfR5Q2wzXq0j5vRj3Q8fE=')",
        }}
      >
        <div className="absolute inset-0 bg-[#0B1F3A]/80"></div>

        <div className="absolute top-20 left-20 w-40 h-40 bg-orange-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-20 w-52 h-52 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center text-white">
          <span className="uppercase tracking-[6px] text-orange-400 font-semibold">
            Alpha Packers Logistics
          </span>

          <h1 className="text-5xl md:text-7xl font-extrabold mt-6 leading-tight">
            Let's Build A
            <br />
            Successful Move
          </h1>

          <p className="max-w-3xl mx-auto mt-8 text-gray-200 text-lg leading-8">
            Contact Alpha Packers for professional packing, moving, warehouse
            and international logistics solutions. Our experts are ready to
            manage your complete relocation needs.
          </p>

          <div className="flex justify-center gap-5 mt-10 flex-wrap">
            <button className="bg-orange-500 px-8 py-4 rounded-full font-semibold hover:bg-orange-600 hover:scale-105 duration-300 shadow-xl">
              Get Free Quote
            </button>

            <button className="border border-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-[#0B1F3A] duration-300">
              Contact Team
            </button>
          </div>
        </div>
      </section>

     <div className="mt-20">

  {/* Top Cards */}

  <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6">

    <div className="bg-cyan-500 rounded-2xl p-5 text-center shadow-xl hover:-translate-y-2 hover:shadow-2xl duration-300">

      <div className="text-4xl">📞</div>

      <h3 className="text-xl font-bold text-white mt-3">
        Phone
      </h3>

      <a
        href="tel:+923361700018"
        className="block mt-2 text-white hover:underline"
      >
        +92 336 1700018
      </a>

    </div>

    <div className="bg-cyan-500 rounded-2xl p-5 text-center shadow-xl hover:-translate-y-2 hover:shadow-2xl duration-300">

      <div className="text-4xl">📧</div>

      <h3 className="text-xl font-bold text-white mt-3">
        Email
      </h3>

      <a
        href="mailto:info@alphapackers.com"
        className="block mt-2 text-white hover:underline"
      >
        info@alphapackers.com
      </a>

    </div>

    <div className="bg-cyan-500 rounded-2xl p-5 text-center shadow-xl hover:-translate-y-2 hover:shadow-2xl duration-300">

      <div className="text-4xl">📍</div>

      <h3 className="text-xl font-bold text-white mt-3">
        Offices
      </h3>

      <p className="text-white mt-2">
        Lahore & Islamabad
      </p>

    </div>

  </div>

  {/* Maps */}

  <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6 mt-12">

    <div className="bg-white rounded-2xl shadow-xl overflow-hidden">

      <iframe
        src="https://maps.google.com/maps?q=UET%20Lahore&t=&z=15&ie=UTF8&iwloc=&output=embed"
        className="w-full h-[160px]"
        loading="lazy"
        title="Lahore"
      ></iframe>

      <div className="p-5">

        <h3 className="text-xl font-bold text-[#0B1F3A]">
          Lahore Office
        </h3>

        <p className="text-sm text-gray-600 mt-2">
          Office #4, Near Begumpura Stop,
          Backside UET Lahore,
          Lahore 54890.
        </p>

        <a
          href="tel:+923361700018"
          className="inline-block mt-3 text-orange-500 font-semibold"
        >
          📞 +92 336 1700018
        </a>

      </div>

    </div>

    <div className="bg-white rounded-2xl shadow-xl overflow-hidden">

      <iframe
        src="https://maps.google.com/maps?q=G10%20Markaz%20Islamabad&t=&z=15&ie=UTF8&iwloc=&output=embed"
        className="w-full h-[160px]"
        loading="lazy"
        title="Islamabad"
      ></iframe>

      <div className="p-5">

        <h3 className="text-xl font-bold text-[#0B1F3A]">
          Islamabad Office
        </h3>

        <p className="text-sm text-gray-600 mt-2">
          Office #12, Adnan Plaza,
          G-10 Markaz,
          Islamabad 44100.
        </p>

        <a
          href="tel:+923361700018"
          className="inline-block mt-3 text-orange-500 font-semibold"
        >
          📞 +92 336 1700018
        </a>

      </div>

    </div>

  </div>

</div>
      <section className="py-20 bg-gray-100">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-orange-500 uppercase tracking-widest font-semibold">
              Contact Form
            </span>

            <h2 className="text-4xl md:text-5xl font-bold text-[#0B1F3A] mt-4">
              Send Us A Message
            </h2>

            <p className="text-gray-600 mt-4">
              Fill the form and our expert team will contact you shortly.
            </p>
          </div>

          <form className="bg-white p-8 md:p-12 rounded-3xl shadow-xl">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="font-semibold text-[#0B1F3A]">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full mt-2 p-4 rounded-xl border outline-none hover:border-orange-500 focus:ring-2 focus:ring-orange-400 duration-300"
                />
              </div>

              <div>
                <label className="font-semibold text-[#0B1F3A]">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full mt-2 p-4 rounded-xl border outline-none hover:border-orange-500 focus:ring-2 focus:ring-orange-400 duration-300"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div>
                <label className="font-semibold text-[#0B1F3A]">
                  Phone Number
                </label>
                <input
                  type="text"
                  placeholder="Enter phone number"
                  className="w-full mt-2 p-4 rounded-xl border outline-none hover:border-orange-500 focus:ring-2 focus:ring-orange-400 duration-300"
                />
              </div>

              <div>
                <label className="font-semibold text-[#0B1F3A]">
                  Service Required
                </label>

                <select className="w-full mt-2 p-4 rounded-xl border outline-none hover:border-orange-500 focus:ring-2 focus:ring-orange-400 duration-300">
                  <option>Select Service</option>
                  <option>Home Moving</option>
                  <option>Office Relocation</option>
                  <option>Packing Service</option>
                  <option>Vehicle Transportation</option>
                  <option>Warehouse Storage</option>
                </select>
              </div>
            </div>

            <div className="mt-6">
              <label className="font-semibold text-[#0B1F3A]">
                Your Message
              </label>

              <textarea
                rows="5"
                placeholder="Write your message..."
                className="w-full mt-2 p-4 rounded-xl border outline-none hover:border-orange-500 focus:ring-2 focus:ring-orange-400 duration-300"
              ></textarea>
            </div>

            <button
              className="
mt-8
bg-orange-500
text-white
px-10
py-4
rounded-full
font-semibold
hover:bg-orange-600
hover:scale-105
shadow-lg
duration-300
"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-orange-500 uppercase tracking-widest font-semibold">
              Our Location
            </span>

            <h2 className="text-4xl font-bold text-[#0B1F3A] mt-4">
              Find Us Easily
            </h2>

            <p className="text-gray-600 mt-4">
              Visit our office or contact us online for professional moving
              services.
            </p>
          </div>

          <div className="rounded-3xl overflow-hidden shadow-2xl hover:scale-[1.02] duration-500">
            <iframe
              title="map"
              src="https://maps.google.com/maps?q=Pakistan&t=&z=5&ie=UTF8&iwloc=&output=embed"
              className="w-full h-[450px]"
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </section>
      <section className="py-20 bg-gray-100">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-orange-500 uppercase tracking-widest font-semibold">
              FAQ
            </span>

            <h2 className="text-4xl md:text-5xl font-bold text-[#0B1F3A] mt-4">
              Frequently Asked Questions
            </h2>

            <p className="text-gray-600 mt-4">
              Everything you need to know about our moving and logistics
              services.
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-white p-7 rounded-3xl shadow-lg hover:shadow-2xl duration-300 hover:-translate-y-1">
              <h3 className="text-xl font-bold text-[#0B1F3A]">
                How can I book your services?
              </h3>

              <p className="text-gray-600 mt-3 leading-7">
                You can contact us through phone, email or contact form. Our
                team will guide you about the complete moving process.
              </p>
            </div>

            <div className="bg-white p-7 rounded-3xl shadow-lg hover:shadow-2xl duration-300 hover:-translate-y-1">
              <h3 className="text-xl font-bold text-[#0B1F3A]">
                Do you provide international moving services?
              </h3>

              <p className="text-gray-600 mt-3 leading-7">
                Yes, Alpha Packers provides professional international moving
                and logistics solutions according to your requirements.
              </p>
            </div>

            <div className="bg-white p-7 rounded-3xl shadow-lg hover:shadow-2xl duration-300 hover:-translate-y-1">
              <h3 className="text-xl font-bold text-[#0B1F3A]">
                How quickly will you respond?
              </h3>

              <p className="text-gray-600 mt-3 leading-7">
                Our support team responds quickly and provides complete details
                about pricing and service process.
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

export default Contact;
