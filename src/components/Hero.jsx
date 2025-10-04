import React from "react";
import HeroImage from "../assets/Dinesh_19_kb.jpg"; // ✅ Import image for Vite

const Hero = () => {
  return (
    <section className="bg-gray-900 text-white py-20 px-6" id="hero">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
        {/* Left Content */}
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Hi, I'm <span className="text-yellow-400">Dinesh Yadav</span>
          </h1>
          <p className="text-gray-300 text-lg mb-6">
            A passionate React Developer building modern, responsive web apps
            with Tailwind CSS and JavaScript.
          </p>
          <div className="flex justify-center md:justify-start gap-4 flex-wrap">
            <a
              href="#projects"
              className="bg-yellow-400 text-gray-900 font-semibold px-6 py-3 rounded-lg shadow-md hover:bg-yellow-300 transition"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="border border-yellow-400 text-yellow-400 px-6 py-3 rounded-lg hover:bg-yellow-400 hover:text-gray-900 transition"
            >
              Contact Me
            </a>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex-1">
          <img
            src={HeroImage} // ✅ Use imported image
            alt="Dinesh Hero"
            className="w-full rounded-2xl shadow-lg hover:scale-105 transition-transform duration-500"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
