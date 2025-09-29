import React from "react";
import { FaBicycle, FaFireAlt, FaRunning, FaUsers } from "react-icons/fa"; 
import ffront from "../src/assets/ffront.png";

const Section4 = () => {
  return (
    <div className="w-full px-4 sm:px-10 py-12 sm:py-20 bg-white">
      <div className="text-center mb-10 sm:mb-14">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900">
          Stay <span className="text-orange-500">Active</span> With Us
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-gray-600 mt-3 sm:mt-4 max-w-2xl mx-auto">
          Explore our wellness programs designed to boost your energy, health,
          and happiness.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 items-center">
        <div className="flex justify-center mb-8 md:mb-0">
          <img
            src={ffront}
            alt="Fitness"
            className="shadow-lg w-full max-w-sm sm:max-w-md md:max-w-lg object-cover rounded-xl"
          />
        </div>
        <div className="space-y-6 sm:space-y-8">
          <div className="flex items-start space-x-4 sm:space-x-6">
            <FaBicycle className="text-orange-500 text-4xl sm:text-5xl" />
            <div>
              <h2 className="text-xl sm:text-2xl font-bold mb-1 sm:mb-2">Cycling</h2>
              <p className="text-sm sm:text-base text-gray-600">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
                eius tempor incid ut labore et dolore magna aliqua.
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-4 sm:space-x-6">
            <FaFireAlt className="text-orange-500 text-4xl sm:text-5xl" />
            <div>
              <h2 className="text-xl sm:text-2xl font-bold mb-1 sm:mb-2">Hatha Yoga</h2>
              <p className="text-sm sm:text-base text-gray-600">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
                eius tempor incid ut labore et dolore magna aliqua.
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-4 sm:space-x-6">
            <FaRunning className="text-orange-500 text-4xl sm:text-5xl" />
            <div>
              <h2 className="text-xl sm:text-2xl font-bold mb-1 sm:mb-2">Running</h2>
              <p className="text-sm sm:text-base text-gray-600">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
                eius tempor incid ut labore et dolore magna aliqua.
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-4 sm:space-x-6">
            <FaUsers className="text-orange-500 text-4xl sm:text-5xl" />
            <div>
              <h2 className="text-xl sm:text-2xl font-bold mb-1 sm:mb-2">Group Programs</h2>
              <p className="text-sm sm:text-base text-gray-600">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
                eius tempor incid ut labore et dolore magna aliqua.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Section4;
