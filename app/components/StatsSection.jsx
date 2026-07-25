"use client";
import React, { useEffect, useRef, useState } from "react";
import { FaRegSmile, FaRegStar, FaRegHeart, FaAward } from "react-icons/fa";
import { motion, useInView, animate } from "framer-motion";

const stats = [
  {
    icon: <FaRegSmile size={40} />,
    value: 10000,
    suffix: "+",
    label: "Happy Clients",
  },
  {
    icon: <FaRegStar size={40} />,
    value: 15,
    suffix: "+",
    label: "Years of Experience",
  },
  {
    icon: <FaRegHeart size={40} />,
    value: 98,
    suffix: "%",
    label: "Positive Feedback",
  },
  {
    icon: <FaAward size={40} />,
    value: 500,
    suffix: "+",
    label: "Expert Remedies",
  },
];

function AnimatedCounter({ value, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (inView) {
      const controls = animate(0, value, {
        duration: 3,
        ease: "easeOut",
        repeat: Infinity,
        repeatType: "loop",
        repeatDelay: 0.5,
        onUpdate: (latest) => {
          setDisplayValue(Math.floor(latest));
        }
      });
      return () => controls.stop();
    }
  }, [inView, value]);

  return (
    <span ref={ref}>
      {displayValue.toLocaleString()}{suffix}
    </span>
  );
}

export default function StatsSection() {
  return (
    <section className="w-full bg-gradient-to-r from-[#e07a5f] to-[#d58b68] relative py-12 lg:py-16 overflow-hidden">
      {/* Optional faint texture or decoration */}
      <div className="absolute inset-0 opacity-[0.1] pointer-events-none bg-[url('https://res.cloudinary.com/duqjiaiwk/image/upload/v1784810205/wheel_image_lclayo.png')] bg-center bg-cover mix-blend-overlay"></div>

      <div className="max-w-[1500px] mx-auto px-4 sm:px-10 lg:px-20 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-x-0 md:divide-x md:divide-white/30">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col items-center justify-center text-center px-4"
            >
              <div className="text-white drop-shadow-md mb-4">
                {stat.icon}
              </div>
              <h3 className="text-white text-3xl md:text-4xl lg:text-[42px] font-bold mb-2 drop-shadow-md">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </h3>
              <p className="text-white/90 text-sm md:text-base font-medium">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
