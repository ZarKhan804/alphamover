import React, { useState } from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import CTA from "../Components/CTA";
import WhatsAppButton from "../Components/WhatsAppButton";
import ScrollToTop from "../Components/ScrollToTop";
import emailjs from "@emailjs/browser";

function Contact() {

  const [formData, setFormData] = useState({
  name: "",
  email: "",
  phone: "",
  message: "",
});

const [loading, setLoading] = useState(false);

const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value,
  });
};

const sendEmail = (e) => {
  e.preventDefault();

  setLoading(true);

  emailjs
    .send(
      "service_cfugckb",
      "template_yevmlic",
      {
        from_name: formData.name,
        from_email: formData.email,
        phone: formData.phone,
        message: formData.message,
      },
      "U7750F8QwD9VNazRp"
    )
    .then(() => {
      alert("✅ Message Sent Successfully!");

      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
      });

      setLoading(false);
    })
    .catch((error) => {
      console.error("EmailJS Error:", error);

      alert(
        `Status: ${error.status}\nMessage: ${
          error.text || error.message
        }`
      );

      setLoading(false);
    });
};
  return (
    <>
      <Navbar />

      <section
        className="relative min-h-[65vh] md:min-h-[80vh] bg-cover bg-center flex items-center overflow-hidden"
        style={{
          backgroundImage:
            "url('https://thumbs.dreamstime.com/b/contact-us-headline-brown-paper-tear-drop-41301146.jpg')",
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-[#0B1F3A]/80"></div>

        {/* Blur Effects */}
        <div className="absolute top-10 left-5 md:top-20 md:left-20 w-28 h-28 md:w-40 md:h-40 bg-orange-500/20 rounded-full blur-3xl animate-pulse"></div>

        <div className="absolute bottom-5 right-5 md:bottom-10 md:right-20 w-32 h-32 md:w-52 md:h-52 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 text-center text-white py-16">
          <span className="uppercase tracking-[3px] sm:tracking-[5px] md:tracking-[6px] text-orange-400 font-semibold text-xs sm:text-sm md:text-base">
            Alpha Packers Logistics
          </span>

          <h1 className="mt-5 text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
            Let's Build A
            <br />
            Successful Move
          </h1>

          <p className="max-w-3xl mx-auto mt-6 text-gray-200 text-sm sm:text-base md:text-lg leading-7 md:leading-8">
            Contact Alpha Packers for professional packing, moving, warehouse
            and international logistics solutions. Our experts are ready to
            manage your complete relocation needs.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-10">
            <button className="w-full sm:w-auto bg-orange-500 px-8 py-4 rounded-full font-semibold hover:bg-orange-600 hover:scale-105 duration-300 shadow-xl">
              Get Free Quote
            </button>

            <a
              href="tel:+923361700018"
              className="w-full sm:w-auto text-center border border-white bg-white text-black px-8 py-4 rounded-full font-semibold hover:bg-gray-100 duration-300"
            >
              Contact Team
            </a>
          </div>
        </div>
      </section>

      <div className="mt-20 px-4 sm:px-6 lg:px-8">
        {/* Top Cards */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <div className="bg-cyan-500 rounded-2xl p-5 text-center shadow-lg hover:-translate-y-2 duration-300 max-w-sm mx-auto w-full">
            <div className="text-4xl">📞</div>

            <h3 className="text-lg font-bold text-white mt-3">Phone</h3>

            <a
              href="tel:+923361700018"
              className="block mt-2 text-white hover:underline break-all text-sm"
            >
              +92 336 1700018
            </a>
          </div>

          <div className="bg-cyan-500 rounded-2xl p-5 text-center shadow-lg hover:-translate-y-2 duration-300 max-w-sm mx-auto w-full">
            <div className="text-4xl">📧</div>

            <h3 className="text-lg font-bold text-white mt-3">Email</h3>

            <a
              href="mailto:info@alphapackers.com"
              className="block mt-2 text-white hover:underline break-all text-sm"
            >
              info@alphapackers.com
            </a>
          </div>

          <div className="bg-cyan-500 rounded-2xl p-5 text-center shadow-lg hover:-translate-y-2 duration-300 max-w-sm mx-auto w-full sm:col-span-2 lg:col-span-1">
            <div className="text-4xl">📍</div>

            <h3 className="text-lg font-bold text-white mt-3">Offices</h3>

            <p className="text-white mt-2 text-sm">Lahore & Islamabad</p>
          </div>
        </div>

        {/* Maps */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 mt-10">
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden max-w-md mx-auto w-full">
            <iframe
              src="https://maps.google.com/maps?q=UET%20Lahore&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="w-full h-[180px]"
              loading="lazy"
              title="Lahore"
            ></iframe>

            <div className="p-4">
              <h3 className="text-xl font-bold text-[#0B1F3A]">
                Lahore Office
              </h3>

              <p className="text-sm text-gray-600 mt-2">
                Office #4, Near Begumpura Stop, Backside UET Lahore, Lahore.
              </p>

              <a
                href="tel:+923361700018"
                className="inline-block mt-3 text-orange-500 font-semibold"
              >
                📞 +92 336 1700018
              </a>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg overflow-hidden max-w-md mx-auto w-full">
            <iframe
              src="https://maps.google.com/maps?q=G10%20Markaz%20Islamabad&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="w-full h-[180px]"
              loading="lazy"
              title="Islamabad"
            ></iframe>

            <div className="p-4">
              <h3 className="text-xl font-bold text-[#0B1F3A]">
                Islamabad Office
              </h3>

              <p className="text-sm text-gray-600 mt-2">
                Office #12, Adnan Plaza, G-10 Markaz, Islamabad.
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

    <form
      onSubmit={sendEmail}
      className="bg-white p-8 md:p-12 rounded-3xl shadow-xl"
    >
      <div className="grid md:grid-cols-2 gap-6">

        <div>
          <label className="font-semibold text-[#0B1F3A]">
            Full Name
          </label>

          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
            className="w-full mt-2 p-4 rounded-xl border outline-none hover:border-orange-500 focus:ring-2 focus:ring-orange-400 duration-300"
            required
          />
        </div>

        <div>
          <label className="font-semibold text-[#0B1F3A]">
            Email Address
          </label>

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            className="w-full mt-2 p-4 rounded-xl border outline-none hover:border-orange-500 focus:ring-2 focus:ring-orange-400 duration-300"
            required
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
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter phone number"
            className="w-full mt-2 p-4 rounded-xl border outline-none hover:border-orange-500 focus:ring-2 focus:ring-orange-400 duration-300"
            required
          />
        </div>
                <div>
          <label className="font-semibold text-[#0B1F3A]">
            Your Message
          </label>

          <textarea
            rows="5"
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Write your message..."
            className="w-full mt-2 p-4 rounded-xl border outline-none hover:border-orange-500 focus:ring-2 focus:ring-orange-400 duration-300 resize-none"
            required
          ></textarea>
        </div>

      </div>

      <button
        type="submit"
        disabled={loading}
        className={`mt-8 w-full md:w-auto bg-orange-500 text-white px-10 py-4 rounded-full font-semibold shadow-lg duration-300 ${
          loading
            ? "bg-gray-500 cursor-not-allowed"
            : "hover:bg-orange-600 hover:scale-105"
        }`}
      >
        {loading ? "Sending..." : "Send Message"}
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
