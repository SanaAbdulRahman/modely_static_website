
import React from 'react';
import { NavLink } from 'react-router-dom';
import { Linkedin, Instagram, MessageSquare } from 'lucide-react';

const Footer: React.FC = () => {
  const socialLinks = [
    { icon: <MessageSquare />, href: 'https://wa.me/+1234567890', name: 'WhatsApp' },
    { icon: <Instagram />, href: '#', name: 'Instagram' },
    { icon: <Linkedin />, href: '#', name: 'LinkedIn' },
  ];

  return (
    <footer className="bg-brand-secondary text-brand-text-secondary mt-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div>
            <h3 className="text-lg font-semibold text-brand-text mb-4">Modely Co.</h3>
            <p className="text-sm">Crafting worlds in miniature. Precision, passion, and perfection in every model we create.</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-brand-text mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><NavLink to="/" className="hover:text-brand-accent transition-colors">Home</NavLink></li>
              <li><NavLink to="/products" className="hover:text-brand-accent transition-colors">Products</NavLink></li>
              <li><NavLink to="/enquiry" className="hover:text-brand-accent transition-colors">Enquiry</NavLink></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-brand-text mb-4">Connect With Us</h3>
            <div className="flex justify-center md:justify-start space-x-4">
              {socialLinks.map((link, index) => (
                <a key={index} href={link.href} aria-label={link.name} target="_blank" rel="noopener noreferrer" className="hover:text-brand-accent transition-colors">
                  {link.icon}
                </a>
              ))}
            </div>
             <p className="text-sm mt-4">contact@modely.co</p>
             <p className="text-sm">+1 (234) 567-890</p>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-700 pt-4 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Modely Co. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
