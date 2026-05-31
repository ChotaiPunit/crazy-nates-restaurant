import Link from "next/link";
import { MapPin, Phone, Mail, Heart } from "lucide-react";

const footerLinks = {
  navigate: [
    { label: "Menu", href: "#menu" },
    { label: "Events", href: "#events" },
    { label: "Locations", href: "#locations" },
    { label: "Catering", href: "#catering" },
    { label: "Gallery", href: "#gallery" },
    { label: "Contact", href: "#contact" },
  ],
  discover: [
    { label: "About Us", href: "#about" },
    { label: "Taco Tuesday", href: "#events" },
    { label: "Trivia Night", href: "#events" },
    { label: "Stand-Up Comedy", href: "#events" },
    { label: "Gift Cards", href: "#giftcards" },
    { label: "Private Events", href: "#catering" },
  ],
  legal: [
    { label: "Impressum", href: "/impressum" },
    { label: "Datenschutz", href: "/datenschutz" },
    { label: "Nutzungsbedingungen", href: "/nutzungsbedingungen" },
    { label: "Cookie-Einstellungen", href: "#cookies" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-[#141414] border-t border-white/5">
      <div className="container-section py-16">
        {/* Top Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#F9A825]">
                West Coast Mexican
              </span>
              <div className="text-2xl font-black text-white font-display leading-none mt-0.5">
                Crazy Nate&apos;s
              </div>
            </div>
            <p className="text-sm text-white/50 leading-relaxed mb-6">
              Ride Bikes. Drink Beer. Eat Tacos.
              <br />
              Authentic West Coast Mexican Food in the heart of Nürnberg.
            </p>
            <div className="flex gap-3">
              <a
                href="https://instagram.com/crazynates"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on Instagram"
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/8 flex items-center justify-center text-white/60 hover:text-[#F9A825] hover:border-[#F9A825]/30 hover:bg-[#F9A825]/5 transition-all duration-200"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </a>
              <a
                href="https://facebook.com/crazynates"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on Facebook"
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/8 flex items-center justify-center text-white/60 hover:text-[#F9A825] hover:border-[#F9A825]/30 hover:bg-[#F9A825]/5 transition-all duration-200"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
            </div>
          </div>

          {/* Navigate */}
          <div>
            <h4 className="text-xs font-bold tracking-widest uppercase text-[#F9A825] mb-5">Navigate</h4>
            <ul className="space-y-3">
              {footerLinks.navigate.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/55 hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Discover */}
          <div>
            <h4 className="text-xs font-bold tracking-widest uppercase text-[#F9A825] mb-5">Discover</h4>
            <ul className="space-y-3">
              {footerLinks.discover.map((link, i) => (
                <li key={`discover-${i}`}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/55 hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h4 className="text-xs font-bold tracking-widest uppercase text-[#F9A825] mb-5">Our Locations</h4>
            <div className="space-y-5">
              <div>
                <p className="text-sm font-semibold text-white mb-1.5">Johannis</p>
                <div className="flex gap-2 text-white/50 text-sm mb-1">
                  <MapPin size={14} className="mt-0.5 shrink-0 text-[#F9A825]/60" />
                  Kirchenweg 38, 90419 Nürnberg
                </div>
                <a
                  href="tel:+4991125371158"
                  className="flex gap-2 text-white/50 text-sm hover:text-[#F9A825] transition-colors"
                >
                  <Phone size={14} className="mt-0.5 shrink-0" />
                  +49 911 253 711 58
                </a>
              </div>
              <div>
                <p className="text-sm font-semibold text-white mb-1.5">Wöhrd</p>
                <div className="flex gap-2 text-white/50 text-sm mb-1">
                  <MapPin size={14} className="mt-0.5 shrink-0 text-[#F9A825]/60" />
                  Untere Zwingerstraße 9, 90489 Nürnberg
                </div>
                <a
                  href="tel:+4991138438266"
                  className="flex gap-2 text-white/50 text-sm hover:text-[#F9A825] transition-colors"
                >
                  <Phone size={14} className="mt-0.5 shrink-0" />
                  +49 911 384 382 66
                </a>
              </div>
              <a
                href="mailto:hello@crazynates.de"
                className="flex gap-2 text-white/50 text-sm hover:text-[#F9A825] transition-colors"
              >
                <Mail size={14} className="mt-0.5 shrink-0" />
                hello@crazynates.de
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30 flex items-center gap-1.5">
            © {new Date().getFullYear()} Crazy Nate&apos;s West Coast Mexican. Made with{" "}
            <Heart size={12} className="text-[#C62828]" fill="#C62828" /> in Nürnberg.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            {footerLinks.legal.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs text-white/30 hover:text-white/60 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
