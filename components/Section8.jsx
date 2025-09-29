import React, { useState } from "react";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";
import { IoMdArrowDropup, IoMdArrowDropdown } from "react-icons/io";
import sec81 from "../src/assets/sec81.jpg";
import sec82 from "../src/assets/sec82.jpg";
import sec83 from "../src/assets/sec83.jpg";
import sec84 from "../src/assets/sec84.jpeg";

const TrainerCard = ({ image, name, duty }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative m-4 p-4 w-full sm:w-80 md:w-72 text-center hover:transition bg-white rounded-xl shadow-md">
      <img
        src={image}
        alt={name}
        className="rounded-xl mb-4 w-full h-64 object-cover"
      />
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-center mx-auto px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition text-sm sm:text-base font-semibold"
      >
        {isOpen ? "Hide Details" : "Show Details"}
        {isOpen ? (
          <IoMdArrowDropup className="ml-2 text-xl sm:text-2xl" />
        ) : (
          <IoMdArrowDropdown className="ml-2 text-xl sm:text-2xl" />
        )}
      </button>
      <div
        className={`transition-all duration-500 overflow-hidden ${
          isOpen ? "max-h-60 mt-4" : "max-h-0"
        }`}
      >
        <h2 className="text-lg sm:text-xl font-bold text-gray-800">{name}</h2>
        <p className="text-gray-600 mb-4 text-sm sm:text-base">{duty}</p>
        <div className="flex justify-center space-x-4 sm:space-x-6 text-xl sm:text-3xl text-orange-500">
          <a href="#">
            <FaFacebook className="hover:text-blue-600 transition" />
          </a>
          <a href="#">
            <FaTwitter className="hover:text-sky-500 transition" />
          </a>
          <a href="#">
            <FaInstagram className="hover:text-pink-500 transition" />
          </a>
          <a href="#">
            <FaLinkedin className="hover:text-blue-700 transition" />
          </a>
        </div>
      </div>
    </div>
  );
};

const Section8 = () => {
  return (
    <div className="py-16 text-center bg-gray-50 px-4 sm:px-6">
      <h1 className="text-3xl sm:text-4xl font-extrabold mb-4">Our Trainers</h1>
      <p className="text-gray-600 mb-12 max-w-2xl mx-auto text-sm sm:text-base">
        Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua.
      </p>
      <div className="flex flex-wrap justify-center">
        <TrainerCard image={sec81} name="John Doe" duty="Strength Coach" />
        <TrainerCard image={sec82} name="Jane Smith" duty="Yoga Instructor" />
        <TrainerCard image={sec83} name="Mike Johnson" duty="Cardio Specialist" />
        <TrainerCard image={sec84} name="Sarah Lee" duty="Nutrition Expert" />
      </div>
    </div>
  );
};
export default Section8;
