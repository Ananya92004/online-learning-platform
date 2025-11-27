"use client";

import React from "react";
import { motion } from "motion/react";
import { BackgroundRippleEffect } from "@/components/ui/background-ripple-effect";


function Hero() {
  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Background ripple effect */}
      <BackgroundRippleEffect
        className="absolute inset-0 z-0"
        rows={8}      // optional: adjust for more/less cells
        cols={27}     // optional
        cellSize={56} // optional: default size of each ripple cell
      />

      {/* Hero content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 py-10 md:py-20">

        {/* Headings */}
        <h1 className="mx-auto max-w-4xl text-center text-2xl font-bold text-gray-800 md:text-4xl lg:text-7xl dark:text-slate-300">
          {"Unlock your Potential with"
            .split(" ")
            .map((word, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, filter: "blur(4px)", y: 10 }}
                animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1, ease: "easeInOut" }}
                className="mr-2 inline-block"
              >
                {word}
              </motion.span>
            ))}
        </h1>

        <h1 className="mx-auto max-w-4xl text-center text-2xl font-bold text-primary md:text-4xl lg:text-7xl dark:text-slate-300">
          {" AI-Powered Learning"
            .split(" ")
            .map((word, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, filter: "blur(4px)", y: 10 }}
                animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1, ease: "easeInOut" }}
                className="mr-2 inline-block"
              >
                {word}
              </motion.span>
            ))}
        </h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.8 }}
          className="mx-auto max-w-xl py-4 text-center text-lg font-normal text-neutral-600 dark:text-neutral-400"
        >
          Experience personalised learning path, instant feedbacks, and intelligent insights.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 1 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <button className="w-60 transform rounded-lg bg-primary px-6 py-2 font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200">
            Start Now
          </button>
          <button className="w-60 transform rounded-lg border border-gray-300 bg-white px-6 py-2 font-medium text-black transition-all duration-300 hover:-translate-y-0.5 hover:bg-gray-100 dark:border-gray-700 dark:bg-black dark:text-white dark:hover:bg-gray-900">
            Learn More
          </button>
        </motion.div>

      </div>
    </div>
  );
}

export default Hero;
