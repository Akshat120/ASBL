import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { projectService } from '../services/projectService';
import type { Project } from '../data/projects';
import { MapPinIcon, ArrowLeftIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

export const ProjectDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProject = async () => {
      if (!id) return;
      
      setLoading(true);
      try {
        const data = await projectService.getProjectById(id);
        if (data) {
          setProject(data);
        } else {
          setError('Project not found');
        }
      } catch (err) {
        setError('Failed to load project details');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProject();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-secondary"></div>
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="container mx-auto px-6 py-24 text-center">
        <h2 className="text-3xl font-serif text-primary mb-4">Project Not Found</h2>
        <p className="text-gray-600 mb-8">{error || "The project you're looking for doesn't exist."}</p>
        <Link 
          to="/projects"
          className="inline-flex items-center text-secondary hover:text-primary font-bold uppercase tracking-widest text-sm"
        >
          <ArrowLeftIcon className="h-4 w-4 mr-2" />
          Back to Projects
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative h-[60vh] min-h-[400px]">
        <img 
          src={project.image} 
          alt={project.name} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 flex items-center">
          <div className="container mx-auto px-6 text-white">
            <span className="inline-block px-4 py-2 bg-secondary text-white text-xs font-bold tracking-widest uppercase mb-4">
              {project.status}
            </span>
            <h1 className="text-5xl md:text-7xl font-serif font-medium mb-6">{project.name}</h1>
            <div className="flex items-center text-lg font-light tracking-wide">
              <MapPinIcon className="h-6 w-6 mr-2 text-secondary" />
              {project.location}
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-12">
            <div>
              <h2 className="text-3xl font-serif text-primary mb-6">About the Project</h2>
              <p className="text-gray-600 leading-relaxed text-lg font-light">
                {project.description}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-gray-50 p-8 border border-gray-100 rounded-sm">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-2">Unit Configuration</h3>
                <p className="text-2xl font-serif text-primary">{project.units}</p>
              </div>
              <div>
                <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-2">Size Range</h3>
                <p className="text-2xl font-serif text-primary">{project.area}</p>
              </div>
              <div>
                <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-2">Price Range</h3>
                <p className="text-2xl font-serif text-primary">{project.priceRange}</p>
              </div>
              <div>
                <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-2">Status</h3>
                <p className="text-2xl font-serif text-primary">{project.status}</p>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-serif text-primary mb-6">Highlights</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {['Premium Location', 'World-class Amenities', '24/7 Security', 'Vastu Compliant', 'Green Building', 'Modern Architecture'].map((highlight, index) => (
                  <div key={index} className="flex items-center text-gray-700">
                    <CheckCircleIcon className="h-5 w-5 text-secondary mr-3" />
                    <span className="font-light">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar / Contact Form Placeholder */}
          <div className="lg:col-span-1">
            <div className="bg-primary text-white p-8 sticky top-24 rounded-sm">
              <h3 className="text-2xl font-serif mb-6">Interested?</h3>
              <p className="text-gray-300 mb-8 font-light">
                Schedule a site visit or request a brochure for {project.name}.
              </p>
              <button className="w-full bg-secondary hover:bg-white hover:text-primary text-white transition-colors px-8 py-4 font-bold uppercase tracking-widest text-sm mb-4">
                Book Site Visit
              </button>
              <button className="w-full border border-white/20 hover:bg-white/10 text-white transition-colors px-8 py-4 font-bold uppercase tracking-widest text-sm">
                Download Brochure
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

