"use client";
import Image from "next/image";
import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { motion } from "framer-motion";
export default function HeroNewSection() {
  return (
    <section
      aria-label="Bajrang Astro — Best Astrologer in India by Vishal Verma"
      className="
    relative w-full min-h-[450px] lg:min-h-[450px] xl:py-12 md:py-16 lg:py-20 flex items-center justify-center text-white 
    bg-[url('https://res.cloudinary.com/duqjiaiwk/image/upload/v1784806712/hero_banner_nnupbv.png')] bg-cover bg-center
  "
    >
      {/* Optional dark overlay if text is hard to read */}
      <div className="absolute inset-0 bg-[rgb(229,118,97)]/0"></div>


      <div className="relative z-10 max-w-[1720px] mx-auto px-[20px] xl:px-[90px] w-full flex flex-col lg:flex-row items-center justify-between text-center lg:text-left md:gap-10">
        {/* LEFT CONTENT */}
        <div className="w-full md:px-0 px-4 xl:pb-0 pb-10 lg:w-1/2 text-center lg:text-left">
          {/* Only small screen background */}
          <div className="bg-black/40 backdrop-blur-[2px] p-5 rounded-2xl lg:bg-transparent lg:backdrop-blur-0 lg:p-0">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-white text-2xl sm:text-3xl lg:text-[40px] max-w-[690px] font-[500] leading-tight"
            >
              Trusted Astrologer in India
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-[#FFFFFF] mt-4 text-[18px] sm:text-base lg:text-[24px] xl:max-w-[500px]"
            >
              Transform Your Space with Vastu Align Your Life with Astrology
            </motion.p>

            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-white mt-4 text-sm md:text-base lg:text-[18px] leading-relaxed xl:max-w-[550px] opacity-90 font-[300]"
            >
              With 15+ years of experience,{" "}
              <span className="font-semibold">Vishal Verma</span> at{" "}
              <span className="font-semibold">Bajrang Astro</span> has helped
              1000+ families and businesses across India find clarity, peace,
              and real growth through Janam Kundli, Palm Reading, and expert
              Vastu Consulting.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mt-6 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <a
                href="https://calendly.com/bajrangastroofficial/7min"
                target="_blank"
                rel="noopener noreferrer"
                className="flex text-[21px] cursor-pointer items-center justify-center gap-2 bg-[#e07a5f] border border-[#e07a5f] hover:bg-white hover:text-black transition px-6 py-2 rounded-lg font-[400]"
              >
                <FaPhoneAlt />
                Book a Call
              </a>

              <a
                href="https://wa.me/917042600873"
                target="_blank"
                rel="noopener noreferrer"
                className="w-auto flex text-[21px] cursor-pointer items-center justify-center gap-2 border border-white px-6 py-2 rounded-lg hover:bg-white hover:text-black transition"
              >
                <FaWhatsapp size={26} />
                Chat on WhatsApp
              </a>
            </motion.div>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="w-full lg:w-[650px] flex justify-center lg:justify-end relative mt-10 lg:mt-0 lg:-mr-12 xl:-mr-20">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          >
            <Image
              src="https://res.cloudinary.com/duqjiaiwk/image/upload/v1784810205/wheel_image_lclayo.png"
              alt="Hero Banner Image"
              width={800}
              height={800}
              className="w-[90%] max-w-[400px] sm:max-w-[500px] lg:max-w-[650px] lg:w-[650px] h-auto object-contain drop-shadow-[0_0_20px_rgba(229,118,97,0.3)] mx-auto lg:mx-0"
              priority
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
