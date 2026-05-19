'use client';

import { useRouter } from 'next/navigation';
import { Mail, Phone, MapPin, Compass } from 'lucide-react';

export default function Footer() {
  const router = useRouter();

  return (
    <footer className="w-full bg-obsidian-900 border-t border-gold-500/10 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          {/* Brand Intro */}
          <div className="space-y-4">
            <div 
              onClick={() => router.push('/')} 
              className="flex items-center space-x-2 cursor-pointer"
            >
              <span className="text-xl font-serif font-extrabold tracking-wider text-gold-700">
                HOUSE OF SET
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-gold-500"></span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">
              Nigeria's premier luxury property marketplace, securing high-yield investments and premium accommodations. Starting initially in Plateau State, scaling country-wide under absolute security.
            </p>
            <div className="flex space-x-4 pt-2">
              {['Twitter', 'Instagram', 'LinkedIn', 'Facebook'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="text-xs uppercase font-semibold text-gray-500 hover:text-gold-500 transition-colors duration-300"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-gold-500 mb-4">Directories</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <div 
                  onClick={() => router.push('/')} 
                  className="hover:text-gold-500 hover:underline transition-colors duration-300 cursor-pointer"
                >
                  Home
                </div>
              </li>
              <li>
                <div 
                  onClick={() => router.push('/properties')} 
                  className="hover:text-gold-500 hover:underline transition-colors duration-300 cursor-pointer"
                >
                  Explore Properties
                </div>
              </li>
              <li>
                <div 
                  onClick={() => router.push('/about')} 
                  className="hover:text-gold-500 hover:underline transition-colors duration-300 cursor-pointer"
                >
                  About Our Vision
                </div>
              </li>
              <li>
                <div 
                  onClick={() => router.push('/contact')} 
                  className="hover:text-gold-500 hover:underline transition-colors duration-300 cursor-pointer"
                >
                  Contact Administrative Desk
                </div>
              </li>
            </ul>
          </div>

          {/* Property Portfolios */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-gold-500 mb-4">Portfolios</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <div 
                  onClick={() => router.push('/properties?category=Apartment')} 
                  className="hover:text-gold-500 transition-colors duration-300 cursor-pointer"
                >
                  Luxury Apartments
                </div>
              </li>
              <li>
                <div 
                  onClick={() => router.push('/properties?category=Shortlet')} 
                  className="hover:text-gold-500 transition-colors duration-300 cursor-pointer"
                >
                  Gold Shortlets
                </div>
              </li>
              <li>
                <div 
                  onClick={() => router.push('/properties?category=Farmland')} 
                  className="hover:text-gold-500 transition-colors duration-300 cursor-pointer"
                >
                  Fertile Farmlands
                </div>
              </li>
              <li>
                <div 
                  onClick={() => router.push('/properties?category=Land')} 
                  className="hover:text-gold-500 transition-colors duration-300 cursor-pointer"
                >
                  Residential Lands
                </div>
              </li>
              <li>
                <div 
                  onClick={() => router.push('/properties?category=House')} 
                  className="hover:text-gold-500 transition-colors duration-300 cursor-pointer"
                >
                  Luxury Mansions & Estates
                </div>
              </li>
            </ul>
          </div>

          {/* Administrative Contacts */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-gold-500 mb-4">Administrative Desk</h3>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start space-x-2.5">
                <MapPin className="h-4.5 w-4.5 text-gold-500 flex-shrink-0 mt-0.5" />
                <span className="text-gray-400 leading-snug">
                  14 Set Close, off Rayfield-Bukuru Road, Jos, Plateau State, Nigeria
                </span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Phone className="h-4 w-4 text-gold-500" />
                <span className="text-gray-400">+234 803 123 4567</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Mail className="h-4 w-4 text-gold-500" />
                <span className="text-gray-400">admin@houseofset.com</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Compass className="h-4 w-4 text-gold-500" />
                <span className="text-gray-500">CAC Registered RC-12948192</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Separator & Copy */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} House of Set Limited. All Rights Reserved. Plateau State, Nigeria.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-gold-500 transition-colors">Privacy Charter</a>
            <a href="#" className="hover:text-gold-500 transition-colors">Terms of Mediation</a>
            <a href="#" className="hover:text-gold-500 transition-colors">Brokerage Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
