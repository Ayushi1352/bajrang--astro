"use client";
import Image from "next/image";
import { FaArrowRight } from "react-icons/fa";
import Link from "next/link";

export default function HomeTenth() {
  const services = [
    {
      title: "Janam Kundli Analysis",
      subtitle: "Discover Your Life's Blueprint",
      desc: "Get a deep, accurate reading of your birth chart to understand your career, health, relationships, and life path. Our expert analysis decodes the planetary alignments at your exact time of birth.",
      image: "https://res.cloudinary.com/duqjiaiwk/image/upload/v1784967945/Janam_Kundli_Analysis_pwjlsj.png",
      bgColor: "bg-[#fff7f5]",
      textColor: "text-[#E57661]",
    },
    {
      title: "Kundli Matching",
      subtitle: "The Foundation of a Happy Marriage",
      desc: "Check marriage compatibility between two people based on their birth charts — before taking the biggest decision. We analyze the Ashta-Koota milan to ensure long-term harmony.",
      image: "https://res.cloudinary.com/duqjiaiwk/image/upload/v1784967945/Kundli_Matching_ssphbd.png",
      bgColor: "bg-[#f5f8ff]",
      textColor: "text-[#4a72d4]",
    },
    {
      title: "Daily Horoscope",
      subtitle: "Your Daily Cosmic Guidance",
      desc: "Know what the planets have planned for you today in career, love, health, and finances, and make smarter decisions. Start your day with clarity and confidence.",
      image: "https://res.cloudinary.com/duqjiaiwk/image/upload/v1784967952/Daily_Horoscope_eaxuas.png",
      bgColor: "bg-[#f5fffa]",
      textColor: "text-[#1db383]",
    },
    {
      title: "Palm Reading",
      subtitle: "The Future is in Your Hands",
      desc: "Your hands reveal your future. Get an expert Hast Rekha analysis for career, marriage, wealth, and timeline. Discover hidden talents and upcoming opportunities.",
      image: "https://res.cloudinary.com/duqjiaiwk/image/upload/v1784967946/Palm_Reading_itruug.png",
      bgColor: "bg-[#fbf4ff]",
      textColor: "text-[#9b51e0]",
    },
  ];

  return (
    <section className="bg-white py-24 xl:py-32 overflow-hidden border-t border-gray-100">
      <div className="max-w-[1720px] mx-auto px-6 md:px-12 xl:px-[90px]">
        
        {/* Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-8 mb-16 xl:mb-28">
          <div className="max-w-3xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-[2px] bg-[#E57661]"></div>
              <span className="text-[#E57661] text-sm md:text-base font-bold tracking-[0.2em] uppercase">
                Discover Your Path
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-[56px] font-extrabold text-[#2d1f1c] leading-[1.2]">
              Unlock the Secrets <br className="hidden lg:block" />
              of Your Stars
            </h2>
          </div>
          <p className="text-gray-500 text-base md:text-lg max-w-xl lg:max-w-md leading-relaxed border-l-2 border-gray-100 pl-6 mt-4 lg:mt-0">
            Explore ancient Vedic wisdom transformed into actionable guidance for your modern life challenges.
          </p>
        </div>

        {/* Alternating Layout (Zig-Zag) */}
        <div className="space-y-24 xl:space-y-40">
          {services.map((item, index) => {
            const isEven = index % 2 === 0;
            return (
              <div 
                key={index} 
                className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-stretch gap-12 lg:gap-24 group`}
              >
                
                {/* Image Side */}
                <div className="w-full lg:w-1/2 relative flex flex-col">
                  <div className={`w-full h-[300px] sm:h-[400px] lg:h-auto lg:flex-1 lg:min-h-[350px] rounded-[40px] overflow-hidden relative ${item.bgColor} shadow-[0_8px_30px_rgb(0,0,0,0.04)] group-hover:shadow-[0_20px_40px_rgba(229,118,97,0.12)] transition-shadow duration-700`}>
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                  </div>
                </div>

                {/* Content Side */}
                <div className="w-full lg:w-1/2 flex flex-col justify-center">
                  <span className={`${item.textColor} font-bold tracking-widest uppercase text-sm mb-4`}>
                    {item.subtitle}
                  </span>
                  
                  <h3 className="text-3xl md:text-[42px] font-extrabold text-[#2d1f1c] mb-6 leading-tight">
                    {item.title}
                  </h3>
                  
                  <p className="text-gray-600 text-lg md:text-[19px] leading-relaxed mb-10 max-w-lg">
                    {item.desc}
                  </p>
                  
                  <Link href="#" className="inline-flex items-center gap-4 text-[#2d1f1c] font-bold text-lg hover:text-[#E57661] transition-colors duration-300 w-fit group/btn">
                    <span>Explore Service</span>
                    <div className="w-12 h-12 rounded-full border-2 border-gray-200 flex items-center justify-center group-hover/btn:border-[#E57661] group-hover/btn:bg-[#E57661] group-hover/btn:text-white transition-all duration-300">
                      <FaArrowRight className="transform group-hover/btn:-rotate-45 transition-transform duration-300" />
                    </div>
                  </Link>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
