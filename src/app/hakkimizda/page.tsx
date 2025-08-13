import React from 'react';
import { Target, Eye } from 'lucide-react';
import { Metadata } from 'next';
import { values, team } from '@/data/about';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: "Hakkımızda",
  description: "etadilat.com.tr olarak 19 yılı aşkın tecrübemizle inşaat, tadilat, dekorasyon ve iç mimarlık alanlarında kaliteli ve güvenilir hizmet sunuyoruz.",
};

const AboutPage = () => {

  return (
    <div className="pt-20">
      <section className="py-20 bg-gradient-to-r from-[#8b1c2f] to-[#6d1525] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">Hakkımızda</h1>
          <p className="text-xl max-w-3xl mx-auto">
            19 yılı aşkın tecrübeyle yaşam alanlarınızı birlikte yeniliyoruz
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Hikayemiz
              </h2>
              <div className="prose prose-lg text-gray-600 space-y-4">
                <p>
                  <strong>etadilat.com.tr</strong> olarak, 19 yılı aşkın süredir inşaat, tadilat, 
                  dekorasyon ve iç mimarlık alanlarında farklı unvanlar altında edindiğimiz tecrübeyi, 
                  2025 yılında kurumsallaşarak tescil ettiğimiz etadilat markasıyla bir araya getirdik.
                </p>
                <p>
                  Türk Patent ve Marka Kurumu tarafından tescillenmiş markamızla, sektörde güvenilir, 
                  kaliteli ve sürdürülebilir hizmet anlayışını benimseyerek faaliyetlerimizi sürdürüyoruz.
                </p>
                <p>
                  Her biri alanında uzman kadromuzla; yaşam alanlarınıza estetik, işlevsellik ve konfor 
                  katmayı hedefliyoruz. Tadilat, dekorasyon ve iç mimari uygulamalarda müşterilerimizin 
                  ihtiyaç ve beklentilerini doğru analiz ederek, proje başlangıcından anahtar teslimine 
                  kadar tüm süreçleri titizlikle yönetiyoruz.
                </p>
                <p>
                  Bizim için her proje; yeni bir hikâye, her müşteri ise özel bir yolculuktur. Bu yolculukta 
                  kalite, güven ve memnuniyet ilkelerimizden asla ödün vermeden, yaşam alanlarınıza değer 
                  katmak için çalışıyoruz.
                </p>
              </div>
            </div>
            <div className="relative">
              <Image
                src="/images/image1.jpeg"
                alt="Etadilat ekibi çalışırken"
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="text-[#8b1c2f] mb-4">
                <Eye size={48} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Vizyonumuz</h3>
              <p className="text-gray-600 leading-relaxed">
                Türkiye&apos;nin en güvenilir ve kaliteli tadilat markası olmak. Her projede mükemmelliği 
                hedefleyerek, müşterilerimizin yaşam kalitesini artıran çözümler sunmak.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="text-[#8b1c2f] mb-4">
                <Target size={48} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Misyonumuz</h3>
              <p className="text-gray-600 leading-relaxed">
                Uzman ekibimiz ve kaliteli malzemelerle, müşterilerimizin hayallerindeki yaşam alanlarını 
                gerçeğe dönüştürmek. Güven, kalite ve memnuniyet ilkelerimizle hizmet vermek.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Değerlerimiz
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              İş yapış şeklimizi belirleyen temel değerlerimiz
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <div key={index} className="text-center p-8 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-200">
                  <div className="text-[#8b1c2f] mb-6 flex justify-center">
                    <IconComponent size={48} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {value.description}
                  </p>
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
              Ekibimiz
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Alanında uzman, deneyimli profesyonellerden oluşan ekibimiz
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <Image
                  src={member.image}
                  alt={member.name}
                  className="w-full h-64 object-cover"
                  width={300}
                  height={300}
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {member.name}
                  </h3>
                  <p className="text-[#8b1c2f] font-semibold mb-2">
                    {member.role}
                  </p>
                  <p className="text-gray-600">
                    {member.experience} tecrübe
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#8b1c2f] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Projenizi Birlikte Gerçekleştirelim
          </h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            19 yıllık tecrübemizle hayalinizdeki yaşam alanını birlikte oluşturalım.
          </p>
          <Link
            href="/iletisim"
            className="inline-flex items-center bg-white text-[#8b1c2f] hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 transform hover:scale-105"
          >
            Hemen İletişime Geçin
          </Link>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;