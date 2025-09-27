
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-light-card dark:bg-dark-card border-t border-gray-200 dark:border-gray-800">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl mb-4 text-gray-900 dark:text-white">
              <span className="font-extrabold">Namma</span>
              <span className="font-light">CCTV</span>
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Leading provider of advanced security and solar energy solutions in Bengaluru. Future-proof technology for homes and businesses.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-4 text-gray-800 dark:text-gray-200">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="hover:text-brand-blue transition-colors">Home</Link></li>
              <li><Link to="/services" className="hover:text-brand-blue transition-colors">Services</Link></li>
              <li><Link to="/products" className="hover:text-brand-blue transition-colors">Products</Link></li>
              <li><Link to="/solutions" className="hover:text-brand-blue transition-colors">Solutions</Link></li>
              <li><Link to="/solar-calculator" className="hover:text-brand-blue transition-colors">Solar Calculator</Link></li>
              <li><Link to="/careers" className="hover:text-brand-blue transition-colors">Careers</Link></li>
              <li><Link to="/contact" className="hover:text-brand-blue transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-4 text-gray-800 dark:text-gray-200">Services</h4>
            <ul className="space-y-2 text-gray-600 dark:text-gray-400">
              <li><Link to="/services" className="hover:text-brand-blue transition-colors">CCTV Systems</Link></li>
              <li><Link to="/services" className="hover:text-brand-blue transition-colors">Fire Alarm Systems</Link></li>
              <li><Link to="/services" className="hover:text-brand-blue transition-colors">Solar Solutions</Link></li>
              <li><Link to="/services" className="hover:text-brand-blue transition-colors">Access Control</Link></li>
              <li><Link to="/services" className="hover:text-brand-blue transition-colors">UPS & Power Backup</Link></li>
              <li><Link to="/services" className="hover:text-brand-blue transition-colors">Home Automation</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-4 text-gray-800 dark:text-gray-200">Contact Info</h4>
            <ul className="space-y-2 text-gray-600 dark:text-gray-400">
              <li>HSR Layout, Bengaluru</li>
              <li>911 316 3618</li>
              <li>sales@nammacctv.com</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-200 dark:border-gray-800 py-4">
        <p className="text-center text-sm text-gray-500">
          &copy; 2023 Namma CCTV. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
