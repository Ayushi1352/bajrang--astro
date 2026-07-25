"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";

const benefits = [
  "Years of Experience & Deep Knowledge",
  "100% Confidential & Trusted Services",
  "Personalized Solutions For Every Problem",
  "Vedic Astrology & Proven Remedies"
];

export default function AboutUsSection() {
  return (
    <section className="w-full bg-[#fcfaf7] py-16 lg:py-24 px-4 sm:px-10 lg:px-20 relative overflow-hidden">
      
      {/* Faint Background Wheel Decoration */}
      <div className="absolute top-0 right-0 w-full lg:w-[800px] h-full opacity-[0.03] pointer-events-none overflow-hidden">
         <Image 
            src="https://res.cloudinary.com/duqjiaiwk/image/upload/v1784810205/wheel_image_lclayo.png"
            alt="Decoration"
            layout="fill"
            objectFit="contain"
            className="translate-x-[40%] translate-y-[20%]"
         />
      </div>

      <div className="max-w-[1720px] mx-auto grid grid-cols-1 lg:grid-cols-[45%_55%] gap-12 xl:gap-20 items-center relative z-10">
        
        {/* LEFT SIDE: IMAGE WITH BADGE */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative w-full flex justify-center lg:justify-start"
        >
          <div className="relative w-full max-w-[600px] aspect-[4/3] rounded-[24px] overflow-hidden shadow-[0_15px_50px_rgba(0,0,0,0.1)] border border-[#f5efeb]">
            <Image 
              src="https://res.cloudinary.com/duqjiaiwk/image/upload/v1784889514/top-indian-astrologer_v6lwix.webp"
              alt="Experienced Vedic Astrologer"
              layout="fill"
              objectFit="cover"
              className="hover:scale-105 transition-transform duration-700"
            />
          </div>

          {/* Floating Badge */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="absolute -bottom-6 -left-2 sm:-left-6 lg:-left-10 bg-gradient-to-br from-[#e57661] to-[#d58b68] text-white p-6 sm:p-8 rounded-full w-[140px] h-[140px] sm:w-[170px] sm:h-[170px] flex flex-col items-center justify-center text-center shadow-[0_15px_30px_rgba(229,118,97,0.3)] border-[4px] border-[#fcfaf7]"
          >
            <span className="text-3xl sm:text-4xl font-bold mb-1">15+</span>
            <span className="text-xs sm:text-sm font-medium opacity-90 leading-tight">Years of<br/>Experience</span>
          </motion.div>
        </motion.div>

        {/* RIGHT SIDE: CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="w-full xl:pl-10 mt-10 lg:mt-0"
        >
          <p className="text-[#e57661] text-sm font-semibold tracking-[0.15em] uppercase mb-4">
            ABOUT US
          </p>
          
          <h2 className="text-[#321c1f] text-3xl md:text-4xl lg:text-[44px] font-bold leading-tight mb-6">
            Trusted Guidance From Experienced Astrologers
          </h2>
          
          <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-8">
            We are a team of experienced and dedicated Vedic astrologers who believe in providing accurate predictions and effective remedies to help you lead a happy and successful life.
          </p>
          
          <ul className="space-y-4 mb-10">
            {benefits.map((benefit, index) => (
              <li key={index} className="flex items-start gap-4">
                <FaCheckCircle className="text-[#e57661] text-xl shrink-0 mt-[2px]" />
                <span className="text-[#4a3639] font-medium text-[15px] sm:text-base">{benefit}</span>
              </li>
            ))}
          </ul>
          
          <Link 
            href="/about-us" 
            className="inline-flex bg-[#e57661] hover:bg-[#d58b68] text-white font-medium text-[15px] sm:text-base px-8 py-4 rounded-xl shadow-lg hover:shadow-[0_10px_20px_rgba(229,118,97,0.2)] transition-all duration-300"
          >
            Know More About Us
          </Link>
        </motion.div>
        
      </div>
    </section>
  );
}
