import React from 'react';
import { ProjectList } from '../components/ProjectList';

export const Projects: React.FC = () => {
  return (
    <>
      {/* Page Header */}
      <div className="relative h-[60vh] min-h-[400px] flex items-center justify-center text-white overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="Projects Header" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/60 mix-blend-multiply" />
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <span className="text-secondary font-bold tracking-[0.2em] uppercase text-sm block mb-4">Our Portfolio</span>
          <h1 className="text-5xl md:text-7xl font-serif font-medium mb-6">Exceptional Living Spaces</h1>
          <p className="text-lg text-gray-200 max-w-2xl mx-auto font-light leading-relaxed">
            Explore our portfolio of premium residential communities crafted for modern luxury living.
          </p>
        </div>
      </div>

      {/* Projects Grid */}
      <ProjectList />

      {/* Features Banner */}
      <section className="py-24 bg-white border-b border-gray-100">
        <div className="container mx-auto px-6">
          <div className="bg-primary text-white p-12 md:p-20 relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
            <div className="relative z-10 grid md:grid-cols-4 gap-12 text-center divide-y md:divide-y-0 md:divide-x divide-white/10">
              <div className="p-4">
                <div className="text-4xl font-serif mb-2">RERA</div>
                <div className="text-secondary text-xs tracking-widest uppercase">Approved Projects</div>
              </div>
              <div className="p-4">
                <div className="text-4xl font-serif mb-2">24/7</div>
                <div className="text-secondary text-xs tracking-widest uppercase">Security & Support</div>
              </div>
              <div className="p-4">
                <div className="text-4xl font-serif mb-2">100%</div>
                <div className="text-secondary text-xs tracking-widest uppercase">Vastu Compliant</div>
              </div>
              <div className="p-4">
                <div className="text-4xl font-serif mb-2">Green</div>
                <div className="text-secondary text-xs tracking-widest uppercase">Certified Buildings</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Types */}
      <section className="py-24 bg-accent">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-secondary font-bold tracking-[0.2em] uppercase text-sm block mb-4">Configuration</span>
            <h2 className="text-4xl md:text-5xl font-serif font-medium text-primary mb-4">Tailored to Your Needs</h2>
            <p className="text-gray-600 max-w-2xl mx-auto font-light">
              From cozy 2BHKs to sprawling penthouses, we have something for every lifestyle.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                title: "2 BHK Residences",
                desc: "Perfect starter homes with modern amenities, ranging from 1,100 - 1,400 sq.ft.",
                price: "Starting ₹55L onwards",
                img: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              },
              {
                title: "3 BHK Residences",
                desc: "Spacious family homes with premium finishes, ranging from 1,600 - 2,200 sq.ft.",
                price: "Starting ₹85L onwards",
                img: "https://images.unsplash.com/photo-1502005229766-5283522612f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              },
              {
                title: "4 BHK & Penthouses",
                desc: "Ultra-luxury living spaces with exclusive amenities, ranging from 2,800+ sq.ft.",
                price: "Starting ₹1.8Cr onwards",
                img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              }
            ].map((item, index) => (
              <div key={index} className="bg-white group hover:shadow-2xl transition-shadow duration-500">
                <div className="h-64 overflow-hidden relative">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors z-10"></div>
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 z-20 text-white">
                    <h3 className="text-2xl font-serif font-medium">{item.title}</h3>
                  </div>
                </div>
                <div className="p-8 border-x border-b border-gray-100">
                  <p className="text-gray-600 mb-6 font-light leading-relaxed">
                    {item.desc}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-primary font-serif font-medium text-lg">{item.price}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
