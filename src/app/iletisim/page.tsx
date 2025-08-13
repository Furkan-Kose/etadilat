import React from 'react';
import { Phone, MessageCircle, Clock } from 'lucide-react';
import { Metadata } from 'next';
import { contactInfo, workingHours } from '@/data/contact';
import Link from 'next/link';

export const metadata: Metadata = {
  title: "İletişim",
  description: "Ev tadilat projeleriniz için bizimle iletişime geçin. Size en uygun çözümü birlikte bulalım."
}

const ContactPage = () => {

  return (
    <div className="pt-20">
      <section className="py-20 bg-gradient-to-r from-[#8b1c2f] to-[#6d1525] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">İletişim</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Projeleriniz için bizimle iletişime geçin. Size en uygun çözümü birlikte bulalım.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              İletişim Bilgileri
            </h2>
            <div className="space-y-6">
              {contactInfo.map((info, index) => {
                const IconComponent = info.icon;
                const content = (
                  <div className="flex items-start space-x-4 p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-200">
                    <div className={`${info.color} mt-1`}>
                      <IconComponent size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {info.title}
                      </h3>
                      <div className="text-gray-600">
                        {info.details.map((detail, idx) => (
                          <p key={idx} className="mb-1">
                            {detail}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                );

                return info.link ? (
                  <Link
                    key={index}
                    href={info.link}
                    target={info.link.startsWith('http') ? '_blank' : undefined}
                    rel={info.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="block transform hover:scale-105 transition-transform duration-200"
                  >
                    {content}
                  </Link>
                ) : (
                  <div key={index} className="transform hover:scale-105 transition-transform duration-200">
                    {content}
                  </div>
                );
              })}
            </div>

            <div className="bg-[#8b1c2f] text-white rounded-xl p-6 mt-12">
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <Clock className="mr-2" size={24} />
                Çalışma Saatleri
              </h3>
              <div className="space-y-2">
                {workingHours.map((schedule, index) => (
                  <div key={index} className="flex justify-between items-center">
                    <span>{schedule.day}</span>
                    <span className="font-semibold">{schedule.hours}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-white/20">
                <p className="text-sm text-white/80">
                  Acil durumlar için 7/24 ulaşabilirsiniz.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Konumumuz
            </h2>
            <p className="text-xl text-gray-600">
              Ofisimize kolayca ulaşabilirsiniz
            </p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="aspect-w-16 aspect-h-9 h-96">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3011.665!2d29.0275!3d40.9925!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDU5JzMzLjAiTiAyOcKwMDEnMzkuMCJF!5e0!3m2!1str!2str!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Etadilat Ofis Konumu"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#8b1c2f] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Hızlı İletişim</h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Acil durumlar için hemen arayın veya WhatsApp&apos;tan mesaj gönderin.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="tel:+905551234567"
              className="inline-flex items-center bg-white text-[#8b1c2f] hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 transform hover:scale-105"
            >
              <Phone className="mr-2" size={20} />
              Hemen Arayın
            </Link>
            <Link
              href="https://wa.me/905551234567"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 transform hover:scale-105"
            >
              <MessageCircle className="mr-2" size={20} />
              WhatsApp
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
