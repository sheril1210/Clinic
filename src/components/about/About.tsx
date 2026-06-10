import React from 'react';
import { Target, ArrowRight } from 'lucide-react';
import Image from 'next/image';

export default function About() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Left Side: Images & Experience */}
          <div className="w-full lg:w-1/2 relative">
            {/* Main Image */}
            <div className="relative z-10 rounded-3xl overflow-hidden aspect-[4/5] md:aspect-[3/4] shadow-xl border border-gray-100">
              <Image 
                src="/images/professional_clinic.png" 
                alt="Professional Clinic" 
                fill
                className="object-cover"
              />
            </div>
            
            {/* Experience Floating Box */}
            <div className="absolute -bottom-6 -right-6 md:-bottom-10 md:-right-10 z-20 bg-white p-6 rounded-2xl shadow-2xl border border-gray-100 flex items-center gap-6 max-w-xs animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              <div className="text-center">
                <span className="block text-4xl font-extrabold text-healthcare-600">15+</span>
                <span className="block text-xs font-bold text-gray-500 uppercase tracking-widest mt-1">Years</span>
              </div>
              <div className="h-12 w-px bg-gray-200"></div>
              <p className="text-sm font-semibold text-gray-800 leading-tight">
                Of Dedicated Holistic Healthcare
              </p>
            </div>
            
            {/* Decorative Background Blob */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-healthcare-50 rounded-full blur-3xl -z-10 opacity-50"></div>
          </div>

          {/* Right Side: Content */}
          <div className="w-full lg:w-1/2 mt-12 lg:mt-0">
            <span className="text-healthcare-600 font-semibold tracking-wider uppercase text-sm">About Our Clinic</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-4 mb-6 leading-tight">
              Healing Rooted in <span className="text-healthcare-600">Tradition</span>, Guided by <span className="text-healthcare-600">Science</span>
            </h2>
            
            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              Founded on the belief that the body possesses an incredible innate capacity to heal itself, our clinic provides comprehensive acupuncture and holistic therapies. We blend ancient Eastern medical traditions with modern clinical insights to offer you the most effective, personalized care.
            </p>
            
            <p className="text-gray-600 text-lg mb-10 leading-relaxed">
              Our compassionate team takes the time to listen, understand your unique health history, and treat the root cause of your symptoms rather than just masking them.
            </p>

            {/* Mission Statement Box */}
            <div className="bg-healthcare-50 rounded-2xl p-8 border border-healthcare-100 mb-10">
              <div className="flex items-start gap-4">
                <div className="mt-1 bg-healthcare-600 text-white p-2 rounded-lg">
                  <Target size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Our Mission</h3>
                  <p className="text-gray-700 italic">
                    "To empower our patients to achieve optimal health, balance, and vitality through natural, safe, and effective holistic therapies."
                  </p>
                </div>
              </div>
            </div>

            <button className="group flex items-center gap-3 text-healthcare-700 font-bold text-lg hover:text-healthcare-800 transition-colors">
              Meet Our Practitioners 
              <span className="bg-healthcare-100 p-2 rounded-full group-hover:bg-healthcare-200 transition-colors">
                <ArrowRight size={20} className="text-healthcare-700" />
              </span>
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
