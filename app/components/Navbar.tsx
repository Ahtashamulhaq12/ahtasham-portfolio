"use client";

import { FaInstagram, FaLinkedin } from "react-icons/fa";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-black/80 backdrop-blur-md text-white px-8 py-4 flex justify-between items-center z-50">
      
      <h1 className="font-bold text-lg">AUH Portfolio</h1>

      <div className="flex items-center gap-6">

        <div className="space-x-6 hidden md:block">
          <a href="#about" className="hover:text-gray-400">About</a>
          <a href="#projects" className="hover:text-gray-400">Projects</a>
          <a href="/certificates" className="hover:text-gray-400">Certificates</a>
        </div>

        {/* Social Icons */}
        <div className="flex gap-4 text-lg">
          <a
            href="https://instagram.com/_voidxahtasham"
            target="_blank"
            className="hover:text-pink-500 transition"
          >
            <FaInstagram />
          </a>

          <a
            href="https://linkedin.com/in/ahtasham-ul-haq-b9185537a"
            target="_blank"
            className="hover:text-blue-500 transition"
          >
            <FaLinkedin />
          </a>
        </div>

      </div>

    </nav>
  );
}
