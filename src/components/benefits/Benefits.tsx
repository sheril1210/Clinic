import React from 'react';
import Image from 'next/image';
import { Award, ClipboardList, Leaf, Heart } from 'lucide-react';

const benefits = [
  {
    title: 'Experienced Practitioners',
    description: 'Our team consists of fully licensed and highly trained acupuncturists with decades of combined clinical experience.',
    icon: Award,
  },
  {
    title: 'Personalized Treatment Plans',
    description: 'We understand that every body is different. Your treatment is specifically tailored to your unique health goals.',
    icon: ClipboardList,
  },
  {
    title: 'Natural Healing Approach',
    description: 'We focus on treating the root cause of your symptoms, promoting your body\'s innate ability to heal itself naturally.',
    icon: Leaf,
  },
  {
    title: 'Comfortable Environment',
    description: 'Relax in our tranquil, spa-like clinic designed to make you feel safe, comfortable, and completely at ease.',
    icon: Heart,
  },
];

export default function Benefits() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Left Content */}
          <div className="w-full lg:w-1/2">
            <span className="text-healthcare-600 font-semibold tracking-wider uppercase text-sm">Why Choose Us</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-4 mb-6 leading-tight">
              Dedicated to Your Health and Lasting Wellness
            </h2>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              We believe in a patient-first approach. From the moment you walk through our doors, you are treated with compassion, respect, and the highest standard of holistic medical care. Our goal is to help you achieve a pain-free, balanced life.
            </p>
            
            <div className="relative rounded-3xl overflow-hidden aspect-video shadow-xl border border-gray-100">
              <Image
                src="/images/clinic_environment.png"
                alt="Our Clinic Environment"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Right Content - Grid */}
          <div className="w-full lg:w-1/2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <div key={index} className="flex flex-col group">
                    <div className="w-12 h-12 rounded-xl bg-healthcare-50 flex items-center justify-center text-healthcare-600 mb-5 group-hover:bg-healthcare-600 group-hover:text-white transition-colors duration-300 shadow-sm">
                      <Icon size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {benefit.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
