import React from "react";

const Loader = () => {
  return (
    <div className="fixed inset-0 bg-[#081B33] flex items-center justify-center z-[9999]">

      <div className="flex flex-col items-center">

        {/* Spinner */}

        <div className="relative">

          <div className="w-24 h-24 border-[8px] border-gray-300 rounded-full"></div>

          <div className="absolute inset-0 w-24 h-24 border-[8px] border-orange-500 border-t-transparent rounded-full animate-spin"></div>

        </div>

        {/* Logo */}

        <h1 className="mt-8 text-4xl font-bold text-white tracking-[5px]">

          ALPHA

          <span className="text-orange-500">
            PACKERS
          </span>

        </h1>

        <p className="text-gray-400 mt-3 tracking-widest uppercase">

          Moving • Packing • Cargo

        </p>

      </div>

    </div>
  );
};

export default Loader;