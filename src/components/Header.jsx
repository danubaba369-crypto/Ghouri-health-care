import { HeartPulse, Menu } from 'lucide-react';
import { useState } from 'react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed w-full top-0 z-50 glass transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center cursor-pointer">
            <HeartPulse className="h-10 w-10 text-brand-red mr-2" />
            <div className="flex flex-col">
              <span className="font-bold text-2xl text-brand-blue leading-none">GHOURI</span>
              <span className="text-sm text-brand-red font-medium leading-tight">Health Services</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8 items-center">
            <a href="#home" className="text-gray-700 hover:text-brand-blue font-medium transition-colors">Home</a>
            <a href="#services" className="text-gray-700 hover:text-brand-blue font-medium transition-colors">Services</a>
            <a href="#about" className="text-gray-700 hover:text-brand-blue font-medium transition-colors">About</a>
            <a href="#contact" className="text-gray-700 hover:text-brand-blue font-medium transition-colors">Contact</a>
            
            <a href="tel:03415231400" className="bg-brand-blue hover:bg-blue-800 text-white px-6 py-2.5 rounded-full font-semibold transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
              Call Now
            </a>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-brand-blue focus:outline-none"
            >
              <Menu className="h-7 w-7" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-xl">
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
            <a href="#home" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-brand-blue hover:bg-gray-50 rounded-md">Home</a>
            <a href="#services" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-brand-blue hover:bg-gray-50 rounded-md">Services</a>
            <a href="#about" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-brand-blue hover:bg-gray-50 rounded-md">About</a>
            <a href="#contact" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-brand-blue hover:bg-gray-50 rounded-md">Contact</a>
            <a href="tel:03415231400" className="block px-3 py-2 mt-4 text-center text-base font-medium text-white bg-brand-blue rounded-md">Call Now: 0341 5231400</a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
