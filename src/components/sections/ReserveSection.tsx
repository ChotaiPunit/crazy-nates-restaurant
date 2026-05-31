"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CalendarCheck, ShoppingBag, ArrowRight } from "lucide-react";
import Link from "next/link";

export function ReserveSection() {
  const [selectedLocation, setSelectedLocation] = useState("johannis");

  return (
    <section id="reserve" className="py-24 lg:py-32 bg-gradient-to-br from-[#8E0000] via-[#C62828] to-[#FF6F00] relative overflow-hidden">
      {/* Background decorative */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10">
          <div className="text-[20rem] font-black leading-none text-white select-none">🌮</div>
        </div>
      </div>

      <div className="container-section relative">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 text-white text-xs font-bold tracking-widest uppercase mb-6"
          >
            <CalendarCheck size={12} />
            Reserve Your Table
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className="font-display text-4xl lg:text-5xl font-black text-white mb-4 leading-tight"
          >
            Ready for the Best
            <span className="block text-[#F9A825]">Tacos in Nürnberg?</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="text-white/80 mb-10 leading-relaxed"
          >
            Book your table at either location. Walk-ins always welcome, but reservations get
            priority seating and our best spots.
          </motion.p>

          {/* Location Selector */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
            className="flex gap-3 justify-center mb-8"
          >
            {[
              { id: "johannis", label: "Johannis" },
              { id: "woehrd", label: "Wöhrd" },
            ].map((loc) => (
              <button
                key={loc.id}
                id={`reserve-location-${loc.id}`}
                onClick={() => setSelectedLocation(loc.id)}
                className={`px-6 py-3 rounded-full font-bold text-sm transition-all ${
                  selectedLocation === loc.id
                    ? "bg-white text-[#C62828]"
                    : "bg-white/15 text-white hover:bg-white/25"
                }`}
              >
                {loc.label}
              </button>
            ))}
          </motion.div>

          {/* Reservation buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <a
              href={`tel:${selectedLocation === "johannis" ? "+4991125371158" : "+4991138438266"}`}
              id="reserve-call-btn"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-[#C62828] font-bold rounded-xl hover:bg-[#F9A825] transition-all shadow-lg"
            >
              <CalendarCheck size={18} />
              Call to Reserve
            </a>
            <a
              href="mailto:hello@crazynates.de?subject=Table Reservation"
              id="reserve-email-btn"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/15 text-white font-bold rounded-xl hover:bg-white/25 transition-all border border-white/20"
            >
              Email Us
              <ArrowRight size={16} />
            </a>
          </motion.div>

          {/* Walk-ins note */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            viewport={{ once: true }}
            className="text-white/50 text-sm mt-6"
          >
            Or just walk in — you&apos;re always welcome 🌮
          </motion.p>
        </div>
      </div>
    </section>
  );
}
