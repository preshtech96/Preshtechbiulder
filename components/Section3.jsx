import React from "react";
import { FaRandom, FaFireAlt, FaLightbulb } from "react-icons/fa";

const Section3 = () => {
  return (
    <div className="w-full min-h-screen px-4 sm:px-10 py-12 sm:py-16 bg-white text-center flex flex-col justify-center">
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 sm:mb-6 text-gray-900">
        Our <span className="text-orange-500">Services</span>
      </h1>
      <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-10 sm:mb-16">
        We provide a range of beauty treatments designed to make you feel fresh,
        confident, and radiant every day.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-10">
        <div className="bg-gray-50 p-6 sm:p-10 rounded-2xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1 sm:hover:-translate-y-2">
          <FaRandom className="text-orange-500 text-4xl sm:text-5xl md:text-6xl mb-4 sm:mb-6 mx-auto" />
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4">Quick Fix Makeup</h2>
          <p className="text-sm sm:text-base md:text-lg text-gray-600 mb-4 sm:mb-6">
            Lorem ipsum dolor sit amet consectetur adipelit sed do eiusmod tempor incidid.
          </p>
          <a
            href="/"
            className="inline-block px-4 sm:px-6 py-2 sm:py-3 bg-orange-500 text-white rounded-lg font-semibold text-sm sm:text-lg hover:bg-orange-600 transition"
          >
            Read more
          </a>
        </div>
        <div className="bg-gray-50 p-6 sm:p-10 rounded-2xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1 sm:hover:-translate-y-2">
          <FaFireAlt className="text-orange-500 text-4xl sm:text-5xl md:text-6xl mb-4 sm:mb-6 mx-auto" />
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4">L'oreal Color</h2>
          <p className="text-sm sm:text-base md:text-lg text-gray-600 mb-4 sm:mb-6">
            Lorem ipsum dolor sit amet consectetur adipelit sed do eiusmod tempor incidid.
          </p>
          <a
            href="/"
            className="inline-block px-4 sm:px-6 py-2 sm:py-3 bg-orange-500 text-white rounded-lg font-semibold text-sm sm:text-lg hover:bg-orange-600 transition"
          >
            Read more
          </a>
        </div>
        <div className="bg-gray-50 p-6 sm:p-10 rounded-2xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1 sm:hover:-translate-y-2">
          <FaLightbulb className="text-orange-500 text-4xl sm:text-5xl md:text-6xl mb-4 sm:mb-6 mx-auto" />
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4">Nail Treatment</h2>
          <p className="text-sm sm:text-base md:text-lg text-gray-600 mb-4 sm:mb-6">
            Lorem ipsum dolor sit amet consectetur adipelit sed do eiusmod tempor incidid.
          </p>
          <a
            href="/"
            className="inline-block px-4 sm:px-6 py-2 sm:py-3 bg-orange-500 text-white rounded-lg font-semibold text-sm sm:text-lg hover:bg-orange-600 transition"
          >
            Read more
          </a>
        </div>
      </div>
    </div>
  );
};
export default Section3;
