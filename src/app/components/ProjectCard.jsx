import React from "react";
import { CodeBracketIcon, EyeIcon } from "@heroicons/react/24/outline";
import Link from "next/link";

const ProjectCard = ({
  imgUrl,
  title,
  description,
  gitUrl,
  previewUrl,
  tags = [],
}) => {
  return (
    <div className="group overflow-hidden rounded-2xl bg-[#181818] border border-[#2A2A2A] hover:border-purple-500/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
      
      {/* Project Image */}
      <div className="relative h-56 md:h-64 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
          style={{
            backgroundImage: `url(${imgUrl})`,
          }}
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/70 transition-all duration-500 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100">
          
          {/* GitHub Button */}
          <Link
            href={gitUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="h-14 w-14 rounded-full border-2 border-white/40 flex items-center justify-center hover:border-white hover:bg-white/10 transition-all duration-300"
          >
            <CodeBracketIcon className="h-7 w-7 text-white" />
          </Link>

          {/* Live Demo Button */}
          <Link
            href={previewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="h-14 w-14 rounded-full border-2 border-white/40 flex items-center justify-center hover:border-white hover:bg-white/10 transition-all duration-300"
          >
            <EyeIcon className="h-7 w-7 text-white" />
          </Link>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-3">
          {title}
        </h3>

        <p className="text-gray-400 leading-relaxed mb-5">
          {description}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-xs font-medium rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;