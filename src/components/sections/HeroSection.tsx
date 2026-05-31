"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowDown, CalendarCheck, ShoppingBag, Star } from "lucide-react";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
};

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      aria-label="Hero section"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero-bg.png"
          alt="Crazy Nate's West Coast Mexican Restaurant interior"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 hero-overlay" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1E1E1E]/40 via-transparent to-[#1E1E1E]" />
      </div>

      {/* Floating decorative elements */}
      <div className="absolute top-1/4 right-10 lg:right-24 z-10 hidden lg:block">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="w-24 h-24 rounded-full border-2 border-[#F9A825]/20 flex items-center justify-center"
        >
          <span className="text-4xl">🌮</span>
        </motion.div>
      </div>

      {/* Main content */}
      <div className="container-section relative z-10 pt-24 pb-16">
        <div className="max-w-3xl">
          {/* Tag line */}
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="section-tag mb-6"
          >
            <Star size={12} fill="currentColor" />
            <span>Nürnberg's #1 West Coast Mexican</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            {...fadeUp}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black leading-[1.05] text-white mb-6"
          >
            Authentic
            <span className="block text-gradient-yellow">West Coast</span>
            <span className="block">Mexican Food</span>
            <span className="block text-3xl sm:text-4xl lg:text-5xl font-bold text-white/70 mt-2">
              in Nürnberg
            </span>
          </motion.h1>

          {/* Sub-headline */}
          <motion.p
            {...fadeUp}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="text-lg sm:text-xl text-white/75 max-w-xl mb-10 leading-relaxed"
          >
            Tacos, Burritos, Margaritas — and the best Trivia Nights &amp;{" "}
            <span className="text-[#F9A825] font-semibold">Stand-Up Comedy</span> in town.
          </motion.p>

          {/* CTAs */}
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="flex flex-wrap gap-4 mb-12"
          >
            <Link
              href="#reserve"
              id="hero-reserve-btn"
              className="btn-primary group"
            >
              <CalendarCheck size={18} className="group-hover:scale-110 transition-transform" />
              Reserve a Table
            </Link>
            <Link
              href="#order"
              id="hero-order-btn"
              className="btn-secondary group"
            >
              <ShoppingBag size={18} className="group-hover:scale-110 transition-transform" />
              Order Delivery
            </Link>
          </motion.div>

          {/* Social Proof */}
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.65 }}
            className="flex flex-wrap items-center gap-6"
          >
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {["DM", "SK", "JT"].map((initials) => (
                  <div
                    key={initials}
                    className="w-8 h-8 rounded-full bg-gradient-to-br from-[#C62828] to-[#F9A825] flex items-center justify-center text-xs font-bold text-white border-2 border-[#1E1E1E]"
                  >
                    {initials}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex text-[#F9A825] text-sm">
                  {"★".repeat(5)}
                </div>
                <p className="text-xs text-white/50">500+ 5-star reviews</p>
              </div>
            </div>

            <div className="h-8 w-px bg-white/10 hidden sm:block" />

            <div className="flex gap-4 text-sm text-white/50">
              <span>
                <span className="text-white font-bold">2</span> Locations
              </span>
              <span>
                <span className="text-white font-bold">3</span> Events/Week
              </span>
              <span>
                <span className="text-white font-bold">€2.50</span> Taco Tuesdays
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-xs tracking-widest uppercase text-white/30 font-semibold">Scroll</span>
        <ArrowDown size={16} className="text-white/30 animate-scroll-bounce" />
      </motion.div>

      {/* Floating reservation pill — mobile */}
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, type: "spring", damping: 20 }}
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 lg:hidden"
      >
        <Link
          href="#reserve"
          className="flex items-center gap-2 px-6 py-3 rounded-full bg-[#C62828] text-white font-bold text-sm shadow-2xl shadow-[#C62828]/40 animate-pulse-glow"
        >
          <CalendarCheck size={16} />
          Reserve a Table
        </Link>
      </motion.div>
    </section>
  );
}
