"use client"
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

const HomeSecond = () => {
    return (
        <section className="w-full py-16 bg-[#f9fafb]">
            <div className="max-w-[1720px] mx-auto px-4 md:px-[40px] xl:px-[90px] space-y-8">

                <div className="grid grid-cols-1 md:grid-cols-[54%_44%] gap-6 xl:gap-8">

                    {/* LEFT CARD - Vastu Consulting */}
                    <div className="group relative overflow-hidden rounded-[32px] p-8 md:p-12 min-h-[400px] flex flex-col justify-between bg-white border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(229,118,97,0.1)] transition-all duration-500">
                        {/* Decorative background blobs */}
                        <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#E57661] opacity-[0.03] rounded-full blur-3xl group-hover:opacity-[0.08] group-hover:scale-150 transition-all duration-700"></div>
                        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-[#775A19] opacity-[0.03] rounded-full blur-3xl group-hover:opacity-[0.08] group-hover:scale-150 transition-all duration-700"></div>

                        {/* Top Icon & Badge */}
                        <div className="relative z-10 flex items-center justify-between">
                            <div className="w-14 h-14 rounded-2xl bg-[#fff5f3] flex items-center justify-center text-[#E57661] shadow-inner group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
                                <Image
                                    src="https://res.cloudinary.com/dlzxiy0tl/image/upload/v1780734832/Palm_Reading_Expert_India_Vishal_Verma_Bajrang_Astro_icon_zxhzno.webp"
                                    alt="best astrologer bajrang astro vastu consulting vishal verma"
                                    width={28}
                                    height={28}
                                />
                            </div>
                            <span className="px-4 py-1.5 rounded-full bg-gray-50 border border-gray-100 text-[11px] font-bold text-gray-500 tracking-wider uppercase">
                                Expert Guidance
                            </span>
                        </div>

                        {/* Content */}
                        <div className="relative z-10 mt-12 md:mt-16 lg:w-[80%]">
                            <h2 className="text-3xl md:text-[34px] font-extrabold text-[#2d1f1c] mb-4 leading-tight group-hover:text-[#E57661] transition-colors duration-300">
                                Vastu Consulting
                            </h2>

                            <p className="text-gray-600 mb-8 leading-relaxed text-[15px] md:text-[16px]">
                               Balance your home, office, or factory with the five fundamental elements of nature and watch how blocked energy transforms into growth, peace, and lasting success. 
                            </p>

                            <Link href="/vastu-consulting" className="inline-flex items-center gap-3 text-white bg-[#E57661] px-7 py-3.5 rounded-xl font-medium shadow-md shadow-[#E57661]/20 hover:bg-[#d96550] hover:shadow-lg hover:shadow-[#E57661]/40 transition-all duration-300 hover:-translate-y-1">
                                Explore Vastu Services 
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                            </Link>
                        </div>

                        {/* Right Bottom Image */}
                        <Image
                            src="https://res.cloudinary.com/dumjuhrob/image/upload/v1776411820/Vastu_Consulting_daaqvl.png"
                            alt="best astrologer bajrang astro vastu consulting vishal verma"
                            width={220}
                            height={220}
                            className="absolute -bottom-4 -right-4 object-contain opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 drop-shadow-2xl hidden md:block"
                        />
                    </div>

                    {/* RIGHT CARD - Astrology Services */}
                    <div className="group relative overflow-hidden rounded-[32px] p-8 md:p-12 min-h-[400px] flex flex-col justify-between text-white shadow-lg hover:shadow-2xl transition-all duration-500">
                        {/* Background Image & Overlay */}
                        <div 
                            className="absolute inset-0 bg-cover bg-center transform group-hover:scale-110 transition-transform duration-1000"
                            style={{
                                backgroundImage: "url('https://res.cloudinary.com/dumjuhrob/image/upload/v1776411609/Astrology_Services_pekzoy.png')"
                            }}
                        ></div>
                        <div className="absolute inset-0 bg-gradient-to-br from-[#2b161b]/90 via-[#4a2630]/80 to-[#E57661]/60 group-hover:via-[#4a2630]/70 transition-all duration-500"></div>
                        
                        <div className="relative z-10 flex items-center justify-between">
                            <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500 shadow-xl">
                                <Image
                                    src="https://res.cloudinary.com/dumjuhrob/image/upload/v1776412844/Astrology_Services-icon_sf9g5z.png"
                                    alt="best astrologer bajrang astro vastu consulting vishal verma"
                                    width={28}
                                    height={28}
                                />
                            </div>
                            <span className="px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-[11px] font-bold text-white/90 tracking-wider uppercase">
                                Personalised
                            </span>
                        </div>

                        {/* CONTENT */}
                        <div className="relative z-10 mt-12 md:mt-16 lg:w-[90%]">
                            <h2 className="text-3xl md:text-[34px] font-extrabold mb-4 leading-tight text-white drop-shadow-md">
                                Astrology Services
                            </h2>

                            <p className="text-white/85 mb-8 leading-relaxed text-[15px] md:text-[16px]">
                               Unlock the secrets written in your birth chart and the lines of your hands with accurate, honest readings that guide your biggest life decisions. 
                            </p>

                            <Link href="/astrology-consulting" className="inline-flex items-center gap-3 text-[#321c1f] bg-white px-7 py-3.5 rounded-xl font-medium shadow-lg hover:bg-gray-50 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                               Explore Astrology Services 
                               <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                            </Link>
                        </div>
                    </div>

                </div>

                {/* 🔶 BOTTOM BIG CARD */}
                <div className="rounded-[32px] overflow-hidden bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex flex-col md:flex-row group hover:shadow-[0_20px_40px_rgb(229,118,97,0.1)] transition-shadow duration-500">

                    <div className='relative w-full md:w-[45%] min-h-[300px] md:min-h-auto overflow-hidden'>
                        {/* LEFT IMAGE (formerly right) */}
                        <Image
                            src="https://res.cloudinary.com/duqjiaiwk/image/upload/v1784964455/Gemstone_Spiritual_Shop_ndxyks.png"
                            alt="Bajrang Astro — Best Astrologer in India by Vishal Verma"
                            fill
                            className='object-cover transform group-hover:scale-105 transition-transform duration-1000'
                        />
                    </div>

                    {/* RIGHT TEXT (formerly left) */}
                    <div className="p-8 md:p-16 flex-1 flex flex-col justify-center items-center md:items-start text-center md:text-left relative overflow-hidden">
                        
                        {/* Subtle background element */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-b from-[#fdf3e8] to-transparent opacity-50 rounded-bl-full pointer-events-none transition-transform duration-700 group-hover:scale-110"></div>

                        <div className='inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#fdf3e8] border border-[#f5e3cc] mb-6 relative z-10'>
                            <Image
                                src="https://res.cloudinary.com/dlzxiy0tl/image/upload/v1780734833/Vastu_Consulting_for_Home_and_Office_India_Bajrang_Astro_icon_fwxmwl.webp"
                                alt="best astrologer bajrang astro vastu consulting vishal verma"
                                width={18}
                                height={18}
                                className='object-contain'
                            />
                            <p className="text-[#a6791b] font-bold text-[11px] uppercase tracking-widest">
                                Aura Enhancement
                            </p>
                        </div>

                        <h3 className="text-3xl md:text-[40px] font-extrabold text-[#2d1f1c] mb-6 leading-tight relative z-10">
                            Gemstone & Spiritual Shop
                        </h3>

                        <p className="text-gray-600 max-w-[500px] text-[15px] md:text-[17px] mb-5 leading-relaxed relative z-10">
                            From certified natural gemstones to energised brass pyramids, every product is carefully selected to strengthen your aura and support your Vastu and astrology remedies.
                        </p>

                        <p className="text-gray-500 max-w-[500px] text-[14px] md:text-[15px] mb-10 leading-relaxed font-medium relative z-10 border-l-4 border-[#E57661] pl-4">
                            All products are 100% authentic, lab-tested, and energised before delivery.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 relative z-10 w-full sm:w-auto">
                            <Link href="/shop" className="bg-[#E57661] text-white px-8 py-3.5 rounded-xl font-medium text-center shadow-md shadow-[#E57661]/20 hover:bg-[#d96550] hover:shadow-lg hover:shadow-[#E57661]/40 transition-all duration-300 hover:-translate-y-1">
                                Shop Collection
                            </Link>

                            <Link href="/shop" className="bg-white border-2 border-[#E57661] text-[#E57661] px-8 py-3.5 rounded-xl font-medium text-center hover:bg-[#E57661] hover:text-white transition-all duration-300 hover:-translate-y-1">
                                Authenticity Guide
                            </Link>
                        </div>
                    </div>

                </div>

            </div>
        </section>
    )
}

export default HomeSecond
