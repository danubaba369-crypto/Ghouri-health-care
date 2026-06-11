import { HeartPulse, MapPin, PhoneCall } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-brand-dark text-gray-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-6">
              <HeartPulse className="h-8 w-8 text-brand-red mr-2" />
              <div className="flex flex-col">
                <span className="font-bold text-xl text-white leading-none">GHOURI</span>
                <span className="text-xs text-brand-red font-medium leading-tight">Health Services</span>
              </div>
            </div>
            <p className="text-sm text-gray-400 mb-6">
              Reliable and professional home care services across all of Pakistan. Your health and comfort are our top priorities.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.instagram.com/ghourihealthservices" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-brand-red hover:text-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-instagram"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase text-sm tracking-wider">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="hover:text-brand-red transition-colors text-sm">Home</a></li>
              <li><a href="#services" className="hover:text-brand-red transition-colors text-sm">Our Services</a></li>
              <li><a href="#about" className="hover:text-brand-red transition-colors text-sm">About Us</a></li>
              <li><a href="#contact" className="hover:text-brand-red transition-colors text-sm">Contact Us</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase text-sm tracking-wider">Services</h4>
            <ul className="space-y-3">
              <li className="text-sm">Nursing Staffs & Attendants</li>
              <li className="text-sm">Physiotherapist</li>
              <li className="text-sm">Baby-Care</li>
              <li className="text-sm">Medical Equipments</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase text-sm tracking-wider">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <PhoneCall className="w-5 h-5 text-brand-red mr-3 mt-0.5" />
                <div>
                  <p className="text-white font-medium">WhatsApp / Call</p>
                  <a href="tel:03415231400" className="text-sm text-gray-400 hover:text-white">0341 5231400</a>
                </div>
              </li>
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-brand-red mr-3 mt-0.5" />
                <div>
                  <p className="text-white font-medium">Location</p>
                  <p className="text-sm text-gray-400">Services all across Pakistan</p>
                </div>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-gray-800 pt-8 mt-8 text-center sm:flex sm:justify-between sm:text-left">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} Ghouri Health Services. All rights reserved.
          </p>
          <p className="text-sm text-gray-500 mt-2 sm:mt-0">
            Designed for Care.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
