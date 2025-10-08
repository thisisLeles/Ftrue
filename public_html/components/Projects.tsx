
import React from 'react';
import { Link } from 'react-router-dom';
import { projectsData } from '../data/projectsData';
import type { Project } from '../types';

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => {
  return (
    <Link
      to={`/project/${project.id}`}
      aria-label={`Learn more about ${project.title}`}
      className={`relative block rounded-lg overflow-hidden group transform transition-all duration-500 hover:scale-105 hover:z-10 shadow-lg ${project.wide ? 'lg:col-span-2' : ''}`}
    >
      <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
      <div className="absolute bottom-0 left-0 p-6 w-full">
        <h3 className="text-2xl font-bold text-white mb-2 transition-colors duration-300 group-hover:text-[#00f0ff]">{project.title}</h3>
        <div className="transform transition-all duration-500 ease-in-out opacity-0 group-hover:opacity-100 max-h-0 group-hover:max-h-40">
          <p className="text-gray-300 mb-4 text-sm">{project.description}</p>
          <span className="text-[#00f0ff] font-semibold inline-flex items-center">
            Read More
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
};


const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-20 bg-[#0a0b1e]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Achievements To Celebrate</h2>
          <p className="text-gray-400 mt-2">Featuring Our Best Projects</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 auto-rows-[350px]">
          {projectsData.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;