import React from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle, Map, Navigation } from 'lucide-react';

export default function Contact() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-healthcare-600 font-semibold tracking-wider uppercase text-sm">Contact Us</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-4 mb-4">
            Start Your Healing Journey Today
          </h2>
          <p className="text-gray-600 text-lg">
            We are here to answer any questions you have. Reach out to us to schedule an appointment or learn more about our treatments.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-0 bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
          
          {/* Left Side: Contact Information */}
          <div className="w-full lg:w-5/12 p-10 lg:p-12 bg-healthcare-900 text-white flex flex-col justify-between relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -top-24 -left-24 w-64 h-64 bg-healthcare-400 opacity-20 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-8">Get In Touch</h3>
              
              <div className="space-y-8">
                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="mt-1 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <Phone size={20} className="text-healthcare-300" />
                  </div>
                  <div>
                    <a href="tel:+919841373697" className="font-semibold text-lg text-white hover:text-healthcare-300 transition-colors">+91 98413 73697</a>
                    <p className="text-healthcare-200 text-sm">Call us for appointments</p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="mt-1 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <Mail size={20} className="text-healthcare-300" />
                  </div>
                  <div>
                    <a href="mailto:hello@acupunctureclinic.com" className="font-semibold text-lg text-white hover:text-healthcare-300 transition-colors">hello@acupunctureclinic.com</a>
                    <p className="text-healthcare-200 text-sm">We reply within 24 hours</p>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="mt-1 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <MapPin size={20} className="text-healthcare-300" />
                  </div>
                  <div>
                    <p className="font-semibold text-lg text-white leading-snug">First Floor, Ahmed Complex,<br />293, Royapettah High Rd,<br />Ganapathy Colony, Royapettah,<br />Chennai, Tamil Nadu 600014</p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-4">
                  <div className="mt-1 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <Clock size={20} className="text-healthcare-300" />
                  </div>
                  <div>
                    <p className="font-semibold text-lg text-white">Business Hours</p>
                    <div className="text-healthcare-200 text-sm mt-1 grid grid-cols-[80px_1fr] gap-x-2 gap-y-1">
                      <span>Mon - Fri:</span>
                      <span>8:00 AM - 6:00 PM</span>
                      <span>Saturday:</span>
                      <span>9:00 AM - 2:00 PM</span>
                      <span>Sunday:</span>
                      <span>Closed</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* WhatsApp Button */}
            <div className="relative z-10 mt-12 pt-8 border-t border-white/20">
              <a href="https://wa.me/919841373697" target="_blank" rel="noopener noreferrer" className="w-full flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#20bd5a] text-white px-6 py-4 rounded-xl font-bold transition-colors shadow-lg">
                <MessageCircle size={22} />
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Right Side: Map Placeholder */}
          <div className="w-full lg:w-7/12 min-h-[400px] lg:min-h-full relative bg-gray-100 flex items-center justify-center p-8 border-l border-gray-100">
            <div className="absolute inset-0 bg-healthcare-50 opacity-50 flex items-center justify-center">
              <div className="w-full h-full opacity-20" style={{ backgroundImage: 'radial-gradient(circle, #0d9488 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
            </div>
            
            <div className="relative z-10 text-center flex flex-col items-center">
              <div className="w-20 h-20 bg-white rounded-full shadow-lg flex items-center justify-center text-healthcare-600 mb-4 animate-bounce">
                <Map size={36} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Interactive Google Map</h3>
              <p className="text-gray-500 mt-2 max-w-sm mb-6">
                Placeholder area for the Google Maps iframe embedding the clinic's exact location.
              </p>
              
              <a 
                href="https://www.google.com/maps/dir/?api=1&destination=First+Floor,+Ahmed+Complex,+293,+Royapettah+High+Rd,+Ganapathy+Colony,+Royapettah,+Chennai,+Tamil+Nadu+600014" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-healthcare-600 hover:bg-healthcare-700 text-white px-6 py-3 rounded-xl font-semibold transition-all shadow-md hover:-translate-y-1"
              >
                <Navigation size={18} />
                Get Directions
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
