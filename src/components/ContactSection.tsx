"use client";
import React from "react";
import { motion, Variants } from "framer-motion";
import { contactInfo } from "@/data/contact";
import Link from "next/link";

const ContactSection = () => {

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" },
    }),
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">İletişim</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Projeleriniz için bizimle iletişime geçin. Size en uygun çözümü birlikte bulalım.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {contactInfo.map((info, index) => {
            const IconComponent = info.icon;
            const content = (
              <div className="text-center p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-200">
                <div className="text-[#8b1c2f] mb-4 flex justify-center">
                  <IconComponent size={32} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{info.title}</h3>
                <div className="text-gray-600">
                  {info.details.map((detail, idx) => (
                    <p key={idx} className="mb-1">
                      {detail}
                    </p>
                  ))}
                </div>
              </div>
            );

            return (
              <motion.div
                key={index}
                custom={index}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
              >
                {info.link ? (
                  <Link
                    href={info.link}
                    target={info.link.startsWith("http") ? "_blank" : undefined}
                    rel={info.link.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="block transform hover:scale-105 transition-transform duration-200"
                  >
                    {content}
                  </Link>
                ) : (
                  <div className="transform hover:scale-105 transition-transform duration-200">
                    {content}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <Link
            href="/iletisim"
            className="inline-flex items-center bg-[#8b1c2f] hover:bg-[#6d1525] text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 transform hover:scale-105"
          >
            Bize Ulaşın
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
