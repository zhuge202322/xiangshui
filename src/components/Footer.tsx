'use client';

import Link from 'next/link';
import { MapPin, Phone, Mail, Facebook, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black text-white pt-16 pb-8">
      <div className="container mx-auto px-4 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand & Address */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold tracking-tight">香港广隆</h3>
            <div className="flex items-start gap-3 text-gray-400 text-sm leading-relaxed">
              <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <span>
                香港 灣仔 港灣道26號<br />
                華潤大廈 27樓2705室
              </span>
            </div>
            <p className="text-gray-500 text-xs mt-4">
              Premium Perfumes & Fragrances
            </p>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Contact Us</h4>
            <div className="space-y-3 text-sm text-gray-400">
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <div className="flex flex-col">
                  <a href="https://wa.me/8619109402934" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                    (86) 19109402934
                  </a>
                  <a href="https://wa.me/8617393127096" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                    (86) 17393127096
                  </a>
                </div>
              </div>
              
              <div className="flex items-start gap-3 mt-4">
                <Mail className="w-4 h-4 flex-shrink-0 mt-1" />
                <div className="flex flex-col gap-1">
                  <a href="mailto:gswiftop@gmail.com" className="hover:text-white transition-colors">
                    gswiftop@gmail.com
                  </a>
                  <a href="mailto:fenghetai22@gmail.com" className="hover:text-white transition-colors">
                    fenghetai22@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/?category=Amouage" className="hover:text-white transition-colors">
                  Amouage Collection
                </Link>
              </li>
              <li>
                <Link href="/?category=CHANEL" className="hover:text-white transition-colors">
                  Chanel Collection
                </Link>
              </li>
              <li>
                <Link href="/?category=Dior" className="hover:text-white transition-colors">
                  Dior Collection
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter / Social (Optional Placeholder) */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Stay Connected</h4>
            <p className="text-sm text-gray-400">
              Follow us for the latest arrivals and exclusive offers.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 text-center text-xs text-gray-500">
          <p>© {new Date().getFullYear()} 香港广隆 (Hong Kong Guanglong). All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
