"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function OurStory() {
  return (
    <section id="historia" className="py-24 bg-blanco overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[500px] md:h-[600px] rounded-3xl overflow-hidden shadow-2xl"
          >
            <Image
              src="https://images.unsplash.com/photo-1464306311820-7f2470519ee4?q=80&w=2070&auto=format&fit=crop"
              alt="Rural landscape with traditional oven"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-cafe/10 mix-blend-multiply"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="inline-block px-4 py-1 bg-crema text-primary rounded-full text-sm font-bold tracking-wider uppercase">
              Nuestra Herencia
            </div>
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-cafe leading-tight">
              Donde el tiempo se detiene y <span className="text-primary italic">nace el sabor</span>.
            </h2>
            <div className="space-y-6 text-tierra text-lg leading-relaxed">
              <p>
                Todo comenzó en el corazón del campo, donde el aroma del café recién molido
                y el calor del horno de leña marcaban el inicio de cada jornada. Nuestra historia
                es la historia de una familia dedicada a preservar las recetas de los abuelos.
              </p>
              <p>
                No somos solo un restaurante; somos un puente entre la ciudad y la calma del mundo rural.
                Cada ingrediente es seleccionado a mano de huertos locales, asegurando que cada bocado
                sea un homenaje a nuestra tierra y a quienes la trabajan.
              </p>
              <p className="font-serif italic text-cafe text-xl">
                "Cocinamos con alma, servimos con amor y mantenemos viva la tradición que nos une."
              </p>
            </div>
            <div className="flex items-center gap-6 pt-4">
              <div className="flex -space-x-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-12 h-12 rounded-full border-2 border-white bg-crema overflow-hidden">
                    <Image
                      src={`https://i.pravatar.cc/150?u=${i + 10}`}
                      alt="Customer"
                      width={48}
                      height={48}
                    />
                  </div>
                ))}
              </div>
              <p className="text-sm text-tierra">
                <span className="font-bold text-cafe">Más de 50 años</span> compartiendo tradiciones familiares.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
