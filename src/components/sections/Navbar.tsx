"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Coffee, Phone, Utensils } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Inicio", href: "#inicio" },
  { name: "Menú", href: "#menu" },
  { name: "Historia", href: "#historia" },
  { name: "Ubicación", href: "#ubicacion" },
  { name: "Galería", href: "#galeria" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lang, setLang] = useState("ES");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
        scrolled
          ? "bg-crema/90 backdrop-blur-md shadow-md py-3"
          : "bg-gradient-to-b from-black/60 to-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-6">
          {/* Language Switcher */}
          <div className={cn(
            "flex items-center gap-2 text-xs font-bold transition-colors h-4",
            scrolled ? "text-cafe" : "text-crema"
          )}>
            <button 
              onClick={() => setLang("ES")}
              className={cn("hover:text-primary transition-colors", lang === "ES" ? "text-primary font-black" : "opacity-70")}
            >
              ES
            </button>
            <span className="opacity-30">|</span>
            <button 
              onClick={() => setLang("EN")}
              className={cn("hover:text-primary transition-colors", lang === "EN" ? "text-primary font-black" : "opacity-70")}
            >
              EN
            </button>
          </div>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6">
          <div className="flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-primary",
                  scrolled ? "text-cafe" : "text-crema"
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4 ml-4 border-l pl-6 border-current/20">
            <Link
              href="tel:+59112345678"
              className={cn(
                "transition-colors hover:text-primary",
                scrolled ? "text-cafe" : "text-crema"
              )}
              title="Llamar ahora"
            >
              <Phone className="w-5 h-5" />
            </Link>
            <Link
              href="#menu"
              className={cn(
                "transition-colors hover:text-primary",
                scrolled ? "text-cafe" : "text-crema"
              )}
              title="Ver Menú"
            >
              <Utensils className="w-5 h-5" />
            </Link>
          </div>

          <Link
            href="https://wa.me/your-number"
            className={cn(
              "px-5 py-2 rounded-full text-sm font-bold transition-all transform hover:scale-105 active:scale-95 ml-2",
              scrolled
                ? "bg-cafe text-crema"
                : "bg-crema text-cafe"
            )}
          >
            Reservar
          </Link>
        </div>

        {/* Mobile Toggle */}
        <div className="flex md:hidden items-center gap-4">
          <Link
            href="tel:+59112345678"
            className={cn(
              "transition-colors",
              scrolled || isOpen ? "text-cafe" : "text-crema"
            )}
          >
            <Phone className="w-5 h-5" />
          </Link>
          <Link
            href="#menu"
            className={cn(
              "transition-colors",
              scrolled || isOpen ? "text-cafe" : "text-crema"
            )}
          >
            <Utensils className="w-5 h-5" />
          </Link>
          <button
            className="p-2 focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? (
              <X className={scrolled || isOpen ? "text-cafe" : "text-crema"} />
            ) : (
              <Menu className={scrolled ? "text-cafe" : "text-crema"} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-crema shadow-xl border-t border-cafe/10 md:hidden overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-lg font-serif text-cafe hover:text-primary transition-colors py-2 border-b border-cafe/5"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="grid grid-cols-2 gap-4 mt-2">
                <Link
                  href="tel:+59112345678"
                  className="flex items-center justify-center gap-2 bg-cafe/10 text-cafe py-3 rounded-lg font-bold"
                  onClick={() => setIsOpen(false)}
                >
                  <Phone className="w-4 h-4" /> Llamar
                </Link>
                <Link
                  href="#menu"
                  className="flex items-center justify-center gap-2 bg-cafe/10 text-cafe py-3 rounded-lg font-bold"
                  onClick={() => setIsOpen(false)}
                >
                  <Utensils className="w-4 h-4" /> Menú
                </Link>
              </div>
              <Link
                href="https://wa.me/your-number"
                className="bg-cafe text-crema text-center py-3 rounded-lg font-bold"
                onClick={() => setIsOpen(false)}
              >
                Reservar por WhatsApp
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
