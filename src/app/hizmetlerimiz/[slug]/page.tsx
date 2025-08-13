import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

import { 
  CheckCircle,
  Clock,
  Shield,
  ArrowLeft
} from 'lucide-react';
import { services } from '@/data/services';
import { use } from 'react'

type Params = Promise<{ slug: string }>

const ServiceDetailPage = (props: { params: Params }) => {
  const params = use(props.params)

  const slug = params.slug;

  const service = services.find((s) => s.id === slug);

  if (!service) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Hizmet bulunamadı</h1>
          <Link href="/hizmetlerimiz" className="text-[#8b1c2f] hover:underline">
            Hizmetlerimize geri dön
          </Link>
        </div>
      </div>
    );
  }

  const IconComponent = service.icon;

  return (
    <div className="pt-24">
      <div className="bg-gray-50 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Link href="/" className="hover:text-[#8b1c2f]">Ana Sayfa</Link>
            <span>/</span>
            <Link href="/hizmetlerimiz" className="hover:text-[#8b1c2f]">Hizmetlerimiz</Link>
            <span>/</span>
            <span className="text-gray-900">{service.title}</span>
          </div>
        </div>
      </div>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Link 
                href="/hizmetlerimiz"
                className="inline-flex items-center text-[#8b1c2f] hover:text-[#6d1525] mb-6 transition-colors"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Hizmetlere Geri Dön
              </Link>
              
              <div className={`${service.color} mb-6`}>
                <IconComponent size={64} />
              </div>
              
              <h1 className="text-4xl font-bold text-gray-900 mb-6">
                {service.title}
              </h1>
              
              <p className="text-xl text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
            
            <div className="relative">
              <Image
                src={service.image}
                alt={service.title}
                className="rounded-2xl shadow-2xl w-full h-96 object-cover"
                width={800}
                height={600}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Scope */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <CheckCircle className="text-[#8b1c2f] mr-3" size={24} />
                Hizmet Kapsamı
              </h3>
              <ul className="space-y-3">
                {service.scope.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <div className="w-2 h-2 bg-[#8b1c2f] rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Clock className="text-[#8b1c2f] mr-3" size={24} />
                Çalışma Süreci
              </h3>
              <ol className="space-y-4">
                {service.process.map((step, index) => (
                  <li key={index} className="flex items-start">
                    <div className="bg-[#8b1c2f] text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3 flex-shrink-0 mt-0.5">
                      {index + 1}
                    </div>
                    <span className="text-gray-600">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Shield className="text-[#8b1c2f] mr-3" size={24} />
                Avantajlarımız
              </h3>
              <ul className="space-y-3">
                {service.benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle className="text-green-500 mr-3 flex-shrink-0 mt-0.5" size={16} />
                    <span className="text-gray-600">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#8b1c2f] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            {service.title} Hizmeti Alın
          </h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Uzman ekibimizle hemen iletişime geçin, ücretsiz keşif randevusu alın.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/iletisim"
              className="inline-flex items-center bg-white text-[#8b1c2f] hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 transform hover:scale-105"
            >
              Hemen İletişime Geçin
            </Link>
            <Link
              href="tel:+905551234567"
              className="inline-flex items-center bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#8b1c2f] px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200"
            >
              Hemen Arayın
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetailPage;