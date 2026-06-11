import { ShieldCheck, Clock, PhoneCall, HeartPulse } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-gradient-to-br from-blue-50 to-white">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-brand-blue/5 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-brand-red/5 blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          
          {/* Content */}
          <div className="w-full lg:w-1/2 text-center lg:text-left">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-brand-blue font-medium text-sm mb-6">
              <span className="flex h-2 w-2 rounded-full bg-brand-red mr-2"></span>
              24/7 Professional Home Care in Pakistan
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Compassionate Care <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-blue-500">Right at Your Home</span>
            </h1>
            
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0">
              We provide reliable home care services all across Pakistan. From highly qualified nursing staff to special physiotherapists and medical equipment, your health is our priority.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a href="#services" className="px-8 py-4 bg-brand-blue text-white rounded-full font-semibold shadow-lg hover:shadow-xl hover:bg-blue-800 transition-all transform hover:-translate-y-1">
                Explore Services
              </a>
              <a href="tel:03415231400" className="px-8 py-4 bg-white text-brand-blue border-2 border-brand-blue rounded-full font-semibold shadow-md hover:bg-blue-50 transition-all flex items-center justify-center gap-2">
                <PhoneCall className="w-5 h-5" />
                Contact Us
              </a>
            </div>

            <div className="mt-10 flex items-center justify-center lg:justify-start gap-6 text-gray-500">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-brand-red" />
                <span className="text-sm font-medium">Certified Staff</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-brand-red" />
                <span className="text-sm font-medium">24 Hours Service</span>
              </div>
            </div>
          </div>

          {/* Image/Visuals */}
          <div className="w-full lg:w-1/2 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3] group animate-float">
              {/* Using a placeholder gradient since we don't have local images, but it will look premium */}
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-blue to-blue-400 opacity-90 mix-blend-multiply"></div>
              <img 
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Nurse caring for elderly patient" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent"></div>
              
              {/* Badge overlay */}
              <div className="absolute bottom-6 left-6 right-6 glass rounded-xl p-4 flex items-center gap-4">
                <div className="bg-brand-red text-white p-3 rounded-lg">
                  <HeartPulse className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg">Trusted Care</h3>
                  <p className="text-blue-100 text-sm">Professional services for your loved ones</p>
                </div>
              </div>
            </div>
            
            {/* Decorative circle */}
            <div className="absolute -z-10 top-1/2 -right-10 transform -translate-y-1/2 w-64 h-64 border-[20px] border-blue-50 rounded-full"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
