import React from "react";
import { FaWhatsapp } from "react-icons/fa";

const WhatsAppButton = () => {
  return (
    <a
      href="https://wa.me/923361700018"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-[999] group"
    >
      <div className="relative">

        {/* Pulse Animation */}
        <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-30"></span>

        {/* Button */}
        <div className="relative w-16 h-16 rounded-full bg-green-500 hover:bg-green-600 duration-300 shadow-2xl flex items-center justify-center">

          <FaWhatsapp className="text-white text-4xl" />

        </div>

      </div>
    </a>
  );
};

export default WhatsAppButton;