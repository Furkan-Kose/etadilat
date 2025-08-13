import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { services } from '@/data/services';
import { Metadata } from 'next';
import { features } from '@/data/services';

export const metadata: Metadata = {
  title: "Hizmetlerimiz",
  description: "Ev tadilatından tesisata kadar sunduğumuz profesyonel hizmetleri keşfedin."
}

const ServicesPage = () => {

  return (
    <div className="pt-20">
      <section className="py-20 bg-gradient-to-r from-[#8b1c2f] to-[#6d1525] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center ">
          <h1 className="text-5xl font-bold mb-6">Hizmetlerimiz</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Ev tadilatından tesisata kadar tüm ihtiyaçlarınız için profesyonel çözümler
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => {
              const IconComponent = service.icon;
              return (
                <div
                  key={service.id}
                  className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
                >
                  <div
                    className="p-8 bg-cover bg-center relative text-white"
                    style={{ backgroundImage: `url(${service.image})` }}
                  >
                    <div className="absolute inset-0 bg-black/30"></div>
                    <div className="relative z-10">
                      <div className={`${service.color} mb-4`}>
                        <IconComponent size={48} />
                      </div>
                      <h3 className="text-xl font-bold">{service.title}</h3>
                    </div>
                  </div>
                  
                  <div className="p-8">
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {service.description}
                    </p>
                    
                    <ul className="space-y-2 mb-6">
                      {service.features.map((feature, index) => (
                        <li key={index} className="flex items-center text-sm text-gray-600">
                          <div className="w-2 h-2 bg-[#8b1c2f] rounded-full mr-3"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                    
                    <Link
                      href={`/hizmetlerimiz/${service.id}`}
                      className="inline-flex items-center text-[#8b1c2f] hover:text-[#6d1525] font-semibold transition-colors duration-200 group"
                    >
                      Detaylı Bilgi
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Neden Bizi Seçmelisiniz?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              19 yıllık tecrübemizle size en iyi hizmeti sunuyoruz
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((item, index) => (
              <div key={index} className="text-center p-6 bg-white rounded-xl shadow-lg">
                <div className="text-3xl font-bold text-[#8b1c2f] mb-2">
                  {item.number}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#8b1c2f] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Projenizi Başlatalım
          </h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Hangi hizmete ihtiyacınız varsa, uzman ekibimizle hemen iletişime geçin.
          </p>
          <Link
            href="/iletisim"
            className="inline-flex items-center bg-white text-[#8b1c2f] hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 transform hover:scale-105"
          >
            Ücretsiz Keşif İçin Arayın
          </Link>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;