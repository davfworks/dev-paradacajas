"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function FinalCTA() {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1974&auto=format&fit=crop"
          alt="Rural sunset"
          fill
          className="object-cover brightness-[0.3]"
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-crema leading-tight">
            ¿Listo para tu próxima <br /> <span className="text-primary italic">parada deliciosa</span>?
          </h2>
          <p className="text-crema/80 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            No dejes pasar otro fin de semana sin probar el auténtico sabor del campo. 
            Reserva tu mesa ahora y asegura un espacio para ti y tu familia.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <a
              href="https://wa.me/your-number"
              className="px-10 py-5 bg-primary text-crema rounded-full font-bold text-xl hover:bg-primary/90 transition-all transform hover:scale-105 active:scale-95 shadow-2xl"
            >
              Reservar por WhatsApp
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
