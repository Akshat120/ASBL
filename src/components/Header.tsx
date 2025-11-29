import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BuildingOffice2Icon, Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';

export const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Projects', path: '/projects' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled 
          ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-3 group">
          <BuildingOffice2Icon className={`h-8 w-8 transition-colors duration-300 ${scrolled ? 'text-primary' : 'text-white'}`} />
          <span className={`text-2xl font-serif font-bold tracking-wide transition-colors duration-300 ${scrolled ? 'text-primary' : 'text-white'}`}>
            ASBL
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:block">
          <ul className="flex space-x-10">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className={`text-sm font-medium tracking-widest uppercase transition-all duration-300 relative group ${
                    scrolled ? 'text-gray-800 hover:text-secondary' : 'text-white/90 hover:text-white'
                  }`}
                >
                  {link.name}
                  <span className={`absolute -bottom-2 left-0 w-0 h-0.5 bg-secondary transition-all duration-300 group-hover:w-full ${isActive(link.path) ? 'w-full' : ''}`} />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className={`md:hidden p-2 transition-colors ${scrolled ? 'text-gray-800' : 'text-white'}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? (
            <XMarkIcon className="h-6 w-6" />
          ) : (
            <Bars3Icon className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      <div className={`fixed inset-0 bg-primary/95 backdrop-blur-xl transform transition-transform duration-500 md:hidden z-40 ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full justify-center items-center space-y-8">
            <button 
              className="absolute top-6 right-6 text-white/80 hover:text-white"
              onClick={() => setIsMenuOpen(false)}
            >
               <XMarkIcon className="h-8 w-8" />
            </button>
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className="text-2xl font-serif text-white hover:text-secondary transition-colors tracking-wide"
              >
                {link.name}
              </Link>
            ))}
        </div>
      </div>
    </header>
  );
};
