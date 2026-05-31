"use client";

import { motion } from "framer-motion";
import { Gift, CreditCard, Smartphone, ArrowRight } from "lucide-react";
import Link from "next/link";

const amounts = [25, 50, 75, 100, 150, 200];

export function GiftCardsSection() {
  return (
    <section id="giftcards" className="py-24 lg:py-32 bg-[#181818] relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-[#F9A825]/4 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-[#C62828]/4 blur-3xl" />
      </div>

      <div className="container-section relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <div className="section-tag">
              <Gift size={12} />
              <span>Gift Cards</span>
            </div>
            <h2 className="section-heading mb-4">
              Give Tacos.
              <span className="text-gradient-yellow block">Make Friends.</span>
            </h2>
            <div className="divider" />
            <p className="text-white/60 leading-relaxed mb-8">
              The perfect gift for any occasion. Crazy Nate&apos;s digital gift cards are delivered
              instantly to any email. Choose any amount — your recipient picks the tacos.
            </p>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
              {[
                { icon: <Smartphone size={20} className="text-[#F9A825]" />, label: "Instant Digital Delivery" },
                { icon: <CreditCard size={20} className="text-[#4CAF50]" />, label: "Custom Amounts" },
                { icon: <Gift size={20} className="text-[#EF5350]" />, label: "Never Expires" },
              ].map((f) => (
                <div key={f.label} className="card-glass p-4 rounded-xl text-center">
                  <div className="flex justify-center mb-2">{f.icon}</div>
                  <p className="text-xs font-semibold text-white/70">{f.label}</p>
                </div>
              ))}
            </div>

            <Link
              href="#purchase-gift-card"
              id="giftcard-buy-btn"
              className="btn-yellow inline-flex"
            >
              <Gift size={18} />
              Buy a Gift Card
              <ArrowRight size={16} />
            </Link>
          </motion.div>

          {/* Right: Card Visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Gift Card UI Mockup */}
            <motion.div
              animate={{ rotateY: [0, 5, 0, -5, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformStyle: "preserve-3d" }}
              className="relative max-w-sm mx-auto"
            >
              {/* Card */}
              <div className="relative rounded-3xl overflow-hidden aspect-[16/9] bg-gradient-to-br from-[#C62828] via-[#8E0000] to-[#1E1E1E] p-8 shadow-2xl shadow-[#C62828]/30">
                {/* Card decorative */}
                <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-white/5 -translate-x-6 -translate-y-12" />
                <div className="absolute bottom-0 left-0 w-32 h-32 rounded-full bg-[#F9A825]/10 translate-x-4 translate-y-8" />

                {/* Card content */}
                <div className="relative z-10 h-full flex flex-col justify-between">
                  <div>
                    <p className="text-[10px] font-bold tracking-widest text-white/50 uppercase mb-1">
                      West Coast Mexican
                    </p>
                    <p className="text-2xl font-black text-white font-display">
                      Crazy Nate&apos;s
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-white/40 mb-1">Gift Card Value</p>
                    <p className="text-4xl font-black text-[#F9A825]">€50</p>
                  </div>
                </div>
              </div>

              {/* Amount selector */}
              <div className="mt-6">
                <p className="text-sm font-semibold text-white/60 mb-3 text-center">Popular Amounts</p>
                <div className="grid grid-cols-3 gap-2">
                  {amounts.map((amount) => (
                    <button
                      key={amount}
                      className={`py-2 rounded-lg text-sm font-bold border transition-all ${
                        amount === 50
                          ? "bg-[#C62828] border-[#C62828] text-white"
                          : "bg-white/5 border-white/10 text-white/60 hover:bg-white/10 hover:border-white/20"
                      }`}
                    >
                      €{amount}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
