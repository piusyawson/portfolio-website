"use client";

import React, { useState } from "react";
import ProjectCard from "./ProjectCard";
import ProjectTag from "./ProjectTag";

const projectsData = [
  {
    id: 1,
    title: "Portfolio Website",
    description:
      "A modern portfolio website built with Next.js, React, and Tailwind CSS to showcase projects and skills.",
    image: "/projects/portfolio-image.png",
    tag: ["All", "Web"],
    gitUrl: "https://github.com/piusyawson/portfolio-website",
    previewUrl: "https://resilient-bubblegum-93f055.netlify.app",
  },
  {
    id: 2,
    title: "Restaurant Website",
    description:
      "Responsive restaurant website featuring menu browsing, reservations, and modern UI design.",
    image: "/projects/restaurant-image.png",
    tag: ["All", "Web"],
    gitUrl: "https://github.com/piusyawson/food-restaurant",
    previewUrl:"https://food-resta.netlify.app/",
  },
];

const ProjectSection = () => {
  const [tag, setTag] = useState("All");

  const filteredProjects = projectsData.filter((project) =>
    project.tag.includes(tag)
  );

  return (
    <section
      id="projects"
      className="py-20 px-6 lg:px-16"
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl lg:text-5xl font-bold text-white">
            My Projects
          </h2>

          <div className="w-24 h-1 bg-purple-500 mx-auto rounded-full mt-4"></div>

          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            A collection of projects showcasing my experience in
            full-stack web development, responsive design, and
            modern application development.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex justify-center flex-wrap gap-4 mb-12">
          <ProjectTag
            onClick={setTag}
            name="All"
            isSelected={tag === "All"}
          />

          <ProjectTag
            onClick={setTag}
            name="Web"
            isSelected={tag === "Web"}
          />

         
        </div>

        {/* Projects Grid */}
        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              description={project.description}
              imgUrl={project.image}
              gitUrl={project.gitUrl}
              previewUrl={project.previewUrl}
              tags={project.tag.filter((tag) => tag !== "All")}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectSection;