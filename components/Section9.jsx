import React, { useState } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import sec91 from "../src/assets/sec91.png";
import sec92 from "../src/assets/sec92.png";

const trainers = [
  {
    image: sec91,
    name: "Mikel",
    duty: "Exercise Instructor",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam esse tempora iure expedita modi corrupti voluptatibus.",
  },
  {
    image: sec92,
    name: "Sarah Lee",
    duty: "Yoga Trainer",
    desc: "Distinctio aliquid amet sunt itaque laboriosam dolorem odit necessitatibus eveniet.",
  },
  {
    image: sec91,
    name: "John Doe",
    duty: "Cardio Specialist",
    desc: "Ex distinctio aliquid amet sunt itaque laboriosam dolorem odit necessitatibus eveniet.",
  },
];

const Section9 = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? trainers.length - 1 : prev - 1));
  };
  const handleNext = () => {
    setActiveIndex((prev) => (prev === trainers.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="relative flex flex-col items-center py-12 bg-gray-50 px-4 sm:px-6">
      <h1 className="text-3xl sm:text-4xl font-bold mb-8">Meet Our Trainers</h1>
      <div className="relative flex items-center justify-center w-full max-w-5xl overflow-hidden">
        <button
          onClick={handlePrev}
          className="absolute left-2 sm:left-4 bg-orange-500 cursor-pointer text-white p-2 sm:p-3 rounded-full hover:bg-orange-600 transition z-10"
        >
          <FaArrowLeft className="text-sm sm:text-base" />
        </button>
        <div className="flex space-x-4 sm:space-x-6 transition-transform duration-500">
          {trainers.map((trainer, index) => (
            <div
              key={index}
              className={`flex-shrink-0 w-60 sm:w-72 p-4 sm:p-6 rounded-2xl shadow-lg text-center bg-white transition-all duration-500 ${
                index === activeIndex ? "opacity-100 scale-105" : "opacity-40 scale-95"
              }`}
            >
              <img
                src={trainer.image}
                alt={trainer.name}
                className="w-full h-48 sm:h-56 object-cover rounded-lg mb-4"
              />
              <h2 className="text-lg sm:text-xl font-bold">{trainer.name}</h2>
              <h3 className="text-gray-500 mb-2 text-sm sm:text-base">{trainer.duty}</h3>
              {index === activeIndex && (
                <p className="text-gray-600 text-xs sm:text-sm">{trainer.desc}</p>
              )}
            </div>
          ))}
        </div>
        <button
          onClick={handleNext}
          className="absolute right-2 sm:right-4 bg-orange-500 cursor-pointer text-white p-2 sm:p-3 rounded-full hover:bg-orange-600 transition z-10"
        >
          <FaArrowRight className="text-sm sm:text-base" />
        </button>
      </div>
    </div>
  );
};
export default Section9;
