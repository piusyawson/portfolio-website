"use client";

import React from "react";
import Image from "next/image";
import { TypeAnimation } from "react-type-animation";

const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center py-12">
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-8 w-full">
        {/* Left Side */}
        <div className="col-span-7 place-self-center text-center sm:text-left">
          <h1 className="text-white mb-4 text-4xl sm:text-5xl lg:text-6xl lg:leading-tight font-extrabold">
            <span className="block text-transparent bg-clip-text bg-linear-to-br from-purple-400 to-pink-600">
              Hello, I'm
            </span>

            <TypeAnimation
              sequence={[
                "Pius Yawson",
                1500,
                "Frontend Developer",
                1500,
                "Web Developer",
                1500,
                "UI/UX Enthusiast",
                1500,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />
          </h1>

          <p className="text-gray-300 text-base lg:text-lg mb-8 max-w-xl leading-relaxed">
            I'm a passionate Frontend Developer focused on creating
            modern, responsive, and user-friendly web applications.
            I enjoy transforming ideas into clean, functional, and
            engaging digital experiences.
          </p>

          <div className="flex flex-wrap gap-4 justify-center sm:justify-start">
            {/* Hire Me */}
            <a
              href="#contact"
              className="px-6 py-3 rounded-full bg-linear-to-r from-blue-500 via-purple-500 to-pink-500 text-white font-medium transition-all duration-300 hover:scale-105"
            >
              Hire Me
            </a>

            {/* Download CV */}
            <a
              href="/Pius_Yawson_CV.pdf"
              download
              className="px-1 py-1 rounded-full bg-linear-to-br from-blue-500 via-purple-500 to-pink-500"
            >
              <span className="block bg-[#121212] hover:bg-slate-800 text-white rounded-full px-6 py-2 transition-all duration-300">
                Download CV
              </span>
            </a>
          </div>
        </div>

        {/* Right Side */}
        <div className="col-span-5 place-self-center">
          <div className="relative rounded-full bg-[#181818] w-65 h-65 lg:w-[320px] lg:h-80 overflow-hidden border border-[#33353F] shadow-xl">
            <Image
              src="/images/pius-image.jpg"
              alt="Pius Yawson"
              fill
              priority
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;