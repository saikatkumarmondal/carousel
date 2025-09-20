import React from "react";

const About = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-6">
      <div className="max-w-3xl text-center">
        {/* Animated heading */}
        <h1 className="text-4xl md:text-6xl font-bold text-indigo-700 mb-6 animate-spin">
          About Us
        </h1>

        {/* Paragraph with fade in delay */}
        <p className="text-gray-700 text-lg leading-relaxed mb-6 animate-fadeIn delay-200">
          Welcome to our Spare Parts Management System! 🚀 This dashboard is
          built with React, Vite, TailwindCSS, and DaisyUI. The goal is to make
          managing parent, child, and grandchild categories of spare parts
          easier for admins.
        </p>

        {/* Button with hover animation */}
        <button className="px-6 py-3 bg-indigo-600 text-white rounded-lg shadow-lg transform transition duration-300 hover:scale-105 hover:bg-indigo-700 animate-fadeIn delay-500">
          Learn More
        </button>
      </div>
    </div>
  );
};

export default About;
