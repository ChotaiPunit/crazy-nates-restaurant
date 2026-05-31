"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Users, Leaf, Globe, Heart } from "lucide-react";

const values = [
  {
    icon: <Leaf size={22} className="text-[#4CAF50]" />,
    title: "Fresh & Local",
    description: "We source the freshest ingredients daily. Every tortilla is made in-house. Every salsa is made from scratch.",
  },
  {
    icon: <Globe size={22} className="text-[#F9A825]" />,
    title: "International Team",
    description: "Our kitchen brings together chefs from Mexico, California, and Germany — each contributing authentic flavor.",
  },
  {
    icon: <Users size={22} className="text-[#C62828]" />,
    title: "Community First",
    description: "From Trivia Nights to Comedy Shows, we're more than a restaurant. We're Nürnberg's community hub.",
  },
  {
    icon: <Heart size={22} className="text-[#FF6F00]" />,
    title: "Made with Love",
    description: "Every dish is crafted with passion. California soul meets German precision — the result? Pure magic.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-[#1A1A1A]">
      <div className="container-section">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <div className="section-tag">
              <span>🌊</span>
              <span>Our Story</span>
            </div>
            <h2 className="section-heading mb-6">
              California Soul.
              <span className="text-gradient-yellow block">Nürnberg Heart.</span>
            </h2>
            <div className="divider" />
            <div className="space-y-4 text-white/65 leading-relaxed">
              <p>
                Crazy Nate&apos;s was born from a simple obsession: the best tacos Nate ever ate were
                on a beach in Ensenada, Baja California — paper plates, plastic chairs, and flavors
                that changed everything.
              </p>
              <p>
                Years later, Nate found himself in Nürnberg — a city he fell in love with, but one
                desperately missing authentic West Coast Mexican food. So he built it himself.
              </p>
              <p>
                Today, Crazy Nate&apos;s has two locations, hundreds of regulars, and a growing
                reputation for the best stand-up comedy nights in Franconia. Our motto hasn&apos;t
                changed:{" "}
                <span className="text-[#F9A825] font-semibold italic">
                  &ldquo;Ride Bikes. Drink Beer. Eat Tacos.&rdquo;
                </span>
              </p>
            </div>

            {/* Values Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-10">
              {values.map((v, i) => (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="card-glass p-5 transition-all"
                >
                  <div className="mb-3">{v.icon}</div>
                  <h3 className="text-sm font-bold text-white mb-1.5">{v.title}</h3>
                  <p className="text-xs text-white/50 leading-relaxed">{v.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Images */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Main image */}
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5]">
              <Image
                src="/interior.png"
                alt="Crazy Nate's vibrant restaurant interior with guests"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1E1E1E]/50 to-transparent" />
            </div>

            {/* Floating stat card */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-6 card-glass p-5 rounded-2xl border border-[#F9A825]/20"
            >
              <p className="text-3xl font-black text-white mb-0.5">500+</p>
              <p className="text-xs text-white/50 font-semibold">5-star Google reviews</p>
              <div className="flex text-[#F9A825] mt-1 text-sm">{"★".repeat(5)}</div>
            </motion.div>

            {/* Floating badge */}
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -top-4 -right-4 bg-[#C62828] text-white px-4 py-3 rounded-2xl shadow-lg"
            >
              <p className="text-xs font-bold">Since</p>
              <p className="text-2xl font-black leading-none">2019</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
