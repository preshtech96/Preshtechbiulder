import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { Link } from "react-scroll";
import preshtech from "../src/assets/preshtech.png";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        <div className="flex flex-col items-start">
          <div className="flex items-center gap-3 mb-4">
            <img src={preshtech} alt="Preshtech Logo" className="w-12 h-12 object-contain" />
            <h1 className="text-2xl font-bold text-white">Preshtech</h1>
          </div>
          <p className="text-gray-400 text-sm">
            Building modern and responsive web applications to help businesses grow and succeed.
          </p>
        </div>
        <div>
          <h2 className="text-xl font-semibold text-white mb-4">Quick Links</h2>
          <ul className="space-y-2">
            <li>
              <Link to="Section1" smooth={true} duration={600} className="cursor-pointer hover:text-orange-500 transition">
                Home
              </Link>
            </li>
            <li>
              <Link to="Section2" smooth={true} duration={600} className="cursor-pointer hover:text-orange-500 transition">
                About
              </Link>
            </li>
            <li>
              <Link to="Section3" smooth={true} duration={600} className="cursor-pointer hover:text-orange-500 transition">
                Services
              </Link>
            </li>
            <li>
              <Link to="Section6" smooth={true} duration={600} className="cursor-pointer hover:text-orange-500 transition">
                Schedule
              </Link>
            </li>
            <li>
              <Link to="Section11" smooth={true} duration={600} className="cursor-pointer hover:text-orange-500 transition">
                Contact
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="text-xl font-semibold text-white mb-4">Contact</h2>
          <ul className="space-y-2 text-sm">
            <li>📍 123 Street, Lagos, Nigeria</li>
            <li>📧 info@mywebsite.com</li>
            <li>📞 +234 123 456 7890</li>
          </ul>
        </div>
        <div>
          <h2 className="text-xl font-semibold text-white mb-4">Follow Us</h2>
          <div className="flex gap-4 mt-2 flex-wrap">
            <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-orange-500 transition">
              <FaFacebookF />
            </a>
            <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-orange-500 transition">
              <FaTwitter />
            </a>
            <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-orange-500 transition">
              <FaInstagram />
            </a>
            <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-orange-500 transition">
              <FaLinkedinIn />
            </a>
          </div>
        </div>
      </div>
      <div className="mt-10 border-t border-gray-700 pt-6 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Preshtech. All rights reserved.
      </div>
    </footer>
  );
};
export default Footer;
