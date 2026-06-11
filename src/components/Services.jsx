import { UserPlus, Activity, Baby, Stethoscope } from 'lucide-react';

const services = [
  {
    title: 'Nursing Staff & Attendants',
    description: 'Highly qualified and compassionate nurses and attendants for complete patient care at home.',
    icon: UserPlus,
    color: 'bg-blue-100 text-brand-blue',
  },
  {
    title: 'Special Physiotherapist',
    description: 'Expert physiotherapists to help you recover mobility and improve your quality of life.',
    icon: Activity,
    color: 'bg-red-100 text-brand-red',
  },
  {
    title: 'Baby-Care Service',
    description: 'Trusted and loving caregivers to assist you with your newborns and toddlers.',
    icon: Baby,
    color: 'bg-purple-100 text-purple-600',
  },
  {
    title: 'Medical Equipments',
    description: 'We provide essential medical equipment delivered directly to your home for convenience.',
    icon: Stethoscope,
    color: 'bg-green-100 text-green-600',
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-brand-red font-semibold tracking-wider uppercase text-sm mb-3">Our Services</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Comprehensive Home Care Solutions</h3>
          <p className="text-lg text-gray-600">
            We understand the importance of specialized care. Our wide range of services ensures that you and your loved ones receive the best possible support right at home.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group hover:-translate-y-2 relative overflow-hidden"
            >
              {/* Hover effect background */}
              <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 shadow-sm ${service.color}`}>
                <service.icon className="w-7 h-7" />
              </div>
              
              <h4 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-brand-blue transition-colors relative z-10">
                {service.title}
              </h4>
              <p className="text-gray-600 leading-relaxed relative z-10">
                {service.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;
