"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const images = [
  "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1517685352821-92cf88aee5a5?q=80&w=1974&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1442410313430-8488e029c781?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1464306311820-7f2470519ee4?q=80&w=2070&auto=format&fit=crop",
];

export default function Gallery() {
  return (
    <section id="galeria" className="py-24 bg-blanco">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-cafe mb-4">
            Galería de Recuerdos
          </h2>
          <p className="text-tierra text-lg max-w-2xl mx-auto">
            Un vistazo a nuestra cocina, nuestro entorno y los momentos que compartimos 
            cada fin de semana.
          </p>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {images.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative rounded-2xl overflow-hidden group break-inside-avoid"
            >
              <Image
                src={src}
                alt={`Gallery image ${index + 1}`}
                width={800}
                height={600}
                className="w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-cafe/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-crema font-serif italic text-lg border-b border-crema">Ver momento</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
