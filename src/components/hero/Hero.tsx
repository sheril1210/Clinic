import React from 'react';
import { Calendar, Phone, ShieldCheck, Award, Leaf } from 'lucide-react';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image 
          src="/images/clinic_environment.png" 
          alt="Clinic Environment" 
          fill
          className="object-cover"
          priority
        />
        {/* Overlay to ensure text readability */}
        <div className="absolute inset-0 bg-white/80 md:bg-white/60 backdrop-blur-[2px]"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-transparent"></div>
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10 pt-24 pb-16">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Content Area */}
          <div className="w-full lg:w-2/3 flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-healthcare-100 text-healthcare-700 font-medium text-sm mb-6 opacity-0 animate-fade-in-up shadow-sm border border-healthcare-200" style={{ animationDelay: '0.1s' }}>
              <Leaf size={16} />
              <span>Holistic Healing Center</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-gray-900 leading-tight mb-6 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              Restore Your Body's Natural <span className="text-healthcare-600">Balance & Vitality</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-800 mb-8 opacity-0 animate-fade-in-up max-w-xl font-medium" style={{ animationDelay: '0.3s' }}>
              Experience effective, natural pain relief and holistic wellness through traditional acupuncture techniques tailored to your unique needs.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto opacity-0 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              <a href="https://wa.me/919841373697?text=Hi%20I%20would%20like%20to%20book%20an%20appointment" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-healthcare-600 hover:bg-healthcare-700 text-white px-8 py-4 rounded-xl font-semibold transition-all shadow-lg hover:shadow-xl hover:-translate-y-1">
                <Calendar size={20} />
                Book Appointment
              </a>
              <a href="tel:+919841373697" className="flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-healthcare-700 border border-healthcare-200 px-8 py-4 rounded-xl font-semibold transition-all shadow-sm hover:shadow-md hover:-translate-y-1">
                <Phone size={20} />
                Call Now
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="mt-12 pt-8 border-t border-gray-300 grid grid-cols-2 md:grid-cols-3 gap-6 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-healthcare-600 shadow-md border border-gray-100">
                  <Award size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">10+ Years</p>
                  <p className="text-xs text-gray-700">Experience</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-healthcare-600 shadow-md border border-gray-100">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">Licensed</p>
                  <p className="text-xs text-gray-700">Practitioners</p>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
