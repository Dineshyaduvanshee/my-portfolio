import React from "react";
import { FaLinkedin, FaFacebook, FaInstagram, FaGithub, FaTwitter } from "react-icons/fa";

const Footer = () => {
  const socialLinks = [
    { icon: <FaLinkedin />, link: "https://www.linkedin.com/in/dinesh-yadav-1696791b7/" },
    { icon: <FaFacebook />, link: "https://www.facebook.com/dineshyaduvanshee.yaduvanshee" },
    { icon: <FaInstagram />, link: "https://www.instagram.com/dineshyaduvanshee/" },
    { icon: <FaGithub />, link: "https://github.com/Dineshyaduvanshee" },
    { icon: <FaTwitter />, link: "https://x.com/DineshY90906179?t=FxkeYfzSfeIvAjaFL_EXYg&s=09" }, // X
  ];

  return (
    <footer className="bg-gray-900 text-white py-6 mt-8">
      <div className="container mx-auto flex justify-center gap-6">
        {socialLinks.map((item, index) => (
          <a
            key={index}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-2xl hover:text-yellow-400 transition-colors"
          >
            {item.icon}
          </a>
        ))}
      </div>
      <p className="text-center text-sm text-gray-400 mt-4">
        &copy; {new Date().getFullYear()} Dinesh Kumar Yadav. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
