"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { menuItems, menuCategories, getFeaturedItems } from "@/data/menu";
import type { MenuCategory, MenuTag } from "@/lib/types";
import { formatPrice } from "@/lib/utils";
import { Flame, Leaf, Star, Sparkles, ShoppingBag } from "lucide-react";

function TagBadge({ tag }: { tag: MenuTag }) {
  const configs: Record<MenuTag, { className: string; label: string; icon: React.ReactNode }> = {
    bestseller: { className: "badge-bestseller", label: "Bestseller", icon: <Star size={9} fill="currentColor" /> },
    vegan: { className: "badge-vegan", label: "Vegan", icon: <Leaf size={9} /> },
    vegetarian: { className: "badge-vegetarian", label: "Veg", icon: <Leaf size={9} /> },
    spicy: { className: "badge-spicy", label: "Hot", icon: <Flame size={9} /> },
    new: { className: "badge-new", label: "New", icon: <Sparkles size={9} /> },
  };
  const config = configs[tag];
  return (
    <span className={`badge ${config.className}`}>
      {config.icon}
      {config.label}
    </span>
  );
}

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>("tacos");
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  const displayedItems =
    activeCategory === "tacos"
      ? menuItems.filter((i) => i.category === "tacos")
      : menuItems.filter((i) => i.category === activeCategory);

  return (
    <section id="menu" className="py-24 lg:py-32">
      <div className="container-section">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-tag justify-center mb-4"
          >
            <span>🌮</span>
            <span>The Menu</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className="section-heading text-center"
          >
            West Coast Flavors,
            <span className="text-gradient-yellow block">Nürnberg Vibes</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="section-subheading mt-4 mx-auto text-center"
          >
            Every dish is crafted from scratch with fresh, quality ingredients. No shortcuts. Ever.
          </motion.p>
        </div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          className="flex flex-wrap gap-2 justify-center mb-12"
          role="tablist"
          aria-label="Menu categories"
        >
          {menuCategories.map((cat) => (
            <button
              key={cat.id}
              id={`menu-tab-${cat.id}`}
              role="tab"
              aria-selected={activeCategory === cat.id}
              aria-controls={`menu-panel-${cat.id}`}
              onClick={() => setActiveCategory(cat.id)}
              className={`menu-tab ${activeCategory === cat.id ? "active" : ""}`}
            >
              <span className="mr-1.5">{cat.emoji}</span>
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Menu Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            id={`menu-panel-${activeCategory}`}
            role="tabpanel"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
          >
            {displayedItems.map((item, index) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.07 }}
                onMouseEnter={() => setHoveredItem(item.id)}
                onMouseLeave={() => setHoveredItem(null)}
                className="card-glass overflow-hidden group cursor-default"
              >
                {/* Image */}
                <div className="relative h-44 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className={`object-cover transition-transform duration-500 ${
                      hoveredItem === item.id ? "scale-105" : "scale-100"
                    }`}
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1E1E1E]/80 to-transparent" />

                  {/* Tags overlay */}
                  <div className="absolute bottom-3 left-3 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <TagBadge key={tag} tag={tag} />
                    ))}
                  </div>

                  {/* Price overlay */}
                  <div className="absolute top-3 right-3">
                    <span className="px-3 py-1.5 bg-[#1E1E1E]/80 backdrop-blur-sm rounded-full text-sm font-black text-[#F9A825]">
                      {formatPrice(item.price, item.currency)}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="font-bold text-white text-base mb-1.5 group-hover:text-[#F9A825] transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-sm text-white/55 leading-relaxed mb-3 line-clamp-2">
                    {item.description}
                  </p>

                  {/* Ingredients */}
                  <div className="flex flex-wrap gap-1">
                    {item.ingredients.slice(0, 4).map((ing) => (
                      <span
                        key={ing}
                        className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-white/40"
                      >
                        {ing}
                      </span>
                    ))}
                    {item.ingredients.length > 4 && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-white/30">
                        +{item.ingredients.length - 4} more
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Order CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-14"
        >
          <p className="text-white/50 mb-4 text-sm">Want it now? Order for delivery or pick-up.</p>
          <a
            href="#order"
            id="menu-order-btn"
            className="btn-yellow inline-flex"
          >
            <ShoppingBag size={18} />
            Order Online Now
          </a>
        </motion.div>
      </div>
    </section>
  );
}
