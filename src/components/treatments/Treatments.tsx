import React from 'react';
import { Activity, Accessibility, Brain, Wind, Bone, Sparkles, ArrowRight } from 'lucide-react';

const treatments = [
  {
    title: 'Back Pain Relief',
    description: 'Targeted acupuncture techniques to alleviate lower, mid, and upper back pain, improving mobility and comfort.',
    icon: Activity,
    color: 'bg-blue-50 text-blue-600',
  },
  {
    title: 'Neck Pain Relief',
    description: 'Relieve tension and stiffness in the neck and shoulders caused by stress, posture, or injury.',
    icon: Accessibility,
    color: 'bg-healthcare-50 text-healthcare-600',
  },
  {
    title: 'Migraine Management',
    description: 'Natural, effective relief from chronic headaches and migraines through precise pressure point therapy.',
    icon: Brain,
    color: 'bg-purple-50 text-purple-600',
  },
  {
    title: 'Stress Relief',
    description: 'Restore your inner calm and balance your nervous system with relaxing holistic treatments.',
    icon: Wind,
    color: 'bg-green-50 text-green-600',
  },
  {
    title: 'Joint Pain Support',
    description: 'Reduce inflammation and support joint health for arthritis and other inflammatory conditions.',
    icon: Bone,
    color: 'bg-orange-50 text-orange-600',
  },
  {
    title: 'Wellness Therapy',
    description: 'Comprehensive preventive care to boost your immune system and maintain optimal overall health.',
    icon: Sparkles,
    color: 'bg-rose-50 text-rose-600',
  },
];

export default function Treatments() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-healthcare-600 font-semibold tracking-wider uppercase text-sm">Our Services</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-4 mb-4">
            Comprehensive Care for Your Wellbeing
          </h2>
          <p className="text-gray-600 text-lg">
            We offer specialized, evidence-based treatments designed to address your specific health concerns and promote natural healing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {treatments.map((treatment, index) => {
            const Icon = treatment.icon;
            return (
              <div 
                key={index} 
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group border border-gray-100"
              >
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${treatment.color}`}>
                  <Icon size={28} />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-healthcare-600 transition-colors">
                  {treatment.title}
                </h3>
                
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {treatment.description}
                </p>
                
                <div className="flex items-center text-healthcare-600 font-semibold group-hover:gap-2 gap-0 transition-all cursor-pointer">
                  <span>Learn more</span>
                  <ArrowRight size={18} className="opacity-0 group-hover:opacity-100 transition-opacity translate-x-[-10px] group-hover:translate-x-0 duration-300" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
