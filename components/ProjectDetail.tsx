import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { projectsData } from '../data/projectsData';
import { ArrowRightIcon } from './icons/ArrowRightIcon';

const ProjectDetail: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const project = projectsData.find(p => p.id === Number(projectId));

  if (!project) {
    return (
      <div className="pt-32 pb-20 text-center min-h-screen flex flex-col justify-center items-center">
        <h1 className="text-4xl font-bold text-white">Project Not Found</h1>
        <p className="text-gray-400 mt-4">The project you are looking for does not exist.</p>
        <Link to="/" className="mt-8 inline-flex items-center text-[#00f0ff] hover:text-cyan-400 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-20 bg-[#060714]">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="relative rounded-lg overflow-hidden h-64 md:h-96 mb-12">
          <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
          <div className="absolute bottom-0 left-0 p-6 md:p-12">
            <h1 className="text-4xl md:text-6xl font-bold text-white">{project.title}</h1>
          </div>
        </div>
        
        <div className="max-w-4xl mx-auto">
          {/* Back Link */}
          <div className="mb-12">
              <Link to="/#projects" className="inline-flex items-center text-gray-400 hover:text-[#00f0ff] transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  Back to All Projects
              </Link>
          </div>

          {/* Project Details */}
          <div className="space-y-12">
            <div className="p-8 bg-gray-900/50 border border-gray-800 rounded-lg">
              <h2 className="text-3xl font-bold text-white mb-4">Project Overview</h2>
              <p className="text-gray-300 leading-relaxed">{project.overview}</p>
            </div>

            <div className="p-8 bg-gray-900/50 border border-gray-800 rounded-lg">
              <h2 className="text-3xl font-bold text-white mb-4">The Challenge</h2>
              <p className="text-gray-300 leading-relaxed">{project.challenge}</p>
            </div>
            
            <div className="p-8 bg-gray-900/50 border border-gray-800 rounded-lg">
              <h2 className="text-3xl font-bold text-white mb-4">Our Solution</h2>
              <p className="text-gray-300 leading-relaxed">{project.solution}</p>
            </div>

            <div className="p-8 bg-gray-900/50 border border-gray-800 rounded-lg">
              <h2 className="text-3xl font-bold text-white mb-4">Results & Impact</h2>
              <ul className="space-y-3">
                {project.results.map((result, index) => (
                  <li key={index} className="flex items-start">
                    <ArrowRightIcon className="h-5 w-5 text-[#00f0ff] mr-3 mt-1 flex-shrink-0" />
                    <span className="text-gray-300">{result}</span>
                  </li>
                ))}
              </ul>
            </div>

             <div className="p-8 bg-gray-900/50 border border-gray-800 rounded-lg">
              <h2 className="text-3xl font-bold text-white mb-4">Technologies Used</h2>
              <div className="flex flex-wrap gap-3">
                {project.technologies.map((tech, index) => (
                  <span key={index} className="bg-gray-800 text-[#00f0ff] text-sm font-medium px-3 py-1 rounded-full">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
