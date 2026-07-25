"use client";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";

const combinedServices = [
  {
    title: "Love & Marriage Solution",
    description: "Get solutions for love issues, marriage delay, relationship problems and more.",
    image: "https://res.cloudinary.com/dlzxiy0tl/image/upload/v1780654312/Janam_Kundli_Analysis_by_Best_Astrologer_in_India_love_ujnr0f.jpg",
    link: "/love-problem-solution"
  },
  {
    title: "Career & Business Guidance",
    description: "Right career path, job problems, business growth and financial stability solutions.",
    image: "https://res.cloudinary.com/duqjiaiwk/image/upload/v1784959578/Business_Growth_y7fbtf.png",
    link: "/career-business-problem-solution"
  },
  {
    title: "Financial & Wealth Solutions",
    description: "Remove financial obstacles, increase wealth, prosperity and abundance.",
    image: "https://res.cloudinary.com/dlzxiy0tl/image/upload/v1780648395/Vastu_Consulting_for_Home_and_Office_India_Bajrang_Astro_financial_stability_jlfyuf.webp",
    link: "/financial-wealth-problem-solution"
  },
  {
    title: "Health & Family Well-being",
    description: "Solutions for good health, family problems and overall well-being.",
    image: "https://res.cloudinary.com/duqjiaiwk/image/upload/v1784959569/Positive_Energy_wbhfza.png",
    link: "/health-family-problem-solution"
  },
  {
    title: "Kundli Vishleshan",
    description: "Detailed Kundli analysis based on Vedic Astrology by experts.",
    image: "https://res.cloudinary.com/dlzxiy0tl/image/upload/v1780654311/Best_Astrologer_in_Delhi_NCR_Bajrang_Astro_Vishal_Johari_kundli_f1ksqy.jpg",
    link: "/kundali"
  },
  {
    title: "Match Making",
    description: "Check compatibility for a successful and happy marriage.",
    image: "https://res.cloudinary.com/dlzxiy0tl/image/upload/v1780654311/1000_Happy_Clients_Bajrang_Astro_India_Vishal_Verma_match_making_a6spql.jpg",
    link: "#"
  },
  {
    title: "Planet Transits",
    description: "Understand how planetary movements impact your life decisions.",
    image: "https://res.cloudinary.com/dlzxiy0tl/image/upload/v1780654311/Online_Astrology_Consultation_India_Bajrang_Astro_planet_transit_acywsr.jpg",
    link: "#"
  },
  {
    title: "Astrology Remedies",
    description: "Effective astrological remedies to overcome life's challenges.",
    image: "https://res.cloudinary.com/dlzxiy0tl/image/upload/v1780654311/Trusted_Vedic_Astrology_Consultation_India_Bajrang_Astro_remedies_fialnt.jpg",
    link: "#"
  },
  {
    title: "Panchang",
    description: "Daily Hindu calendar for auspicious timings and muhurats.",
    image: "https://res.cloudinary.com/dlzxiy0tl/image/upload/v1780654342/Vastu_Consulting_for_Home_and_Office_India_Bajrang_Astro_panchang_dfgde3.jpg",
    link: "#"
  },
  {
    title: "Vastu Shastra",
    description: "Balance the energies of your home and office for success.",
    image: "https://res.cloudinary.com/dlzxiy0tl/image/upload/v1780654311/Palm_Reading_Expert_India_Vishal_Verma_Bajrang_Astro_vastu_bziao7.jpg",
    link: "/vastu-consulting"
  },
  {
    title: "Zodiac Signs",
    description: "Explore the traits, strengths, and weaknesses of your sign.",
    image: "https://res.cloudinary.com/dlzxiy0tl/image/upload/v1780654312/Best_Astrologer_in_Delhi_NCR_Bajrang_Astro_Vishal_Johari_zodiac_apnvil.jpg",
    link: "/rashi"
  },
  {
    title: "Spirituality",
    description: "Deepen your spiritual journey with guided practices.",
    image: "https://res.cloudinary.com/dlzxiy0tl/image/upload/v1780654344/Trusted_Vedic_Astrology_Consultation_India_Bajrang_Astro_spritiulity_elfyft.jpg",
    link: "#"
  }
];

export default function OurServicesSection() {
  return (
    <section className="w-full bg-[#fcfaf7] py-16 lg:py-24 px-4 sm:px-10 lg:px-20 border-t border-[#f0e4d8]">
      <div className="max-w-[1720px] mx-auto">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <p className="text-[#a84a5c] text-sm font-semibold tracking-[0.15em] uppercase mb-4">
            ASTROLOGY SERVICES
          </p>
          <h2 className="text-[#321c1f] text-3xl md:text-4xl lg:text-[44px] font-bold mb-4">
            Solutions For Every Aspect Of Your Life
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base leading-7">
            Explore free astrology tools and spiritual guidance including kundli, horoscope, tarot, vastu, numerology and more.
          </p>
          <div className="flex items-center justify-center mt-6 gap-2">
            <span className="w-12 h-[1px] bg-[#a84a5c]/30"></span>
            <span className="w-2 h-2 rounded-full bg-[#a84a5c]"></span>
            <span className="w-12 h-[1px] bg-[#a84a5c]/30"></span>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 xl:gap-8">
          {combinedServices.map((service, index) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (index % 4) * 0.1 }}
              key={index}
              className="group bg-white rounded-[24px] flex flex-col shadow-[0_10px_40px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_60px_rgba(168,74,92,0.1)] transition-all duration-500 overflow-hidden border-[3px] border-[#f5efeb] hover:-translate-y-2 hover:border-[#a84a5c]/30"
            >
              
              {/* Image */}
              <div className="relative h-48 w-full overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500"></div>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1 relative">
                <h3 className="text-[#3a2024] text-xl font-bold mb-3 leading-snug">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-1">
                  {service.description}
                </p>
                
                {/* Learn More Link */}
                {service.link !== "#" && (
                  <Link 
                    href={service.link}
                    className="inline-flex items-center gap-2 text-[#8e3646] font-bold text-sm mt-auto hover:text-[#b4465b] transition-colors duration-300 w-fit"
                  >
                    Learn More <FaArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                )}
                {service.link === "#" && (
                  <span className="inline-flex items-center gap-2 text-[#8e3646] font-bold text-sm mt-auto hover:text-[#b4465b] transition-colors duration-300 w-fit cursor-pointer">
                    Learn More <FaArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
