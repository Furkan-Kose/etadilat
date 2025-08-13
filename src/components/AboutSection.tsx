"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { features } from "@/data/about";
import Image from "next/image";

const AboutSection = () => {

  const fadeInLeft: Variants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  const fadeInRight: Variants = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  const featureVariant: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, delay: i * 0.15, ease: "easeOut" },
    }),
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <motion.div
            variants={fadeInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Hakkımızda</h2>
            <div className="prose prose-lg text-gray-600 mb-8">
              <p className="mb-4">
                <strong>etadilat.com.tr</strong> olarak, 19 yılı aşkın süredir
                inşaat, tadilat, dekorasyon ve iç mimarlık alanlarında farklı
                unvanlar altında edindiğimiz tecrübeyi, 2025 yılında
                kurumsallaşarak tescil ettiğimiz etadilat markasıyla bir araya
                getirdik.
              </p>
              <p className="mb-4">
                Türk Patent ve Marka Kurumu tarafından tescillenmiş markamızla,
                sektörde güvenilir, kaliteli ve sürdürülebilir hizmet
                anlayışını benimseyerek faaliyetlerimizi sürdürüyoruz.
              </p>
              <p className="mb-6">
                Her biri alanında uzman kadromuzla; yaşam alanlarınıza estetik,
                işlevsellik ve konfor katmayı hedefliyoruz. Tadilat, dekorasyon
                ve iç mimari uygulamalarda müşterilerimizin ihtiyaç ve
                beklentilerini doğru analiz ederek, proje başlangıcından anahtar
                teslimine kadar tüm süreçleri titizlikle yönetiyoruz.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {features.map((feature, index) => {
                const IconComponent = feature.icon;
                return (
                  <motion.div
                    key={index}
                    custom={index}
                    variants={featureVariant}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    className="flex items-start space-x-3"
                  >
                    <div className="text-[#8b1c2f] mt-1">
                      <IconComponent size={24} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">
                        {feature.title}
                      </h4>
                      <p className="text-sm text-gray-600">
                        {feature.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            variants={fadeInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="relative"
          >
            <Image
              src="/images/image1.jpeg"
              alt="Tadilat çalışması"
              className="rounded-2xl shadow-2xl w-full h-96 object-cover"
              width={800}
              height={600}
            />
            <div className="absolute -bottom-6 -left-6 bg-[#8b1c2f] text-white p-6 rounded-xl shadow-xl">
              <div className="text-3xl font-bold">19+</div>
              <div className="text-sm">Yıl Tecrübe</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
