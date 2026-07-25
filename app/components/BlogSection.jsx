"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { blogs } from "../blogs/data";

export default function BlogSection() {
  // Take the first 3 blogs
  const recentBlogs = blogs.slice(0, 3);

  return (
    <section className="w-full bg-[#fcfaf7] py-16 lg:py-24 px-4 sm:px-10 lg:px-20 relative overflow-hidden">
      {/* Optional faint background texture */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://res.cloudinary.com/duqjiaiwk/image/upload/v1784810205/wheel_image_lclayo.png')] bg-center bg-cover mix-blend-multiply"></div>
      
      <div className="max-w-[1720px] mx-auto grid grid-cols-1 lg:grid-cols-[30%_65%] gap-12 lg:gap-[5%] items-center relative z-10">
        
        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="w-full flex flex-col items-start"
        >
          <p className="text-[#e57661] text-sm font-bold tracking-[0.15em] uppercase mb-4">
            OUR BLOG
          </p>
          <h2 className="text-[#321c1f] text-3xl md:text-4xl lg:text-[42px] font-bold leading-[1.2] mb-6">
            Astrology Insights & Latest Updates
          </h2>
          <p className="text-gray-600 text-base leading-relaxed mb-8">
            Read our latest blogs on astrology, zodiac signs, remedies, planetary effects and more.
          </p>
          <Link 
            href="/blogs"
            className="inline-flex bg-[#e57661] hover:bg-[#d58b68] text-white font-medium px-8 py-3 rounded-lg shadow-lg hover:shadow-[0_10px_20px_rgba(229,118,97,0.2)] transition-all duration-300"
          >
            View All Blogs
          </Link>
        </motion.div>

        {/* RIGHT CONTENT: BLOG CARDS */}
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6">
          {recentBlogs.map((blog, index) => (
            <motion.div
              key={blog.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="bg-white rounded-xl overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.08)] border border-[#f5efeb] flex flex-col group cursor-pointer"
            >
              <Link href={`/blogs/${blog.slug}`} className="flex flex-col h-full">
                <div className="relative w-full aspect-[4/3] overflow-hidden">
                  <Image 
                    src={blog.thumbImage}
                    alt={blog.title}
                    layout="fill"
                    objectFit="cover"
                    className="group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 sm:p-6 flex flex-col flex-grow">
                  <h3 className="text-[#321c1f] text-lg font-bold leading-snug mb-4 line-clamp-2 group-hover:text-[#e57661] transition-colors duration-300">
                    {blog.title}
                  </h3>
                  <div className="mt-auto flex items-center text-xs font-medium text-gray-500 uppercase tracking-wide">
                    <span>{blog.date}</span>
                    <span className="mx-2">•</span>
                    <span className="text-[#e57661]">Astrology</span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
