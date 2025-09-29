import React from "react";
import sec7bg from "../src/assets/sec7bg.jpg";

const Section7 = () => {
  return (
    <div
      className="w-full bg-cover bg-center py-16"
      style={{ backgroundImage: `url(${sec7bg})` }}
    >
      <div className="max-w-6xl mx-auto flex justify-center md:justify-start px-4">
        {/* Content aligned to left on desktop, centered on mobile */}
        <div className="bg-white bg-opacity-90 p-6 sm:p-8 rounded-lg shadow-lg w-full sm:max-w-lg">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Book an <span className="text-orange-500">Appointment</span>
          </h1>
          <h3 className="text-gray-800 mb-6 sm:mb-8 text-sm sm:text-base">
            Fill out the form below and we’ll get back to you as soon as possible.
          </h3>

          <div className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            <textarea
              rows="5"
              placeholder="Your Message"
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            ></textarea>
            <button className="px-6 py-3 bg-orange-500 text-white font-semibold rounded-lg hover:bg-orange-600 transition w-full md:w-auto">
              Send Message
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Section7;
