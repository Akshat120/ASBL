import React, { useState, useEffect } from 'react';
import { ProjectCard } from './ProjectCard';
import { projectService } from '../services/projectService';
import type { Project } from '../data/projects';

export const ProjectList: React.FC = () => {
  const [filter, setFilter] = useState<string>('All');
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const data = await projectService.getAllProjects();
      setProjects(data);
      setError(null);
    } catch (err) {
      setError('Failed to load projects. Please check your connection.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.status === filter);

  const statuses = ['All', 'Under Construction', 'Ready to Move', 'Pre-Launch'];

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px] bg-accent">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-secondary"></div>
      </div>
    );
  }

  return (
    <section className="py-24 bg-accent">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-secondary font-bold tracking-[0.2em] uppercase text-sm block mb-4">Curated Collection</span>
          <h2 className="text-4xl md:text-5xl font-serif font-medium text-primary mb-6">Featured Residences</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-4 font-light leading-relaxed">
            Discover our portfolio of premium residential communities designed for the modern lifestyle.
          </p>
          
          {error && (
            <div className="text-red-600 bg-red-50 p-4 rounded-sm inline-block mt-4 border border-red-100">
              {error}
            </div>
          )}
        </div>

        <div className="flex flex-wrap justify-center gap-6 mb-16">
          {statuses.map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-8 py-3 text-xs font-bold tracking-widest uppercase transition-all duration-300 border ${
                filter === status
                  ? 'bg-primary text-white border-primary shadow-lg'
                  : 'bg-transparent text-gray-500 border-gray-300 hover:border-secondary hover:text-secondary'
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          !error && (
            <div className="text-center py-24 text-gray-500 font-serif text-xl italic">
              No projects found matching your criteria.
            </div>
          )
        )}
      </div>
    </section>
  );
};
