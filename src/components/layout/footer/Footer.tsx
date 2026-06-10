import React from 'react';
import { Leaf } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12 border-t border-gray-800">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <Link href="#hero" className="flex items-center gap-2 text-white mb-4">
              <Leaf size={24} className="text-healthcare-500" />
              <span className="font-bold text-xl tracking-tight">AcuClinic</span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed mb-6">
              Empowering your body to heal itself through natural, traditional acupuncture and modern holistic therapies. Your journey to wellness starts here.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#treatments" className="hover:text-white transition-colors">Treatments</Link></li>
              <li><Link href="#benefits" className="hover:text-white transition-colors">Why Choose Us</Link></li>
              <li><Link href="#testimonials" className="hover:text-white transition-colors">Testimonials</Link></li>
              <li><Link href="#about" className="hover:text-white transition-colors">About Clinic</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">HIPAA Compliance</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-gray-800 text-sm flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <p>&copy; {new Date().getFullYear()} AcuClinic. All rights reserved.</p>
          <p>Designed with Care.</p>
        </div>
      </div>
    </footer>
  );
}
