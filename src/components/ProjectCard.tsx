import React from 'react';
import { Link } from 'react-router-dom';
import type { Project } from '../data/projects';
import { MapPinIcon } from '@heroicons/react/24/outline';

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <div className="group bg-white rounded-sm overflow-hidden hover:shadow-2xl transition-all duration-500 flex flex-col h-full border border-gray-100">
      <Link to={`/projects/${project.id}`} className="relative h-80 overflow-hidden block">
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500 z-10" />
        <img 
          src={project.image} 
          alt={project.name} 
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
        />
        <div className="absolute top-6 right-6 z-20">
          <span className="bg-white/95 backdrop-blur px-4 py-2 text-xs font-bold tracking-widest uppercase text-primary">
            {project.status}
          </span>
        </div>
      </Link>
      
      <div className="p-8 flex-grow flex flex-col relative">
        <div className="mb-6">
          <Link to={`/projects/${project.id}`}>
            <h3 className="text-2xl font-serif font-bold text-primary mb-2 group-hover:text-secondary transition-colors duration-300">
              {project.name}
            </h3>
          </Link>
          <div className="flex items-center text-gray-500 text-sm font-light tracking-wide">
            <MapPinIcon className="h-4 w-4 mr-2 text-secondary" />
            {project.location}
          </div>
        </div>
        
        <p className="text-gray-600 mb-8 flex-grow line-clamp-3 font-light leading-relaxed">
          {project.description}
        </p>
        
        <div className="border-t border-gray-100 pt-6 mt-auto">
          <div className="flex justify-between items-end">
            <div>
              <div className="text-xs text-gray-400 uppercase tracking-widest mb-1">Starting From</div>
              <div className="text-xl font-serif font-medium text-primary">{project.priceRange}</div>
            </div>
            <Link 
              to={`/projects/${project.id}`}
              className="text-sm font-bold uppercase tracking-widest text-secondary hover:text-primary transition-colors border-b border-secondary hover:border-primary pb-1"
            >
              View Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
