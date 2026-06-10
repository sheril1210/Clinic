import React from 'react';
import { MessageCircle, Phone, Calendar } from 'lucide-react';

export default function FloatingActions() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 md:bottom-8 md:right-8 md:left-auto md:p-0 pointer-events-none flex justify-center md:justify-end">
      {/* Container for buttons */}
      <div className="flex items-center gap-2 md:gap-3 bg-white/90 backdrop-blur-md p-2 md:p-3 rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-gray-100 pointer-events-auto transition-transform hover:-translate-y-1">
        
        {/* Call Button */}
        <a 
          href="tel:+919841373697" 
          className="flex items-center gap-2 bg-blue-50 hover:bg-blue-100 text-blue-600 p-3 md:px-4 md:py-3 rounded-full transition-colors"
          title="Call Us"
        >
          <Phone size={20} />
          <span className="hidden md:inline font-semibold text-sm">Call</span>
        </a>

        {/* WhatsApp Button */}
        <a 
          href="https://wa.me/919841373697" 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-[#25D366]/10 hover:bg-[#25D366]/20 text-[#1da851] p-3 md:px-4 md:py-3 rounded-full transition-colors"
          title="WhatsApp"
        >
          <MessageCircle size={20} />
          <span className="hidden md:inline font-semibold text-sm">WhatsApp</span>
        </a>

        {/* Book Appointment Button */}
        <a 
          href="https://wa.me/919841373697?text=Hi%20I%20would%20like%20to%20book%20an%20appointment" 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-healthcare-600 hover:bg-healthcare-700 text-white p-3 px-5 md:px-5 md:py-3 rounded-full shadow-md transition-colors"
          title="Book Appointment"
        >
          <Calendar size={20} />
          <span className="font-semibold text-sm">Book<span className="hidden sm:inline"> Now</span></span>
        </a>

      </div>
    </div>
  );
}
