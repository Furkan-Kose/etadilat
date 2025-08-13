"use client";
import React from "react";
import { Instagram, ExternalLink } from "lucide-react";
import { motion, Variants } from "framer-motion";
import { posts } from "@/data/instagram";
import Link from "next/link";
import Image from "next/image";

const InstagramSection = () => {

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

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center mb-4">
            <Instagram className="text-[#8b1c2f] mr-3" size={32} />
            <h2 className="text-4xl font-bold text-gray-900">Instagram</h2>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Son projelerimizi ve çalışmalarımızı Instagram hesabımızdan takip
            edebilirsiniz.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {posts.slice(0, 4).map((post, i) => (
            <motion.div
              key={post.id}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="relative group cursor-pointer overflow-hidden rounded-xl"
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
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <Link
            href="/instagram"
            className="inline-flex items-center bg-[#8b1c2f] hover:bg-[#6d1525] text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 transform hover:scale-105"
          >
            <Instagram className="mr-2" size={20} />
            Tüm Galerimizi Görün
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default InstagramSection;
