"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Calendar, Clock, Tag, ArrowRight, Mic2, Trophy } from "lucide-react";
import { events } from "@/data/events";
import type { Event } from "@/lib/types";
import Link from "next/link";

function EventCard({ event, featured = false }: { event: Event; featured?: boolean }) {
  const iconMap: Record<string, React.ReactNode> = {
    "taco-tuesday": <span className="text-2xl">🌮</span>,
    "trivia-night": <Trophy size={24} className="text-[#F9A825]" />,
    "standup-comedy": <Mic2 size={24} className="text-[#EF5350]" />,
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className={`card-glass overflow-hidden group ${
        featured ? "md:col-span-2 xl:col-span-1" : ""
      }`}
    >
      {/* Image */}
      <div className="relative h-52 lg:h-64 overflow-hidden">
        <Image
          src={event.image}
          alt={event.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1E1E1E] via-[#1E1E1E]/40 to-transparent" />

        {/* Icon badge */}
        <div className="absolute top-4 left-4 w-12 h-12 rounded-xl bg-[#1E1E1E]/80 backdrop-blur-sm flex items-center justify-center">
          {iconMap[event.id]}
        </div>

        {/* Price/Free tag */}
        {event.price && (
          <div className="absolute top-4 right-4 px-3 py-1.5 bg-[#C62828] rounded-full text-xs font-bold text-white">
            {event.price}
          </div>
        )}
        {!event.price && (
          <div className="absolute top-4 right-4 px-3 py-1.5 bg-[#2E7D32] rounded-full text-xs font-bold text-white">
            Free Entry
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex flex-wrap gap-1.5 mb-3">
          {event.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-white/5 text-white/50 border border-white/8"
            >
              {tag}
            </span>
          ))}
        </div>

        <h3 className="text-xl font-black text-white mb-1 group-hover:text-[#F9A825] transition-colors">
          {event.title}
        </h3>
        <p className="text-sm text-[#F9A825] font-semibold mb-3">{event.subtitle}</p>

        <div className="flex flex-wrap gap-4 mb-4 text-sm text-white/50">
          <span className="flex items-center gap-1.5">
            <Calendar size={14} className="text-[#F9A825]" />
            {event.day}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock size={14} className="text-[#F9A825]" />
            {event.time}
          </span>
        </div>

        <p className="text-sm text-white/55 leading-relaxed mb-5 line-clamp-3">
          {event.description}
        </p>

        <Link
          href={event.ctaHref}
          id={`event-cta-${event.id}`}
          className="inline-flex items-center gap-2 text-sm font-bold text-[#F9A825] hover:gap-3 transition-all"
        >
          {event.ctaLabel}
          <ArrowRight size={16} />
        </Link>
      </div>
    </motion.article>
  );
}

export function EventsSection() {
  return (
    <section id="events" className="py-24 lg:py-32 bg-[#181818]">
      <div className="container-section">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-14 gap-6">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="section-tag"
            >
              <span>🎤</span>
              <span>Events & Nights</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
              className="section-heading"
            >
              More Than
              <span className="text-gradient-red block">Just Food</span>
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="text-white/55 max-w-md leading-relaxed"
          >
            Weekly events, monthly comedy nights, and Taco Tuesday deals that make us the most fun
            restaurant in Nürnberg.
          </motion.p>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {events.map((event) => (
            <EventCard key={event.id} event={event} featured={event.featured} />
          ))}
        </div>

        {/* Comedy CTA highlight */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-16 rounded-2xl overflow-hidden relative"
        >
          <div className="absolute inset-0">
            <Image
              src="/comedy.png"
              alt="Stand-up comedy night at Crazy Nate's"
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#1E1E1E] via-[#1E1E1E]/80 to-transparent" />
          </div>

          <div className="relative p-10 lg:p-16 max-w-xl">
            <div className="section-tag mb-4">
              <Mic2 size={12} />
              <span>Major Highlight</span>
            </div>
            <h3 className="font-display text-3xl lg:text-4xl font-black text-white mb-4">
              Nürnberg&apos;s Funniest Night
              <span className="text-gradient-yellow block">Stand-Up Comedy</span>
            </h3>
            <p className="text-white/65 leading-relaxed mb-8">
              Every last Friday of the month, we host international and local stand-up comedians
              performing in English &amp; German. Limited seats. Book early.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="#tickets" id="comedy-tickets-btn" className="btn-primary">
                <Tag size={16} />
                Buy Tickets — €15
              </Link>
              <Link href="#reserve" className="btn-secondary">
                Reserve for Next Show
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
