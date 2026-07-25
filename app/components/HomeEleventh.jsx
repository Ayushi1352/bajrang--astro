"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export default function HomeEleventh() {
    return (
        <section className="relative w-full py-6 md:py-10 flex items-center overflow-hidden bg-[#B8645F]">

            {/* Content */}
            <div className="max-w-[1720px] mx-auto px-[20px] xl:px-[90px] w-full grid grid-cols-1 lg:grid-cols-[60%_40%] gap-10 items-center">

                {/* LEFT TEXT */}
                <div className="text-white space-y-6 xl:px-0 px-4 sm:px-10 flex flex-col items-center text-center lg:items-start lg:text-left relative z-20">
                    <h6 className="text-3xl sm:text-4xl md:text-5xl max-w-[600px] font-[500] leading-tight">
                        Discover What the Stars & Your Hands Reveal About Your Future

                    </h6>

                    <p className="text-sm sm:text-base md:text-2xl text-white leading-relaxed max-w-[600px]">
                        At <span className="font-semibold text-white">Bajrang Astro</span>, every <span className="font-semibold text-white">Janam Kundli</span> and <span className="font-semibold text-white">palm reading</span> session is deeply personal. We don't give generic predictions, we study your unique planetary positions and hand lines to give you honest, accurate guidance that actually helps you make better life decisions.
                    </p>
                </div>

                {/* RIGHT IMAGE */}
                <div className="relative flex justify-center lg:justify-end items-center h-full w-full">
                    
                    {/* Container for centering the wheel and hand */}
                    <div className="relative flex items-center justify-center w-full max-w-[320px] aspect-square sm:max-w-[400px] md:max-w-[500px] lg:max-w-[550px]">
                        
                        {/* Spinning Wheel */}
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                            className="absolute inset-0 opacity-80"
                        >
                            <Image
                                src="https://res.cloudinary.com/duqjiaiwk/image/upload/v1784809445/wheel_1_lxhrup.png"
                                alt="Zodiac Wheel"
                                fill
                                className="object-contain "
                            />
                        </motion.div>

                        {/* Hand Image (Centered) */}
                        <div className="relative w-[85%] h-[85%] z-10 ml-[20px] drop-shadow-2xl">
                            <Image
                                src="https://res.cloudinary.com/dlzxiy0tl/image/upload/v1780988346/Trusted_Vedic_Astrology_Consultation_India_Bajrang_Astro_kmyc8z.webp"
                                alt="Palm Reading Expert India — Vishal Verma Bajrang Astro"
                                fill
                                className="object-contain"
                            />
                        </div>

                    </div>
                </div>

            </div>
        </section>
    );
}