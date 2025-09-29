import React, { useState } from "react";
import preshtech from "../src/assets/preshtech.png";
import { FaBars, FaTimes } from "react-icons/fa"; 

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);
  const links = [
    { label: "HOME", id: "Section1" },
    { label: "ABOUT", id: "Section2" },
    { label: "SERVICES", id: "Section3" },
    { label: "SCHEDULE", id: "Section6" },
    { label: "TEAM", id: "Section7" },
    { label: "BLOGS", id: "Section10" },
    { label: "CONTACT", id: "Section11" },
  ];

  return (
    <nav className="bg-white text-black px-6 py-4 fixed w-full top-0 left-0 shadow-md z-50">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <img src={preshtech} alt="Logo" className="w-10 h-10 rounded-full" />
          <h1 className="text-xl font-bold">Preshtech</h1>
        </div>
        <div className="hidden md:flex gap-6 font-medium">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="hover:text-orange-400 transition"
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className="md:hidden cursor-pointer text-xl" onClick={toggleMenu}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden mt-4 flex flex-col gap-4 text-center bg-white shadow-md p-4 rounded-md">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="hover:text-orange-400 transition text-lg"
              onClick={() => setIsOpen(false)} 
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Nav;
