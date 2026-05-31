"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Users, Building2, PartyPopper, Heart, ChevronRight, ArrowRight } from "lucide-react";
import Link from "next/link";

const services = [
  {
    icon: <Building2 size={22} className="text-[#F9A825]" />,
    title: "Corporate Events",
    description: "Team lunches, client dinners, company celebrations. We handle everything.",
  },
  {
    icon: <Users size={22} className="text-[#4CAF50]" />,
    title: "Team Building",
    description: "Cook tacos together, compete in trivia, or book a private comedy night.",
  },
  {
    icon: <PartyPopper size={22} className="text-[#EF5350]" />,
    title: "Private Parties",
    description: "Birthdays, anniversaries, milestones. Make it unforgettable.",
  },
  {
    icon: <Heart size={22} className="text-[#FF6F00]" />,
    title: "Off-Site Catering",
    description: "We bring the full Crazy Nate's experience to your venue. Anywhere in Nürnberg.",
  },
];

export function CateringSection() {
  return (
    <section id="catering" className="py-24 lg:py-32 bg-[#1E1E1E] relative overflow-hidden">
      {/* Background decorative */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-1/4 -right-1/4 w-1/2 h-1/2 rounded-full bg-[#C62828]/5 blur-3xl" />
        <div className="absolute -bottom-1/4 -left-1/4 w-1/2 h-1/2 rounded-full bg-[#F9A825]/5 blur-3xl" />
      </div>

      <div className="container-section relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
              <Image
                src="/catering.png"
                alt="Crazy Nate's catering setup at a corporate event"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-[#C62828]/20 to-transparent mix-blend-multiply" />
            </div>

            {/* Stats */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-8 -right-4 lg:-right-8 card-glass p-6 rounded-2xl border border-[#F9A825]/15"
            >
              <p className="text-4xl font-black text-white mb-0.5">100+</p>
              <p className="text-xs text-white/50 font-semibold">Events Catered</p>
              <p className="text-xs text-[#F9A825] mt-1">⭐ Always 5-star</p>
            </motion.div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="section-tag">
              <span>🎉</span>
              <span>Catering & Private Events</span>
            </div>
            <h2 className="section-heading mb-4">
              Bring Crazy Nate&apos;s
              <span className="text-gradient-yellow block">To Your Event</span>
            </h2>
            <div className="divider" />
            <p className="text-white/60 leading-relaxed mb-10">
              Whether it&apos;s 10 people or 500, we bring the full West Coast Mexican experience to
              your venue. Fresh tacos, handcrafted cocktails, and a team that makes every event
              unforgettable.
            </p>

            {/* Services */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {services.map((s, i) => (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="card-glass p-4 rounded-xl"
                >
                  <div className="mb-2">{s.icon}</div>
                  <h3 className="font-bold text-white text-sm mb-1">{s.title}</h3>
                  <p className="text-xs text-white/45 leading-relaxed">{s.description}</p>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <Link
                href="#contact"
                id="catering-inquire-btn"
                className="btn-primary"
              >
                Request Catering
                <ArrowRight size={16} />
              </Link>
              <Link href="#contact" className="btn-secondary">
                Ask a Question
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
