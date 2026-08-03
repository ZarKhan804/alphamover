import React, { useState } from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
} from "react-icons/fa";
import emailjs from "@emailjs/browser";

const ContactForm = () => {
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
    "service_yx5kvr4",
   "template_z3th0n8", // یا template_83srfgq
    {
      from_name: formData.name,
      from_email: formData.email,
      phone: formData.phone,
      message: formData.message,
    },
   "o51quF5mpQW-ucABt"
  )
      .then((result) => {
        console.log(result.text);

        alert("Message Sent Successfully!");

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

  console.log("Status:", error.status);
  console.log("Text:", error.text);
  console.log("Message:", error.message);

  alert(`
Status: ${error.status}
Text: ${error.text}
Message: ${error.message}
`);

  setLoading(false);
});

  };

  return (
    <section className="py-24 bg-gray-100">
  <div className="max-w-7xl mx-auto px-6">

    {/* Heading */}

    <div className="text-center mb-16">
      <span className="uppercase tracking-[4px] text-orange-500 font-semibold">
        Contact Us
      </span>

      <h2 className="text-4xl lg:text-5xl font-bold text-[#0B1F3A] mt-4">
        Request A Free Moving Quote
      </h2>

      <p className="text-gray-600 mt-6 max-w-3xl mx-auto leading-8">
        Contact Alpha Packers today for professional moving, packing,
        storage and cargo services. Our experts are ready to help you 24/7.
      </p>
    </div>

    <div className="grid lg:grid-cols-2 gap-12">

      {/* Left Side */}

      <div className="bg-[#0B1F3A] text-white rounded-3xl p-10">

        <h3 className="text-3xl font-bold">Contact Information</h3>

        <p className="text-gray-300 mt-5 leading-8">
          Our friendly team is available to answer your questions and
          provide a free quotation for your moving project.
        </p>

        <div className="space-y-8 mt-10">

          <div className="flex items-start gap-5">
            <div className="w-14 h-14 rounded-full bg-orange-500 flex items-center justify-center">
              <FaPhoneAlt />
            </div>

            <div>
              <h4 className="font-bold text-xl">Phone Number</h4>
              <p className="text-gray-300 mt-2">+92 336 1700018</p>
            </div>
          </div>

          <div className="flex items-start gap-5">
            <div className="w-14 h-14 rounded-full bg-orange-500 flex items-center justify-center">
              <FaEnvelope />
            </div>

            <div>
              <h4 className="font-bold text-xl">Email Address</h4>
              <p className="text-gray-300 mt-2">alphapackermover@gmail.com</p>
            </div>
          </div>

          <div className="flex items-start gap-5">
            <div className="w-14 h-14 rounded-full bg-orange-500 flex items-center justify-center">
              <FaMapMarkerAlt />
            </div>

            <div>
              <h4 className="font-bold text-xl">Office Address</h4>
              <p className="text-gray-300 mt-2">
                Lahore, Punjab, Pakistan
              </p>
            </div>
          </div>

          <div className="flex items-start gap-5">
            <div className="w-14 h-14 rounded-full bg-orange-500 flex items-center justify-center">
              <FaClock />
            </div>

            <div>
              <h4 className="font-bold text-xl">Working Hours</h4>
              <p className="text-gray-300 mt-2">Monday - Saturday</p>
              <p className="text-gray-300">09:00 AM - 08:00 PM</p>
            </div>
          </div>

        </div>

      </div>

      {/* Right Side */}

      <div className="bg-white rounded-3xl shadow-xl p-10">

        <form onSubmit={sendEmail} className="space-y-6">

          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Full Name"
            className="w-full border rounded-xl p-4 outline-none focus:border-orange-500"
            required
          />

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email Address"
            className="w-full border rounded-xl p-4 outline-none focus:border-orange-500"
            required
          />

          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Phone Number"
            className="w-full border rounded-xl p-4 outline-none focus:border-orange-500"
            required
          />

          <textarea
            rows="6"
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Write Your Message..."
            className="w-full border rounded-xl p-4 outline-none resize-none focus:border-orange-500"
            required
          ></textarea>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-4 rounded-xl font-bold text-lg text-white duration-300 ${
              loading
                ? "bg-gray-500 cursor-not-allowed"
                : "bg-orange-500 hover:bg-orange-600"
            }`}
          >
            {loading ? "Sending..." : "Send Message"}
          </button>

        </form>

      </div>

    </div>

  </div>
</section>
   
  );
};

export default ContactForm;