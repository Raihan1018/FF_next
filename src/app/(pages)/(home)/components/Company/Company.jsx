"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";


import Global from "@/app/assets/Company/Global.png";
import GOTS from "@/app/assets/Company/GOTS.png";
import TextileExchange from "@/app/assets/Company/TextileExchange.png";
import ISO from "@/app/assets/Company/ISO.png";
import Higg from "@/app/assets/Company/Higg.png";

const Company = () => {
  const logos = [Global, GOTS, TextileExchange, ISO, Higg];

  // Double the array for a seamless infinite loop
  const duplicatedLogos = [...logos, ...logos];

  return (
    <div className="max-w-7xl mx-auto bg-[#243B5C] rounded-[2rem] md:rounded-[3rem] p-8 md:p-16 shadow-2xl overflow-hidden relative mb-5">
      {/* Gradient Overlays for "Fade-out" edge effect */}
      <div className="absolute inset-y-0 left-0 w-20 md:w-40 bg-gradient-to-r from-[#243B5C] to-transparent z-10 pointer-events-none"></div>
      <div className="absolute inset-y-0 right-0 w-20 md:w-40 bg-gradient-to-l from-[#243B5C] to-transparent z-10 pointer-events-none"></div>

      <div className="flex">
        <motion.div
          className="flex flex-none gap-16 md:gap-32 items-center"
          animate={{
            x: ["0%", "-50%"],
          }}
          transition={{
            ease: "linear",
            duration: 25, // Slightly slowed down for better readability
            repeat: Infinity,
          }}
        >
          {duplicatedLogos.map((logo, index) => (
            <div
              key={index}
              className="flex-none w-32 md:w-48 h-20 md:h-28 flex items-center justify-center grayscale hover:grayscale-0 brightness-200 transition-all duration-500"
            >
              <Image
                src={logo}
                alt={`Certification Logo ${index}`}
                className="object-contain pointer-events-none"
                
                priority={index < 5}
              />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Company;
