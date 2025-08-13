import React from 'react';
import { Instagram, ExternalLink } from 'lucide-react';
import { Metadata } from 'next';
import { posts } from '@/data/instagram';
import Link from 'next/link';
import Image from 'next/image';

export const metadata: Metadata = {
  title: "Instagram",
  description: "Ev tadilat projelerimizi ve çalışmalarımızı Instagram'da keşfedin. Güncel projeler, ilham verici tasarımlar ve daha fazlası için bizi takip edin.",
}

const InstagramPage = () => {

  return (
    <div className="pt-20">
      <section className="py-20 bg-gradient-to-r from-[#8b1c2f] to-[#6d1525] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center mb-6">
            <Instagram size={48} className="hidden md:block md:mr-4" />
            <h1 className="text-5xl font-bold">Instagram Galerimiz</h1>
          </div>
          <p className="text-xl max-w-3xl mx-auto">
            Son projelerimizi ve çalışmalarımızı keşfedin. Her proje bizim için yeni bir hikaye.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {posts.map((post) => (
              <div
                key={post.id}
                className="relative group cursor-pointer overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Image
                  src={post.image}
                  alt={post.alt}
                  className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                  width={400}
                  height={400}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                  <ExternalLink 
                    className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" 
                    size={32} 
                  />
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-white text-sm font-medium">
                    {post.alt}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Bizi Takip Edin
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Güncel projelerimizi ve çalışmalarımızı kaçırmamak için Instagram hesabımızı takip edin.
          </p>
          <Link
            href="https://instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 transform hover:scale-105"
          >
            <Instagram className="mr-2" size={24} />
            @etadilat
          </Link>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            {[
              { number: '500+', label: 'Tamamlanan Proje' },
              { number: '1000+', label: 'Mutlu Müşteri' },
              { number: '19+', label: 'Yıl Tecrübe' },
              { number: '24/7', label: 'Destek Hizmeti' }
            ].map((stat, index) => (
              <div key={index} className="p-6">
                <div className="text-4xl font-bold text-[#8b1c2f] mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#8b1c2f] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Siz de Projemizin Parçası Olun
          </h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Hayalinizdeki yaşam alanını birlikte oluşturalım ve siz de galerimizde yer alın.
          </p>
          <Link
            href="/iletisim"
            className="inline-flex items-center bg-white text-[#8b1c2f] hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 transform hover:scale-105"
          >
            Projenizi Başlatalım
          </Link>
        </div>
      </section>
    </div>
  );
};

export default InstagramPage;