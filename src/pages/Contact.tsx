import React, { useState } from 'react';
import { MapPinIcon, PhoneIcon, EnvelopeIcon, ClockIcon } from '@heroicons/react/24/outline';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    project: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setFormData({ name: '', email: '', phone: '', project: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <>
      {/* Page Header */}
      <div className="relative h-[50vh] min-h-[400px] flex items-center justify-center text-white overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="Contact Header" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/60 mix-blend-multiply" />
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <span className="text-secondary font-bold tracking-[0.2em] uppercase text-sm block mb-4">Connect With Us</span>
          <h1 className="text-5xl md:text-7xl font-serif font-medium mb-6">Get In Touch</h1>
          <p className="text-lg text-gray-200 max-w-2xl mx-auto font-light leading-relaxed">
            We are here to assist you in your journey to finding the perfect home.
          </p>
        </div>
      </div>

      {/* Contact Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-16">
            {/* Contact Info */}
            <div className="lg:col-span-1">
              <h2 className="text-3xl font-serif font-medium text-primary mb-10">Contact Information</h2>
              
              <div className="space-y-10">
                <div className="group">
                  <div className="flex items-center gap-3 text-secondary mb-2">
                    <MapPinIcon className="w-5 h-5" />
                    <span className="text-xs font-bold tracking-widest uppercase">Head Office</span>
                  </div>
                  <p className="text-gray-600 font-light leading-relaxed pl-8">
                    ASBL House, Road No. 12<br />
                    Banjara Hills, Hyderabad<br />
                    Telangana - 500034
                  </p>
                </div>

                <div className="group">
                  <div className="flex items-center gap-3 text-secondary mb-2">
                    <PhoneIcon className="w-5 h-5" />
                    <span className="text-xs font-bold tracking-widest uppercase">Phone</span>
                  </div>
                  <div className="pl-8 space-y-1 font-light">
                    <a href="tel:+914040404040" className="block text-gray-600 hover:text-primary transition-colors">
                      +91 40 4040 4040
                    </a>
                    <a href="tel:+919876543210" className="block text-gray-600 hover:text-primary transition-colors">
                      +91 98765 43210
                    </a>
                  </div>
                </div>

                <div className="group">
                  <div className="flex items-center gap-3 text-secondary mb-2">
                    <EnvelopeIcon className="w-5 h-5" />
                    <span className="text-xs font-bold tracking-widest uppercase">Email</span>
                  </div>
                  <div className="pl-8 space-y-1 font-light">
                    <a href="mailto:info@asbl.in" className="block text-gray-600 hover:text-primary transition-colors">
                      info@asbl.in
                    </a>
                    <a href="mailto:sales@asbl.in" className="block text-gray-600 hover:text-primary transition-colors">
                      sales@asbl.in
                    </a>
                  </div>
                </div>

                <div className="group">
                  <div className="flex items-center gap-3 text-secondary mb-2">
                    <ClockIcon className="w-5 h-5" />
                    <span className="text-xs font-bold tracking-widest uppercase">Business Hours</span>
                  </div>
                  <p className="text-gray-600 font-light leading-relaxed pl-8">
                    Mon - Sat: 9:00 AM - 7:00 PM<br />
                    Sunday: 10:00 AM - 4:00 PM
                  </p>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-12 pt-12 border-t border-gray-100">
                <h3 className="text-sm font-bold tracking-widest uppercase text-primary mb-6">Follow Us</h3>
                <div className="flex gap-6">
                  {['facebook', 'twitter', 'instagram', 'linkedin'].map((social) => (
                    <a 
                      key={social}
                      href={`https://${social}.com`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-secondary transition-colors"
                    >
                       <span className="sr-only">{social}</span>
                      {social === 'facebook' && (
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M18.77 7.46H14.5v-1.9c0-.9.6-1.1 1-1.1h3V.5h-4.33C10.24.5 9.5 3.44 9.5 5.32v2.15h-3v4h3v12h5v-12h3.85l.42-4z"/>
                        </svg>
                      )}
                      {social === 'twitter' && (
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                        </svg>
                      )}
                      {social === 'instagram' && (
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                        </svg>
                      )}
                      {social === 'linkedin' && (
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                        </svg>
                      )}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-accent rounded-sm p-8 md:p-12 relative">
                <h2 className="text-2xl font-serif font-medium text-primary mb-2">Send Us a Message</h2>
                <p className="text-gray-600 mb-8 font-light">Fill out the form below and we'll get back to you.</p>

                {submitted && (
                  <div className="mb-6 p-4 bg-green-50 border border-green-200 text-green-700 flex items-center gap-3 text-sm">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Thank you! Your message has been sent successfully.
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="group">
                      <label htmlFor="name" className="block text-xs font-bold tracking-widest uppercase text-gray-500 mb-2 group-focus-within:text-secondary transition-colors">Full Name</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full bg-transparent border-b border-gray-300 py-3 focus:outline-none focus:border-secondary transition-colors text-gray-800"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="group">
                      <label htmlFor="email" className="block text-xs font-bold tracking-widest uppercase text-gray-500 mb-2 group-focus-within:text-secondary transition-colors">Email Address</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full bg-transparent border-b border-gray-300 py-3 focus:outline-none focus:border-secondary transition-colors text-gray-800"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="group">
                      <label htmlFor="phone" className="block text-xs font-bold tracking-widest uppercase text-gray-500 mb-2 group-focus-within:text-secondary transition-colors">Phone Number</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full bg-transparent border-b border-gray-300 py-3 focus:outline-none focus:border-secondary transition-colors text-gray-800"
                        placeholder="+91 98765 43210"
                      />
                    </div>
                    <div className="group">
                      <label htmlFor="project" className="block text-xs font-bold tracking-widest uppercase text-gray-500 mb-2 group-focus-within:text-secondary transition-colors">Interested In</label>
                      <select
                        id="project"
                        name="project"
                        value={formData.project}
                        onChange={handleChange}
                        className="w-full bg-transparent border-b border-gray-300 py-3 focus:outline-none focus:border-secondary transition-colors text-gray-800"
                      >
                        <option value="">Select a project</option>
                        <option value="spire">ASBL Spire</option>
                        <option value="springs">ASBL Springs</option>
                        <option value="lakefront">ASBL Lakefront</option>
                        <option value="spectra">ASBL Spectra</option>
                        <option value="other">Other / General Inquiry</option>
                      </select>
                    </div>
                  </div>

                  <div className="group">
                    <label htmlFor="message" className="block text-xs font-bold tracking-widest uppercase text-gray-500 mb-2 group-focus-within:text-secondary transition-colors">Your Message</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={4}
                      className="w-full bg-transparent border-b border-gray-300 py-3 focus:outline-none focus:border-secondary transition-colors text-gray-800 resize-none"
                      placeholder="Tell us how we can help you..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="bg-primary text-white hover:bg-secondary px-10 py-4 text-sm font-bold tracking-widest uppercase transition-all duration-300 shadow-lg hover:shadow-xl"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-96 w-full relative grayscale hover:grayscale-0 transition-all duration-700">
        <div className="absolute inset-0 bg-gray-200 flex items-center justify-center">
             {/* In a real app, this would be a Google Map iframe */}
             <div className="text-center text-gray-500">
                <MapPinIcon className="w-12 h-12 mx-auto mb-4 text-secondary" />
                <p className="uppercase tracking-widest text-sm">Map View Loading...</p>
             </div>
        </div>
      </section>
    </>
  );
};
