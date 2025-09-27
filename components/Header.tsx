import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { MenuIcon, CloseIcon } from './icons';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services' },
  { name: 'Products', path: '/products' },
  { name: 'Solutions', path: '/solutions' },
  { name: 'Solar Calculator', path: '/solar-calculator' },
  { name: 'Careers', path: '/careers' },
  { name: 'Contact', path: '/contact' },
];

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-light-bg/80 dark:bg-dark-bg/80 backdrop-blur-md' : 'bg-transparent'} bg-black `}>
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl text-gray-900 dark:text-white">
          <span className="font-extrabold">Namma</span>
          <span className="font-light">CCTV</span>
        </Link>
        <div className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) => 
                `transition-colors ${
                  isActive
                    ? 'font-semibold text-gray-900 dark:text-white'
                    : 'text-gray-600 dark:text-gray-300 hover:text-brand-blue dark:hover:text-brand-blue'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>
        <div className="lg:hidden flex items-center">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2">
                {isMenuOpen ? <CloseIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
        </div>
      </nav>
      {isMenuOpen && (
          <div className="lg:hidden bg-light-card dark:bg-dark-card absolute w-full shadow-lg">
              <div className="flex flex-col items-center py-4">
                  {navLinks.map((link) => (
                      <NavLink
                          key={link.name}
                          to={link.path}
                          onClick={() => setIsMenuOpen(false)}
                          className={({ isActive }) => 
                            `py-3 text-lg transition-colors ${
                              isActive
                                ? 'font-semibold text-gray-900 dark:text-white'
                                : 'text-gray-600 dark:text-gray-300 hover:text-brand-blue dark:hover:text-brand-blue'
                            }`
                          }
                      >
                          {link.name}
                      </NavLink>
                  ))}
              </div>
          </div>
      )}
    </header>
  );
};

export default Header;