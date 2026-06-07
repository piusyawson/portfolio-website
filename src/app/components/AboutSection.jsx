"use client";

import React, { useState, useTransition } from "react";
import Image from "next/image";
import TabButton from "./TabButton";

const TAB_DATA = [
  {
    title: "Skills",
    id: "skills",
    content: (
      <div className="flex flex-wrap gap-3 mt-4">
        {[
          "React.js",
          "Next.js",
          "JavaScript",
          "Node.js",
          "Tailwind CSS",
          "Git",
        ].map((skill) => (
          <span
            key={skill}
            className="px-4 py-2 rounded-full bg-[#181818] border border-[#33353F] text-sm text-gray-300 hover:border-purple-500 transition"
          >
            {skill}
          </span>
        ))}
      </div>
    ),
  },
  {
    title: "Education",
    id: "education",
    content: (
      <div className="mt-4">
        <h4 className="font-semibold text-lg">
          BSc. Telecommunication Engineering
        </h4>
        <p className="text-gray-400">
          Kwame Nkrumah University of Science and Technology (KNUST)
        </p>
      </div>
    ),
  },
 
];

const AboutSection = () => {
  const [tab, setTab] = useState("skills");
  const [isPending, startTransition] = useTransition();

  const handleTabChange = (id) => {
    startTransition(() => {
      setTab(id);
    });
  };

  return (
    <section
      id="about"
      className="text-white py-20 px-6 lg:px-16"
    >
      <div className="grid md:grid-cols-2 gap-16 items-center">
        {/* Image */}
        <div className="flex justify-center">
          <div className="relative w-70 h-87.5l g:w-[320px] lg:h-100 overflow-hidden rounded-2xl border border-[#33353F] shadow-xl">
            <Image
              src="/images/about-image.jpg"
              alt="About Me"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Content */}
        <div>
          <h2 className="text-4xl lg:text-5xl font-bold mb-3">
            About Me
          </h2>

          <div className="w-20 h-1 bg-purple-500 rounded-full mb-6"></div>

          <p className="text-gray-300 text-lg leading-relaxed">
            I am a passionate Full-Stack Web Developer with experience
            building responsive, scalable, and user-friendly web
            applications using modern technologies such as React,
            Next.js, and  Node.js. I enjoy
            transforming ideas into digital solutions and continuously
            improving my skills through learning and collaboration.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 mt-8">
            <div>
              <h3 className="text-3xl font-bold text-purple-500">2+</h3>
              <p className="text-gray-400 text-sm">Projects</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-purple-500">2+</h3>
              <p className="text-gray-400 text-sm">Years Learning</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-purple-500">100%</h3>
              <p className="text-gray-400 text-sm">Commitment</p>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-8 mt-10 border-b border-[#33353F] pb-3">
            <TabButton
              selectTab={() => handleTabChange("skills")}
              active={tab === "skills"}
            >
              Skills
            </TabButton>

            <TabButton
              selectTab={() => handleTabChange("education")}
              active={tab === "education"}
            >
              Education
            </TabButton>

            <TabButton
              selectTab={() => handleTabChange("certifications")}
              active={tab === "certifications"}
            >
              Certifications
            </TabButton>
          </div>

          {/* Tab Content */}
          <div className="mt-6">
            {TAB_DATA.find((t) => t.id === tab)?.content}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;