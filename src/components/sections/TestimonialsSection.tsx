"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={14}
          className={i < rating ? "star-filled" : "star-empty"}
          fill={i < rating ? "currentColor" : "none"}
        />
      ))}
    </div>
  );
}

const sourceLabels: Record<string, { label: string; color: string }> = {
  google: { label: "Google Reviews", color: "text-[#4CAF50]" },
  tripadvisor: { label: "TripAdvisor", color: "text-[#F9A825]" },
  instagram: { label: "Instagram", color: "text-[#C62828]" },
};

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24 lg:py-32 bg-[#181818]">
      <div className="container-section">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-tag justify-center"
          >
            <Star size={12} fill="currentColor" />
            <span>Guest Reviews</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className="section-heading text-center"
          >
            500+ Reasons
            <span className="text-gradient-yellow block">To Visit Us</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="section-subheading mx-auto text-center mt-4"
          >
            Don&apos;t take our word for it. Here&apos;s what our community says.
          </motion.p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {testimonials.map((testimonial, i) => {
            const src = sourceLabels[testimonial.source];
            return (
              <motion.article
                key={testimonial.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="card-glass p-7 rounded-2xl relative group hover:border-[#F9A825]/20 transition-all"
              >
                {/* Quote mark */}
                <Quote
                  size={32}
                  className="absolute top-5 right-5 text-[#F9A825]/10 group-hover:text-[#F9A825]/20 transition-colors"
                />

                {/* Stars */}
                <StarRating rating={testimonial.rating} />

                {/* Review text */}
                <p className="text-white/70 text-sm leading-relaxed my-5 line-clamp-4">
                  &ldquo;{testimonial.text}&rdquo;
                </p>

                {/* Divider */}
                <div className="h-px bg-white/8 mb-5" />

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#C62828] to-[#F9A825] flex items-center justify-center text-xs font-black text-white shrink-0">
                    {testimonial.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-white">{testimonial.name}</p>
                    <p className="text-xs text-white/40 truncate">{testimonial.location}</p>
                  </div>
                  <div className="text-right">
                    <p className={`text-xs font-semibold ${src.color}`}>{src.label}</p>
                    <p className="text-xs text-white/30">{testimonial.date}</p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Overall rating summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-14 text-center"
        >
          <div className="inline-flex flex-wrap items-center gap-6 px-8 py-5 rounded-2xl card-glass">
            <div className="text-center">
              <p className="text-5xl font-black text-white">4.9</p>
              <div className="flex justify-center text-[#F9A825] my-1">{"★".repeat(5)}</div>
              <p className="text-xs text-white/40">Average Rating</p>
            </div>
            <div className="w-px h-12 bg-white/10 hidden sm:block" />
            <div className="text-center">
              <p className="text-5xl font-black text-white">500+</p>
              <p className="text-xs text-white/40 mt-1">Total Reviews</p>
            </div>
            <div className="w-px h-12 bg-white/10 hidden sm:block" />
            <div className="text-center">
              <p className="text-5xl font-black text-white">98%</p>
              <p className="text-xs text-white/40 mt-1">Would Recommend</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
