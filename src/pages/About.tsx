import React from 'react';
import { Link } from 'react-router-dom';

export const About: React.FC = () => {
  return (
    <>
      {/* Page Header */}
      <div className="relative h-[60vh] min-h-[400px] flex items-center justify-center text-white overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="About Header" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/70 mix-blend-multiply" />
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <span className="text-secondary font-bold tracking-[0.2em] uppercase text-sm block mb-4">Who We Are</span>
          <h1 className="text-5xl md:text-7xl font-serif font-medium mb-6">Building Legacies</h1>
          <p className="text-lg text-gray-200 max-w-2xl mx-auto font-light leading-relaxed">
            Building dreams, creating communities, and shaping the future of luxury living in Hyderabad.
          </p>
        </div>
      </div>

      {/* Story Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <span className="text-secondary font-bold tracking-[0.2em] uppercase text-sm block mb-4">
                Our Story
              </span>
              <h2 className="text-4xl md:text-5xl font-serif font-medium text-primary mb-8 leading-tight">
                A Legacy of Excellence Since 2008
              </h2>
              <p className="text-gray-600 text-lg mb-6 font-light leading-relaxed">
                ASBL was founded with a singular vision: to create living spaces that transcend the ordinary. 
                What began as a small team of passionate architects and developers has grown into one of 
                Hyderabad's most trusted names in premium real estate.
              </p>
              <p className="text-gray-600 text-lg mb-10 font-light leading-relaxed">
                Over the past 15 years, we have delivered more than 5 million square feet of residential 
                excellence, touching the lives of over 2,000 families who now call our projects home.
              </p>
              <div className="flex flex-wrap gap-12 border-t border-gray-100 pt-8">
                <div>
                  <div className="text-5xl font-serif text-secondary mb-2">15+</div>
                  <div className="text-gray-500 text-xs tracking-widest uppercase">Years</div>
                </div>
                <div>
                  <div className="text-5xl font-serif text-secondary mb-2">50+</div>
                  <div className="text-gray-500 text-xs tracking-widest uppercase">Projects</div>
                </div>
                <div>
                  <div className="text-5xl font-serif text-secondary mb-2">100+</div>
                  <div className="text-gray-500 text-xs tracking-widest uppercase">Experts</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent z-0"></div>
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-secondary/10 z-0"></div>
              <img 
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Modern Building"
                className="relative z-10 w-full h-[600px] object-cover shadow-2xl grayscale hover:grayscale-0 transition-all duration-1000"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-accent">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-primary text-white p-12 md:p-16 relative overflow-hidden group hover:-translate-y-2 transition-transform duration-500">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl transition-all duration-700 group-hover:bg-white/10" />
              <div className="relative z-10">
                <h3 className="text-3xl font-serif font-medium mb-6">Our Mission</h3>
                <p className="text-gray-300 text-lg font-light leading-relaxed">
                  To revolutionize the real estate industry by creating sustainable, innovative, and 
                  affordable luxury homes that enhance the quality of life for our residents while 
                  maintaining the highest standards of integrity and transparency.
                </p>
              </div>
            </div>
            <div className="bg-white text-primary p-12 md:p-16 border border-gray-200 relative overflow-hidden group hover:-translate-y-2 transition-transform duration-500 hover:shadow-xl">
              <div className="relative z-10">
                <h3 className="text-3xl font-serif font-medium mb-6">Our Vision</h3>
                <p className="text-gray-600 text-lg font-light leading-relaxed">
                  To be the most admired real estate company in India, recognized for our commitment 
                  to excellence, innovation in design, and unwavering dedication to customer 
                  satisfaction and community development.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <span className="text-secondary font-bold tracking-[0.2em] uppercase text-sm block mb-4">Principles</span>
            <h2 className="text-4xl md:text-5xl font-serif font-medium text-primary">Our Core Values</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { 
                title: 'Integrity', 
                desc: 'We believe in complete transparency and honesty in all our dealings.',
              },
              { 
                title: 'Innovation', 
                desc: 'We constantly push boundaries to bring you cutting-edge designs and technology.',
              },
              { 
                title: 'Excellence', 
                desc: 'We never compromise on quality, from foundation to finishing touches.',
              },
              { 
                title: 'Sustainability', 
                desc: 'We build with the future in mind, incorporating green practices in all projects.',
              },
            ].map((value) => (
              <div key={value.title} className="text-center group">
                <div className="w-16 h-16 border border-secondary rounded-full flex items-center justify-center mx-auto mb-8 group-hover:bg-secondary group-hover:text-white transition-colors duration-300">
                  <span className="font-serif text-2xl font-bold">{value.title[0]}</span>
                </div>
                <h3 className="text-xl font-serif font-bold text-primary mb-4">{value.title}</h3>
                <p className="text-gray-600 font-light leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-24 bg-accent">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <span className="text-secondary font-bold tracking-[0.2em] uppercase text-sm block mb-4">Leadership</span>
            <h2 className="text-4xl md:text-5xl font-serif font-medium text-primary">Meet the Visionaries</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-10 max-w-5xl mx-auto">
            {[
              { name: 'Ajitesh Korupolu', role: 'Founder & CEO', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
              { name: 'Priya Sharma', role: 'Chief Operating Officer', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
              { name: 'Rahul Menon', role: 'Chief Architect', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
            ].map((member) => (
              <div key={member.name} className="group bg-white p-4 hover:shadow-xl transition-shadow duration-300">
                <div className="relative mb-6 overflow-hidden">
                  <img 
                    src={member.image}
                    alt={member.name}
                    className="w-full h-80 object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                </div>
                <div className="text-center pb-4">
                  <h3 className="text-xl font-serif font-bold text-primary mb-1">{member.name}</h3>
                  <p className="text-secondary text-xs tracking-widest uppercase">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 relative">
        <div className="absolute inset-0">
          <img 
             src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
             alt="CTA Background"
             className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/80" />
        </div>
        <div className="container mx-auto px-6 text-center relative z-10 text-white">
          <h2 className="text-4xl md:text-6xl font-serif font-medium mb-8">Join the ASBL Family</h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-12 font-light">
            Experience the difference of living in an ASBL home. Let's build your dream together.
          </p>
          <Link 
            to="/contact"
            className="bg-white text-primary hover:bg-secondary hover:text-white px-12 py-4 text-sm font-bold tracking-widest uppercase transition-all duration-300"
          >
            Get In Touch
          </Link>
        </div>
      </section>
    </>
  );
};
