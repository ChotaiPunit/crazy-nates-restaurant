"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Navigation, CalendarCheck, ChevronRight, Star } from "lucide-react";
import { locations } from "@/data/locations";
import Link from "next/link";

function LocationCard({ location, index }: { location: typeof locations[number]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      viewport={{ once: true }}
      className="card-glass p-8 rounded-2xl relative overflow-hidden group"
    >
      {/* Decorative background number */}
      <span className="absolute top-4 right-6 font-black text-8xl text-white/3 select-none leading-none">
        {index + 1}
      </span>

      {/* Location badge */}
      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#C62828]/15 border border-[#C62828]/25 text-[#EF5350] text-xs font-bold mb-6">
        <MapPin size={11} />
        {location.neighborhood} — Location {index + 1}
      </div>

      <h3 className="text-2xl font-black text-white mb-1.5 font-display group-hover:text-[#F9A825] transition-colors">
        {location.neighborhood}
      </h3>
      <p className="text-sm text-white/50 mb-6">
        {location.address}, {location.postalCode} {location.city}
      </p>

      {/* Hours */}
      <div className="mb-6">
        <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#F9A825] mb-3">
          <Clock size={12} />
          Opening Hours
        </h4>
        <div className="space-y-1.5">
          {location.hours.map((h) => (
            <div key={h.days} className="flex justify-between text-sm">
              <span className="text-white/55">{h.days}</span>
              <span className="text-white font-semibold">{h.hours}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Features */}
      <div className="flex flex-wrap gap-1.5 mb-6">
        {location.features.map((f) => (
          <span
            key={f}
            className="text-xs px-2.5 py-1 rounded-full bg-white/5 text-white/50 border border-white/8"
          >
            {f}
          </span>
        ))}
      </div>

      {/* Divider */}
      <div className="h-px bg-white/8 mb-6" />

      {/* Actions */}
      <div className="flex flex-col gap-3">
        <Link
          href={location.reservationUrl}
          id={`location-reserve-${location.id}`}
          className="btn-primary w-full"
        >
          <CalendarCheck size={16} />
          Reserve at {location.neighborhood}
        </Link>

        <div className="flex gap-3">
          <a
            href={location.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Get directions to ${location.name}`}
            className="btn-secondary flex-1 !py-2.5 !text-sm"
          >
            <Navigation size={14} />
            Directions
          </a>
          <a
            href={`tel:${location.phone.replace(/\s/g, "")}`}
            aria-label={`Call ${location.name}`}
            className="btn-secondary flex-1 !py-2.5 !text-sm"
          >
            <Phone size={14} />
            Call Us
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export function LocationsSection() {
  return (
    <section id="locations" className="py-24 lg:py-32 bg-[#1A1A1A]">
      <div className="container-section">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-tag justify-center"
          >
            <MapPin size={12} />
            <span>Find Us</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className="section-heading text-center"
          >
            Two Locations,
            <span className="text-gradient-yellow block">One Community</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="section-subheading mx-auto text-center mt-4"
          >
            Visit us in Johannis or Wöhrd — both in the heart of Nürnberg, both equally delicious.
          </motion.p>
        </div>

        {/* Location Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {locations.map((location, i) => (
            <LocationCard key={location.id} location={location} index={i} />
          ))}
        </div>

        {/* Google Maps Embed Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="rounded-2xl overflow-hidden"
          style={{ height: "400px" }}
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d40749.17!2d11.0573!3d49.4605!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47a1e8f7ae2f36c5%3A0x5f!2sN%C3%BCrnberg%2C+Germany!5e0!3m2!1sen!2sde!4v1234567890"
            width="100%"
            height="100%"
            style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Crazy Nate's restaurant locations in Nürnberg"
          />
        </motion.div>
      </div>
    </section>
  );
}
