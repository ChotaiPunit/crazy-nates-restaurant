"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { label: "Menu", href: "#menu" },
  { label: "Events", href: "#events" },
  { label: "Locations", href: "#locations" },
  { label: "Catering", href: "#catering" },
  { label: "Gallery", href: "#gallery" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isMobileOpen]);

  const closeMobile = () => setIsMobileOpen(false);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          isScrolled
            ? "bg-[#1E1E1E]/95 backdrop-blur-xl border-b border-white/5 shadow-lg"
            : "bg-transparent"
        )}
      >
        <div className="container-section">
          <div className="flex items-center justify-between h-18 py-4">
            {/* Logo */}
            <Link
              href="/"
              className="flex flex-col leading-none group"
              aria-label="Crazy Nate's West Coast Mexican"
            >
              <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#F9A825] group-hover:text-[#FFD54F] transition-colors">
                West Coast Mexican
              </span>
              <span className="text-xl font-black tracking-tight text-white font-display">
                Crazy Nate&apos;s
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm font-semibold text-white/75 hover:text-[#F9A825] transition-colors duration-200 relative group"
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#F9A825] transition-all duration-300 group-hover:w-full rounded-full" />
                </Link>
              ))}
            </nav>

            {/* Desktop CTAs */}
            <div className="hidden lg:flex items-center gap-3">
              <Link
                href="#order"
                className="text-sm font-semibold text-white/75 hover:text-[#F9A825] transition-colors"
              >
                Order Delivery
              </Link>
              <Link
                href="#reserve"
                id="nav-reserve-btn"
                className="btn-primary !py-2.5 !px-5 !text-sm"
              >
                Reserve a Table
              </Link>
            </div>

            {/* Mobile Toggle */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="lg:hidden p-2 rounded-lg text-white hover:bg-white/10 transition-colors"
              aria-expanded={isMobileOpen}
              aria-label="Toggle mobile menu"
            >
              {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            ref={mobileMenuRef}
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed inset-0 z-40 bg-[#1E1E1E] flex flex-col pt-24 pb-8 px-6"
          >
            <nav className="flex flex-col gap-2 flex-1" aria-label="Mobile navigation">
              {navItems.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <Link
                    href={item.href}
                    onClick={closeMobile}
                    className="flex items-center justify-between py-4 text-xl font-bold text-white border-b border-white/8 hover:text-[#F9A825] transition-colors"
                  >
                    {item.label}
                    <ChevronDown className="rotate-[-90deg] opacity-40" size={18} />
                  </Link>
                </motion.div>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="flex flex-col gap-3 pt-8"
            >
              <Link
                href="#reserve"
                onClick={closeMobile}
                className="btn-primary w-full text-center"
              >
                Reserve a Table
              </Link>
              <Link
                href="#order"
                onClick={closeMobile}
                className="btn-secondary w-full text-center"
              >
                Order Delivery
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
