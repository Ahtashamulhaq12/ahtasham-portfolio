"use client";
import { FaInstagram, FaLinkedin } from "react-icons/fa";

import { TypeAnimation } from "react-type-animation";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="min-h-screen bg-gradient-to-b from-black via-[#0a0a0a] to-black text-white flex flex-col items-center justify-center text-center px-6 relative overflow-hidden">

      {/* Glow effect */}
      <div className="absolute w-96 h-96 bg-blue-500/20 blur-3xl rounded-full"></div>

      {/* Profile Image */}
      <div className="relative z-10 mb-6">
  <Image
    src="/profile.jpg"
    alt="Profile"
    width={240}
    height={240}

    className="rounded-full border-4 border-blue-500 shadow-lg"
  />
  <div className="absolute inset-0 rounded-full bg-blue-500/20 blur-xl"></div>
</div>

      <h1 className="text-5xl md:text-7xl font-bold mb-4 z-10">
        Ahtasham Ul Haq
      </h1>

      <TypeAnimation
        sequence={[
          "BSCS Student",
          2000,
          "Cybersecurity Enthusiast",
          2000,
          "Full Stack Developer",
          2000,
        ]}
        wrapper="span"
        speed={50}
        repeat={Infinity}
        className="text-lg md:text-2xl text-blue-400 z-10"
      />
      <div className="flex gap-6 mt-6 z-10">
  <a
    href="https://instagram.com/_voidxahtasham"
    target="_blank"
    className="text-2xl hover:text-pink-500 transition transform hover:scale-110"
  >
    <FaInstagram />
  </a>

  <a
    href="https://linkedin.com/in/ahtasham-ul-haq-b9185537a"
    target="_blank"
    className="text-2xl hover:text-blue-500 transition transform hover:scale-110"
  >
    <FaLinkedin />
  </a>
</div>


    </section>
    
  );
  
}
