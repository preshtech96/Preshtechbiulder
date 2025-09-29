import React, { useState } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import sec101 from '../src/assets/sec101.jpg';
import sect102 from '../src/assets/sect102.jpg';
import sec103 from '../src/assets/sec103.jpg';

const posts = [
  { id: 1, title: "Contrary to country belief", desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Veniam iure laudantium fuga aut adipisci provident.", date: "Jan 12, 2025", name: "John Doe", img: sec101 },
  { id: 2, title: "Fitness Secrets Revealed", desc: "Porro tenetur officia ut, hic facilis aspernatur obcaecati reprehenderit odio.", date: "Feb 08, 2025", name: "Sarah Lee", img: sect102 },
  { id: 3, title: "Healthy Lifestyle Hacks", desc: "Molestiae, pariatur. Ipsam expedita reiciendis aliquam optio vero!", date: "Mar 05, 2025", name: "Mike Johnson", img: sec103 },
  { id: 4, title: "Cardio vs Strength Training", desc: "Eum consequuntur inventore rerum molestiae, impedit quaerat magni ullam.", date: "Apr 19, 2025", name: "Jane Smith", img: sec103 },
  { id: 5, title: "Best Yoga Practices", desc: "Provident animi delectus dolore ex doloremque illum sit pariatur.", date: "May 01, 2025", name: "Emily Clark", img: sect102 },
  { id: 6, title: "Nutrition Myths Busted", desc: "Explicabo facere maiores numquam laboriosam quasi mollitia nobis at.", date: "Jun 10, 2025", name: "Chris Evans", img: sec101 },
];

const Section10 = () => {
  const [startIndex, setStartIndex] = useState(0);
  const visibleCount = 3; 
  const handlePrev = () => {
    setStartIndex(prev => (prev === 0 ? posts.length - visibleCount : prev - 1));
  };
  const handleNext = () => {
    setStartIndex(prev => (prev + visibleCount >= posts.length ? 0 : prev + 1));
  };

  return (
    <div className="py-12 bg-gray-50 text-center px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold mb-8">Latest News</h1>
      <p className="mb-10 max-w-3xl mx-auto text-gray-600">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum neque ex similique modi sit corporis,
        magnam beatae nisi blanditiis voluptatibus facilis iure obcaecati ratione quo porro iste inventore a temporibus!
      </p>
      <div className="relative max-w-7xl mx-auto flex items-center justify-center">
        <button
          onClick={handlePrev}
          className="hidden md:flex absolute left-0 bg-orange-500 text-white p-3 rounded-full hover:bg-orange-600 cursor-pointer z-10"
        >
          <FaArrowLeft />
        </button>
        <div className="flex flex-col md:flex-row md:space-x-6 items-center">
          {posts
            .slice(startIndex, startIndex + visibleCount)
            .map(post => (
              <div
                key={post.id}
                className="bg-white p-6 rounded-xl shadow-md w-72 md:w-80 flex-shrink-0 cursor-pointer hover:shadow-lg transition flex flex-col mb-6 md:mb-0"
              >
                <img
                  src={post.img}
                  alt={post.title}
                  className="rounded-lg mb-4 w-full h-48 md:h-56 object-cover"
                />
                <div className="text-left mb-3 flex-grow">
                  <h1 className="text-xl font-bold">{post.title}</h1>
                  <p className="text-gray-600 text-sm md:text-base">{post.desc}</p>
                </div>
                <div className="flex justify-between items-center text-sm text-gray-500">
                  <span>{post.name}</span>
                  <span>{post.date}</span>
                </div>
                <button className="mt-4 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition w-full">
                  Read More
                </button>
              </div>
            ))}
        </div>
        <button
          onClick={handleNext}
          className="hidden md:flex absolute right-0 bg-orange-500 text-white p-3 rounded-full hover:bg-orange-600 cursor-pointer z-10"
        >
          <FaArrowRight />
        </button>
      </div>
    </div>
  );
};
export default Section10;
