import React from 'react';
import { Instagram, MessageCircle } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Image     
                src="/etadilatlogo.png"
                alt="Etadilat Logo"
                className="h-20 w-auto filter brightness-0 invert"
                width={80}
                height={80}
              />
            </div>
            <p className="text-gray-400 mb-4">
              Yaşam alanlarınızı birlikte yenileyelim. 19 yılı aşkın tecrübeyle kaliteli hizmet.
            </p>
            <div className="flex space-x-4">
              <Link
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-[#8b1c2f] transition-colors"
              >
                <Instagram size={24} />
              </Link>
              <Link
                href="https://wa.me/905551234567" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-[#8b1c2f] transition-colors"
              >
                <MessageCircle size={24} />
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Hizmetlerimiz</h3>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="/hizmetlerimiz/su-tesisati" className="hover:text-white transition-colors">Su Tesisatı</Link></li>
              <li><Link href="/hizmetlerimiz/elektrik-tesisati" className="hover:text-white transition-colors">Elektrik Tesisatı</Link></li>
              <li><Link href="/hizmetlerimiz/dogalgaz-tesisati" className="hover:text-white transition-colors">Doğalgaz Tesisatı</Link></li>
              <li><Link href="/hizmetlerimiz/banyo-tadilati" className="hover:text-white transition-colors">Banyo Tadilatı</Link></li>
              <li><Link href="/hizmetlerimiz/mutfak-tadilati" className="hover:text-white transition-colors">Mutfak Tadilatı</Link></li>
              <li><Link href="/hizmetlerimiz/cati-izolasyon" className="hover:text-white transition-colors">Çatı ve İzolasyon</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">İletişim</h3>
            <div className="text-gray-400 space-y-2">
              <p>Mimar Sinan Mahallesi</p>
              <p>Atatürk Caddesi No: 123</p>
              <p>Kadıköy / İstanbul</p>
              <p className="mt-4">
                <Link href="tel:+905551234567" className="hover:text-white transition-colors">
                  +90 555 123 45 67
                </Link>
              </p>
              <p>
                <Link href="mailto:info@etadilat.com.tr" className="hover:text-white transition-colors">
                  info@etadilat.com.tr
                </Link>
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2025 Furkan Köse - Tüm hakları saklıdır.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;