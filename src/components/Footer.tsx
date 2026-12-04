import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { fadeUp, staggerContainer } from "@/lib/motion";

// The footer sits at the very bottom of the page, so it animates as soon as any of it is
// on screen (a negative margin would keep it hidden when there is no room left to scroll).
const footerViewport = { once: true, amount: 0.1 };

// Links get vertical padding so each one is at least 24px tall: easy to tap on a phone
const linkClass = "inline-block py-1 hover:text-orange transition-colors";

export function Footer() {
  return (
    <footer className="bg-navy text-white pt-14 pb-24 lg:pb-6 mt-10">
      <motion.div
        className="max-w-7xl mx-auto px-4 lg:px-8 grid md:grid-cols-3 gap-8"
        initial="hidden"
        whileInView="show"
        viewport={footerViewport}
        variants={staggerContainer(0.1)}
      >
        {/* Brand */}
        <motion.div variants={fadeUp}>
          <Link to="/" className="inline-block mb-4" aria-label="Care By Mayur home">
            <img
              src="/logo.png"
              alt="Care By Mayur"
              width={420}
              height={162}
              loading="lazy"
              decoding="async"
              className="h-16 w-auto"
            />
          </Link>
          <p className="text-sm text-white/70 leading-relaxed">
            Premium home cleaning products manufactured with care. Trusted by customers across India
            since 2017.
          </p>
        </motion.div>

        {/* Quick Links */}
        <motion.div variants={fadeUp}>
          <h4 className="font-semibold mb-3 text-orange">Quick Links</h4>
          <ul className="space-y-1 text-sm text-white/80">
            {[
              { to: "/", label: "Home" },
              { to: "/products", label: "Products" },
              { to: "/about", label: "About Us" },
              { to: "/contact", label: "Contact" },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Contact */}
        <motion.div variants={fadeUp}>
          <h4 className="font-semibold mb-3 text-orange">Contact Us</h4>
          <ul className="space-y-2 text-sm text-white/80">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-orange" aria-hidden="true" />
              <span>
                22-23, Shreji Estate, Nr. Ambavpura Road, G.I.D.C. Chhatral, Ta. Kalol, Dist.
                Gandhinagar, Gujarat 382729
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 shrink-0 text-orange" aria-hidden="true" />
              <a href="tel:+918200613891" className={linkClass}>
                +91 82006 13891
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 shrink-0 text-orange" aria-hidden="true" />
              <a href="mailto:navkarchemicals.info@gmail.com" className={`${linkClass} break-all`}>
                navkarchemicals.info@gmail.com
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <MessageCircle className="w-4 h-4 shrink-0 text-orange" aria-hidden="true" />
              <a
                href="https://wa.me/918200613891"
                target="_blank"
                rel="noreferrer"
                className={linkClass}
              >
                WhatsApp Us
              </a>
            </li>
          </ul>
        </motion.div>
      </motion.div>

      {/* Not animated: it is the last thing on the page, so a scroll trigger could never fire */}
      <div className="max-w-7xl mx-auto px-4 lg:px-8 mt-10 pt-6 border-t border-white/10 text-center text-xs text-white/50">
        © {new Date().getFullYear()} Care By Mayur, Navkar Chemicals. All rights reserved. Made in
        Gujarat, India.
      </div>
    </footer>
  );
}
