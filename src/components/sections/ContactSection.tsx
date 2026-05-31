"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Mail, Phone, MessageSquare, Send, CheckCircle, AlertCircle } from "lucide-react";
import type { ContactFormData } from "@/lib/types";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  subject: z.string().min(1, "Please select a subject"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormValues = z.infer<typeof contactSchema>;

const subjects = [
  "General Inquiry",
  "Table Reservation",
  "Catering & Private Events",
  "Event Tickets",
  "Gift Cards",
  "Feedback",
  "Press & Media",
  "Other",
];

export function ContactSection() {
  const [submitState, setSubmitState] = useState<"idle" | "loading" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: FormValues) => {
    setSubmitState("loading");
    try {
      // Simulate API call
      await new Promise((res) => setTimeout(res, 1500));
      setSubmitState("success");
      reset();
    } catch {
      setSubmitState("error");
    }
  };

  return (
    <section id="contact" className="py-24 lg:py-32 bg-[#1E1E1E]">
      <div className="container-section">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <div className="section-tag">
              <MessageSquare size={12} />
              <span>Get In Touch</span>
            </div>
            <h2 className="section-heading mb-4">
              Let&apos;s Talk
              <span className="text-gradient-yellow block">Tacos</span>
            </h2>
            <div className="divider" />
            <p className="text-white/60 leading-relaxed mb-10">
              Whether you want to book a table, plan a private event, or just say hello — we&apos;d
              love to hear from you. Our team responds within 24 hours.
            </p>

            {/* Contact details */}
            <div className="space-y-5 mb-10">
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-[#C62828]/15 border border-[#C62828]/20 flex items-center justify-center shrink-0">
                  <Mail size={18} className="text-[#EF5350]" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-white/40 mb-0.5">Email</p>
                  <a
                    href="mailto:hello@crazynates.de"
                    className="text-white hover:text-[#F9A825] transition-colors font-medium"
                  >
                    hello@crazynates.de
                  </a>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-[#F9A825]/10 border border-[#F9A825]/15 flex items-center justify-center shrink-0">
                  <Phone size={18} className="text-[#F9A825]" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-white/40 mb-0.5">
                    Johannis
                  </p>
                  <a
                    href="tel:+4991125371158"
                    className="text-white hover:text-[#F9A825] transition-colors font-medium"
                  >
                    +49 911 253 711 58
                  </a>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-[#F9A825]/10 border border-[#F9A825]/15 flex items-center justify-center shrink-0">
                  <Phone size={18} className="text-[#F9A825]" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-white/40 mb-0.5">
                    Wöhrd
                  </p>
                  <a
                    href="tel:+4991138438266"
                    className="text-white hover:text-[#F9A825] transition-colors font-medium"
                  >
                    +49 911 384 382 66
                  </a>
                </div>
              </div>
            </div>

            {/* Quick links */}
            <div className="card-glass p-5 rounded-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-[#F9A825] mb-4">Quick Actions</p>
              <div className="flex flex-col gap-2">
                {[
                  { label: "→ Reserve a Table Online", href: "#reserve" },
                  { label: "→ Check Our Events", href: "#events" },
                  { label: "→ Order for Delivery", href: "#order" },
                  { label: "→ Buy a Gift Card", href: "#giftcards" },
                ].map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-sm text-white/55 hover:text-[#F9A825] transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {submitState === "success" ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="card-glass p-12 rounded-2xl flex flex-col items-center justify-center text-center h-full min-h-[400px]"
              >
                <CheckCircle size={56} className="text-[#4CAF50] mb-6" />
                <h3 className="text-2xl font-black text-white mb-3">Message Sent!</h3>
                <p className="text-white/60 mb-8">
                  Thanks for reaching out. We&apos;ll get back to you within 24 hours.
                </p>
                <button
                  onClick={() => setSubmitState("idle")}
                  className="btn-primary"
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <form
                id="contact-form"
                onSubmit={handleSubmit(onSubmit)}
                className="card-glass p-8 rounded-2xl space-y-5"
                noValidate
              >
                {/* Name + Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="input-label">Name *</label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="Your name"
                      className={`input-field ${errors.name ? "error" : ""}`}
                      {...register("name")}
                    />
                    {errors.name && (
                      <p className="input-error">{errors.name.message}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="input-label">Email *</label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="your@email.com"
                      className={`input-field ${errors.email ? "error" : ""}`}
                      {...register("email")}
                    />
                    {errors.email && (
                      <p className="input-error">{errors.email.message}</p>
                    )}
                  </div>
                </div>

                {/* Phone + Subject */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-phone" className="input-label">Phone (optional)</label>
                    <input
                      id="contact-phone"
                      type="tel"
                      placeholder="+49 ..."
                      className="input-field"
                      {...register("phone")}
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-subject" className="input-label">Subject *</label>
                    <select
                      id="contact-subject"
                      className={`input-field ${errors.subject ? "error" : ""}`}
                      {...register("subject")}
                    >
                      <option value="" className="bg-[#1E1E1E]">Select a topic...</option>
                      {subjects.map((s) => (
                        <option key={s} value={s} className="bg-[#1E1E1E]">{s}</option>
                      ))}
                    </select>
                    {errors.subject && (
                      <p className="input-error">{errors.subject.message}</p>
                    )}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="contact-message" className="input-label">Message *</label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    placeholder="Tell us about your inquiry..."
                    className={`input-field resize-none ${errors.message ? "error" : ""}`}
                    {...register("message")}
                  />
                  {errors.message && (
                    <p className="input-error">{errors.message.message}</p>
                  )}
                </div>

                {/* Error state */}
                {submitState === "error" && (
                  <div className="flex items-center gap-2 px-4 py-3 bg-[#EF5350]/10 border border-[#EF5350]/20 rounded-lg">
                    <AlertCircle size={16} className="text-[#EF5350]" />
                    <p className="text-sm text-[#EF5350]">
                      Something went wrong. Please try again or call us directly.
                    </p>
                  </div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  id="contact-submit-btn"
                  disabled={submitState === "loading"}
                  className="btn-primary w-full disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {submitState === "loading" ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
