import React, { useState } from "react";
import { MdMenu, MdClose } from "react-icons/md";
import { NavbarMenu } from "../mockData/data"; // adjust path if needed
import HeroImage from "../assets/Dinesh_19_kb.jpg"; // ✅ Import image for Vite
const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-gray-900 text-white shadow-md fixed w-full z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center text-2xl font-bold cursor-pointer">
          <img
            src={HeroImage}
            alt="Dinesh Logo"
            className="ml-2 h-12 w-12 rounded-full border-2 border-yellow-400"
            
          />
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8">
          {NavbarMenu.map((item) => (
            <a
              key={item.id}
              href={item.link}
              className="hover:text-yellow-400 transition-colors"
            >
              {item.title}
            </a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setOpen(!open)}>
            {open ? <MdClose size={26} /> : <MdMenu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {open && (
        <div className="md:hidden bg-gray-800 flex flex-col items-center gap-4 py-4">
          {NavbarMenu.map((item) => (
            <a
              key={item.id}
              href={item.link}
              onClick={() => setOpen(false)}
              className="hover:text-yellow-400 transition-colors"
            >
              {item.title}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
