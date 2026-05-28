"use client";

import { motion } from "framer-motion";
import { Flame, Leaf, Users, Clock, Wheat } from "lucide-react";

const benefits = [
  {
    title: "Horno de Leña",
    description: "El sabor inconfundible del fuego lento y la tradición ancestral.",
    icon: Flame,
  },
  {
    title: "Ingredientes Locales",
    description: "Apoyamos a nuestros campesinos con productos frescos cada día.",
    icon: Leaf,
  },
  {
    title: "Ambiente Familiar",
    description: "Un espacio diseñado para crear recuerdos con quienes más quieres.",
    icon: Users,
  },
  {
    title: "Tradición Artesanal",
    description: "Recetas heredadas que mantienen vivo el espíritu rural.",
    icon: Wheat,
  },
];

export default function Benefits() {
  return (
    <section className="py-24 bg-blanco overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-cafe mb-4">
            Lo que nos hace especiales
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -10 }}
              className="p-8 bg-crema/30 rounded-2xl border border-cafe/5 hover:border-primary/20 hover:shadow-xl transition-all group"
            >
              <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center mb-6 shadow-sm group-hover:bg-primary group-hover:text-white transition-colors">
                <benefit.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-serif font-bold text-cafe mb-3">
                {benefit.title}
              </h3>
              <p className="text-tierra leading-relaxed">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
