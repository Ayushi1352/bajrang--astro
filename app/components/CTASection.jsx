"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function CTASection() {
  return (
    <section className="w-full bg-[#fcfaf7] relative overflow-hidden py-16 md:py-20 lg:py-24 border-y border-[#f5efeb]">
      {/* Background Texture Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://res.cloudinary.com/duqjiaiwk/image/upload/v1784810205/wheel_image_lclayo.png')] bg-center bg-cover mix-blend-multiply"></div>

      <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-20 relative z-10 flex flex-col md:flex-row items-center justify-center md:justify-between text-center md:text-left gap-4 lg:gap-10">
        
        {/* Left Decorative Image */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="hidden md:block w-[120px] lg:w-[250px] aspect-square relative"
        >
          <Image 
            src="/kundli_box_transparent.png"
            alt="Astrology Kundli Box"
            layout="fill"
            objectFit="contain"
          />
        </motion.div>

        {/* Center Content */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex-1 flex flex-col items-center text-center max-w-3xl mx-auto"
        >
          <h2 className="text-[#321c1f] text-3xl md:text-[32px] lg:text-[42px] font-bold leading-tight mb-4">
            Ready To Transform Your Life?
          </h2>
          <p className="text-gray-600 text-base md:text-sm lg:text-lg mb-8 px-2 lg:px-4">
            Book a consultation with our expert astrologers today and take the first step towards a better tomorrow.
          </p>
          <Link 
            href="/astrology-consulting"
            className="inline-flex bg-[#e57661] hover:bg-[#d58b68] text-white font-medium text-[16px] px-8 py-3 lg:px-10 lg:py-4 rounded-xl shadow-lg hover:shadow-[0_10px_20px_rgba(229,118,97,0.2)] transition-all duration-300"
          >
            Book Your Appointment Now
          </Link>
        </motion.div>

        {/* Right Decorative Image */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="hidden md:block w-[120px] lg:w-[250px] aspect-square relative"
        >
          <Image 
            src="/kalash_transparent.png"
            alt="Traditional Kalash"
            layout="fill"
            objectFit="contain"
          />
        </motion.div>

      </div>
    </section>
  );
}
