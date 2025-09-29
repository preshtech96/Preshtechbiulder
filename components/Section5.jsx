import React from "react";
import CountUp from "react-countup";
import sec5bg from "../src/assets/sec5bg.jpg"; 

const Section5 = () => {
  return (
    <div
      className="w-full bg-cover bg-center bg-fixed text-white py-16 sm:py-20"
      style={{ backgroundImage: `url(${sec5bg})` }}
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10 text-center">
        <div>
          <h1 className="text-4xl sm:text-5xl md:text-5xl font-extrabold text-orange-400">
            <CountUp start={0} end={3122} duration={3} />
          </h1>
          <p className="mt-2 text-base sm:text-lg md:text-lg font-medium">Students</p>
        </div>
        <div>
          <h1 className="text-4xl sm:text-5xl md:text-5xl font-extrabold text-orange-400">
            <CountUp start={0} end={426} duration={3} />
          </h1>
          <p className="mt-2 text-base sm:text-lg md:text-lg font-medium">Teachers</p>
        </div>
        <div>
          <h1 className="text-4xl sm:text-5xl md:text-5xl font-extrabold text-orange-400">
            <CountUp start={0} end={3129} duration={3} />
          </h1>
          <p className="mt-2 text-base sm:text-lg md:text-lg font-medium">Classrooms</p>
        </div>
        <div>
          <h1 className="text-4xl sm:text-5xl md:text-5xl font-extrabold text-orange-400">
            <CountUp start={0} end={212} duration={3} />
          </h1>
          <p className="mt-2 text-base sm:text-lg md:text-lg font-medium">School Buses</p>
        </div>
      </div>
    </div>
  );
};

export default Section5;
