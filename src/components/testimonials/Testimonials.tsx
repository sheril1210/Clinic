import React from 'react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah M.',
    condition: 'Treated for Chronic Migraines',
    text: 'After years of suffering from severe migraines, I finally found relief here. The treatments are incredibly relaxing, and my headaches have reduced by 90%. I highly recommend their holistic approach.',
    rating: 5,
  },
  {
    name: 'David L.',
    condition: 'Treated for Lower Back Pain',
    text: 'I was skeptical about acupuncture at first, but after just three sessions for my lower back pain, the difference was night and day. The practitioners are knowledgeable, patient, and truly care.',
    rating: 5,
  },
  {
    name: 'Elena R.',
    condition: 'Treated for Stress & Insomnia',
    text: 'This clinic is an absolute sanctuary. The environment is so calming, and the acupuncture sessions have completely transformed my sleep quality and stress levels. Best self-care decision ever.',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-healthcare-900 text-white relative overflow-hidden">
      {/* Background Decorative Pattern */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-white blur-[100px]" />
        <div className="absolute bottom-0 right-0 w-full h-1/2 bg-gradient-to-t from-black/50 to-transparent" />
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-healthcare-300 font-semibold tracking-wider uppercase text-sm">Patient Stories</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-4">
            Hear From Our Healing Community
          </h2>
          <p className="text-healthcare-100 text-lg">
            Don't just take our word for it. Discover how our holistic treatments have helped real patients achieve lasting health and vitality.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index} 
              className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 relative flex flex-col shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group"
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 text-white/10 group-hover:text-white/20 transition-colors" />
              
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              
              <p className="text-healthcare-50 italic mb-8 flex-grow leading-relaxed">
                "{testimonial.text}"
              </p>
              
              <div className="mt-auto pt-6 border-t border-white/20 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-healthcare-700 flex items-center justify-center font-bold text-lg border-2 border-white/30">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-lg">{testimonial.name}</p>
                  <p className="text-healthcare-200 text-sm">{testimonial.condition}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
