"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ChevronDown, Coffee } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.fromTo(
      logoRef.current,
      { y: 50, opacity: 0, scale: 0.9 },
      { y: 0, opacity: 1, scale: 1, duration: 1.5, delay: 0.5 }
    )
      .fromTo(
        buttonsRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 1 },
        "-=0.8"
      );
  }, { scope: containerRef });

  return (
    <section
      id="inicio"
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden flex items-center justify-center text-center px-6"
    >
      {/* Background Video (Local) */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover brightness-[0.9]"
        >
          <source src="/assets/video/videoBase.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-2xl mx-auto transform translate-y-[12vh] md:translate-y-0">
        <div ref={logoRef} className="mb-12 flex flex-col items-center">
          <div className="relative w-48 h-48 md:w-64 md:h-64 mx-auto">
            <Image
              src="/assets/images/logoSha.png"
              alt="Logo Tradición Rural"
              fill
              className="object-contain"
              priority
              onError={(e) => {
                // Fallback if logo doesn't exist yet
                const target = e.target as HTMLImageElement;
                target.src = "https://placehold.co/400x400/transparent/white?text=LOGO";
              }}
            />
          </div>
          <h2 className="text-crema text-[10px] md:text-xs font-serif font-medium tracking-[0.3em] uppercase opacity-90 -mt-4 md:-mt-6">
            Mirador Cafetería Restaurante
          </h2>
        </div>

        <div ref={buttonsRef} className="flex flex-row gap-3 md:gap-6 justify-center items-center">
          <a
            href="#menu"
            className="px-6 py-2 md:px-10 md:py-3 border-[1.5px] md:border-2 border-crema text-crema rounded-full font-bold text-sm md:text-lg hover:bg-crema hover:text-cafe transition-all transform hover:scale-105 active:scale-95 min-w-[120px] md:min-w-[180px] backdrop-blur-sm"
          >
            Menú
          </a>
          <a
            href="https://wa.me/your-number"
            className="px-6 py-2 md:px-10 md:py-3 border-[1.5px] md:border-2 border-crema text-crema rounded-full font-bold text-sm md:text-lg hover:bg-crema hover:text-cafe transition-all transform hover:scale-105 active:scale-95 min-w-[120px] md:min-w-[180px] backdrop-blur-sm"
          >
            Reservar
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <ChevronDown className="text-crema w-8 h-8 opacity-60" />
      </div>
    </section>
  );
}
