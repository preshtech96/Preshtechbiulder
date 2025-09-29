import React from "react";

const Section6 = () => {
  return (
    <div className="w-full bg-gray-50 py-16 px-4 sm:px-6">
      <div className="text-center mb-12">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
          Class <span className="text-orange-500">Schedule</span>
        </h1>
        <p className="text-gray-600 mt-2 text-sm sm:text-base">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit sed do eiusmod.
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mb-10">
        {[
          { day: "Day - 1", date: "21st Jan 2026" },
          { day: "Day - 2", date: "22nd Jan 2026" },
          { day: "Day - 3", date: "23rd Jan 2026" },
          { day: "Day - 4", date: "24th Jan 2026" },
          { day: "Day - 5", date: "25th Jan 2026" },
        ].map((item, idx) => (
          <div
            key={idx}
            className="flex flex-col items-center px-4 sm:px-6 py-3 border-2 border-orange-500 rounded-xl hover:bg-orange-500 hover:text-white cursor-pointer transition"
          >
            <h1 className="font-bold text-sm sm:text-base">{item.day}</h1>
            <h3 className="text-xs sm:text-sm">{item.date}</h3>
          </div>
        ))}
      </div>
      <div className="overflow-x-auto">
        <div className="min-w-[600px] max-w-full mx-auto bg-white shadow-md rounded-xl overflow-hidden">
          <div className="grid grid-cols-5 bg-orange-500 text-white font-bold py-3 px-4 text-center text-xs sm:text-sm">
            <h1>#</h1>
            <h1>Topic</h1>
            <h1>Speaker(s)</h1>
            <h1>Time</h1>
            <h1>Venue</h1>
          </div>
          {[
            {
              id: "01",
              topic: "What is UX Design",
              speaker: "Carolyn Stanley",
              time: "10:30 AM - 01:30 PM",
              venue: "Hard Rock Hotel",
            },
            {
              id: "02",
              topic: "Introduction to UI",
              speaker: "Michael Smith",
              time: "02:00 PM - 04:00 PM",
              venue: "Hilton Grand",
            },
            {
              id: "03",
              topic: "Design Thinking",
              speaker: "Samantha Ray",
              time: "04:30 PM - 06:00 PM",
              venue: "Palm Resort",
            },
            {
              id: "04",
              topic: "Future of UX",
              speaker: "Daniel Johnson",
              time: "06:30 PM - 08:00 PM",
              venue: "Sunset Hall",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="grid grid-cols-5 text-center py-3 px-4 border-b text-xs sm:text-sm hover:bg-orange-50 transition"
            >
              <h1 className="font-semibold">{item.id}</h1>
              <h1>{item.topic}</h1>
              <h1>{item.speaker}</h1>
              <h1>{item.time}</h1>
              <h1>{item.venue}</h1>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Section6;
