import React from "react";
import handup from "../src/assets/handup.png";

const Section2 = () => {
  return (
    <div className="flex flex-col md:flex-row items-center w-full px-4 sm:px-10 py-12 sm:py-16 bg-gray-50">
      <div className="w-full md:w-1/2 flex justify-center">
        <img
          src={handup}
          alt="Conference"
          className="w-full sm:w-[80%] md:w-[90%] rounded-2xl"
        />
      </div>
      <div className="w-full md:w-1/2 mt-8 md:mt-0 md:pl-12 text-gray-800 text-center md:text-left">
        <h3 className="text-orange-500 font-semibold mb-2 text-sm sm:text-base">
          20 - 25 July 2026 ‖ LAGOS, NG
        </h3>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 leading-tight">
          New Conference <span className="text-orange-500">2026</span>
        </h1>
        <p className="text-sm sm:text-base md:text-lg leading-relaxed mb-6">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Iste eaque
          eligendi veniam numquam veritatis nisi nobis laudantium voluptate cum
          dolore. Ratione doloribus dicta reprehenderit ea debitis similique
          quis temporibus quibusdam.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
          <button className="w-full sm:w-auto px-6 py-3 border-2 border-orange-500 text-orange-500 font-semibold rounded-lg hover:bg-orange-500 hover:text-white transition">
            BOOK NOW
          </button>
          <button className="w-full sm:w-auto px-6 py-3 border-2 border-orange-500 text-orange-500 font-semibold rounded-lg hover:bg-orange-500 hover:text-white transition">
            KNOW MORE
          </button>
        </div>
      </div>
    </div>
  );
};

export default Section2;
