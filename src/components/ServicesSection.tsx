"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/data/services";
import { motion, Variants } from "framer-motion";
import Image from "next/image";

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15, 
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};

const ServicesSection = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Hizmetlerimiz</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ev tadilatından tesisata kadar tüm ihtiyaçlarınız için profesyonel çözümler sunuyoruz.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => {
            const IconComponent = service.icon;
            return (
              <motion.div
                key={service.id}
                className="relative bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group overflow-hidden"
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                custom={i}
                viewport={{ once: true, amount: 0.2 }} 
              >
                <div className="relative h-48 overflow-hidden rounded-t-xl">
                  <Image
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                    width={400}
                    height={400}
                  />
                  <div
                    className={`absolute top-3 left-3 bg-white rounded-full p-1 shadow-md ${service.color}`}
                  >
                    <IconComponent size={28} />
                  </div>
                  <h3 className="absolute bottom-0 left-0 bg-white rounded-tr-full px-6 py-2 text-gray-900 text-lg font-semibold max-w-[calc(100%-1.5rem)]">
                    {service.title}
                  </h3>
                </div>

                <div className="p-6">
                  <p className="text-gray-700 mb-6 leading-relaxed">
                    {service.description.slice(0, 75)}...
                  </p>
                  <Link
                    href={`/hizmetlerimiz/${service.id}`}
                    className="inline-flex items-center text-[#8b1c2f] hover:text-[#6d1525] font-semibold transition-colors duration-200 group"
                  >
                    Detaylı Bilgi
                    <ArrowRight
                      size={16}
                      className="ml-2 group-hover:translate-x-1 transition-transform duration-200"
                    />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
