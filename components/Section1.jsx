import React from "react";
import buildbg from "../src/assets/buildbg.jpg";

const Section1 = () => {
  return (
    <div
      className="h-screen bg-fixed w-full text-white px-4 sm:px-6 lg:px-20 flex items-center bg-cover bg-center"
      style={{ backgroundImage: `url(${buildbg})` }}
    >
      <div className="space-y-4 sm:space-y-6 max-w-2xl">
        <h3 className="font-semibold text-2xl sm:text-3xl md:text-4xl">Keep Your Body</h3>
        <h1 className="font-extrabold text-4xl sm:text-5xl md:text-6xl leading-tight">
          Be Fresh With Us.
        </h1>
        <p className="font-bold text-sm sm:text-base md:text-lg text-gray-100">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Consectetur earum exercitationem accusantium placeat iure, laboriosam cumque libero sed ipsum. Aliquam quod eum, deleniti facere tempora corporis quidem quo incidunt odio.
        </p>
        <button className="w-full sm:w-auto border-2 border-orange-500 font-semibold cursor-pointer rounded-2xl px-4 py-2 text-white hover:bg-orange-500 hover:text-white transition">
          JOIN WITH US
        </button>
      </div>
    </div>
  );
};
export default Section1;
