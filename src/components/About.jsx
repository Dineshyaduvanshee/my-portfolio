import React from "react";
import HeroImage from "../assets/Dinesh_19_kb.jpg"; // ✅ Import image for Vite
const About = () => {
  return (
    <section id="about" className="bg-gray-100 text-gray-800 py-20 px-6">
      <div className="container mx-auto flex flex-col md:flex-row items-center gap-10">
        
        {/* Left Image */}
        <div className="flex-1">
          <img
            src={HeroImage}
            alt="About"
            className="rounded-2xl shadow-lg hover:scale-105 transition duration-500"
          />
        </div>

        {/* Right Content */}
        <div className="flex-1">
          <h2 className="text-4xl font-bold mb-4 border-l-4 border-yellow-400 pl-4">
            About Me
          </h2>
          <p className="text-lg text-gray-600 mb-6">
            I’m a passionate <span className="font-semibold">React Developer</span> with a strong focus on creating
            dynamic and user-friendly web applications using modern technologies like 
            <span className="text-gray-900 font-semibold"> Tailwind CSS</span>, 
            <span className="text-gray-900 font-semibold"> React JS</span>, and 
            <span className="text-gray-900 font-semibold"> Firebase</span>.
          </p>
          <p className="text-gray-600 mb-6">
            I love building interactive UIs, improving performance, and delivering responsive designs that look great on every device.
          </p>
          <a
            href="#contact"
            className="inline-block bg-yellow-400 text-gray-900 font-semibold px-6 py-3 rounded-lg shadow-md hover:bg-yellow-300 transition"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;
