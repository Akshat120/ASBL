import React from 'react';
import { Link } from 'react-router-dom';
import { ProjectList } from '../components/ProjectList';

export const Home: React.FC = () => {
  return (
    <>
      {/* Hero Section */}
      <div className="relative h-screen min-h-[600px] bg-gray-900">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="Luxury Interior" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/60" />
        </div>
        
        {/* Content */}
        <div className="relative z-10 container mx-auto px-6 h-full flex flex-col justify-center items-center text-center text-white">
          <span className="inline-block mb-6 text-sm md:text-base tracking-[0.3em] uppercase font-light border-b border-secondary pb-2">
            Redefining Luxury Living
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-8 leading-tight">
            Elevate Your <br />
            <span className="text-secondary italic">Lifestyle</span>
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto text-gray-200 mb-12 font-light leading-relaxed">
            Discover a world where architectural excellence meets unparalleled comfort. 
            Welcome to ASBL, where we craft homes for the extraordinary.
          </p>
          <div className="flex flex-col sm:flex-row gap-6">
            <Link 
              to="/projects"
              className="bg-secondary text-white px-10 py-4 font-bold text-sm tracking-widest uppercase hover:bg-white hover:text-primary transition-all duration-300"
            >
              View Collection
            </Link>
            <Link 
              to="/contact"
              className="border border-white text-white px-10 py-4 font-bold text-sm tracking-widest uppercase hover:bg-white hover:text-primary transition-all duration-300"
            >
              Contact Us
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce hidden md:block">
          <svg className="w-6 h-6 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>

      {/* Introduction Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-secondary opacity-50"></div>
              <img 
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                alt="Architecture Detail" 
                className="w-full h-[500px] object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-secondary opacity-50"></div>
            </div>
            <div>
              <h2 className="text-sm font-bold text-secondary tracking-[0.2em] uppercase mb-4">Our Philosophy</h2>
              <h3 className="text-4xl md:text-5xl font-serif font-medium text-primary mb-8 leading-tight">
                Crafting Landmarks,<br />Creating Legacies.
              </h3>
              <p className="text-gray-600 mb-6 font-light leading-relaxed text-lg">
                At ASBL, we don't just build structures; we curate experiences. Each of our projects is a testament to our unwavering commitment to quality, innovation, and design excellence.
              </p>
              <p className="text-gray-600 mb-10 font-light leading-relaxed text-lg">
                From the grandest architectural gestures to the smallest interior details, every element is thoughtfully considered to provide a living environment that is both sophisticated and welcoming.
              </p>
              <Link 
                to="/about"
                className="inline-flex items-center text-primary font-bold text-sm tracking-widest uppercase border-b border-primary pb-1 hover:text-secondary hover:border-secondary transition-colors"
              >
                Read Our Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ProjectList />
      
      {/* Stats Section - Redesigned */}
      <section className="py-24 bg-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center divide-x divide-white/10">
            <div className="p-4">
              <div className="text-5xl md:text-6xl font-serif font-medium text-secondary mb-4">15+</div>
              <div className="text-sm tracking-widest uppercase text-gray-400">Years of Excellence</div>
            </div>
            <div className="p-4">
              <div className="text-5xl md:text-6xl font-serif font-medium text-secondary mb-4">5M+</div>
              <div className="text-sm tracking-widest uppercase text-gray-400">Sq. Ft. Delivered</div>
            </div>
            <div className="p-4">
              <div className="text-5xl md:text-6xl font-serif font-medium text-secondary mb-4">2K+</div>
              <div className="text-sm tracking-widest uppercase text-gray-400">Happy Families</div>
            </div>
            <div className="p-4">
              <div className="text-5xl md:text-6xl font-serif font-medium text-secondary mb-4">6+</div>
              <div className="text-sm tracking-widest uppercase text-gray-400">Iconic Projects</div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us - Redesigned */}
      <section className="py-24 bg-accent">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <span className="text-secondary font-bold tracking-[0.2em] uppercase text-sm block mb-4">The ASBL Advantage</span>
            <h2 className="text-4xl md:text-5xl font-serif font-medium text-primary">Excellence is in the Details</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                title: "Prime Locations",
                desc: "Strategically selected addresses that offer connectivity, convenience, and appreciation.",
                icon: (
                  <svg className="w-8 h-8 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                )
              },
              {
                title: "Premium Quality",
                desc: "Superior construction standards and high-end finishes that stand the test of time.",
                icon: (
                  <svg className="w-8 h-8 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                )
              },
              {
                title: "Transparent Dealings",
                desc: "A commitment to honesty and integrity in every transaction and interaction.",
                icon: (
                  <svg className="w-8 h-8 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                )
              }
            ].map((item, index) => (
              <div key={index} className="bg-white p-10 border border-gray-100 hover:shadow-2xl transition-all duration-500 group">
                <div className="w-16 h-16 bg-primary/5 rounded-full flex items-center justify-center mb-8 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  {item.icon}
                </div>
                <h3 className="text-xl font-serif font-bold text-primary mb-4">{item.title}</h3>
                <p className="text-gray-600 font-light leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="Luxury Home" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/80" />
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center text-white">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Begin Your Journey</h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-10 font-light">
            Experience the distinction of ASBL living. Contact our sales concierge for a private viewing.
          </p>
          <Link 
            to="/contact"
            className="inline-block bg-secondary text-white px-12 py-4 font-bold text-sm tracking-widest uppercase hover:bg-white hover:text-primary transition-all duration-300"
          >
            Schedule a Visit
          </Link>
        </div>
      </section>
    </>
  );
};
