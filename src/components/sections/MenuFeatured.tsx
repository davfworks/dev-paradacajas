"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const menuItems = [
  {
    name: "Bizcochos Tradicionales",
    description: "Crujientes, dorados y recién salidos de nuestro horno de leña.",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=1926&auto=format&fit=crop",
    price: "$2.50",
  },
  {
    name: "Chocolate de la Casa",
    description: "Preparado con cacao local y un toque de canela y clavo.",
    image: "https://images.unsplash.com/photo-1544787210-2213d2429f6b?q=80&w=2069&auto=format&fit=crop",
    price: "$3.00",
  },
  {
    name: "Humitas de Maíz",
    description: "Maíz tierno molido a piedra, envuelto en su propia hoja.",
    image: "https://images.unsplash.com/photo-1589113103503-496a3286395d?q=80&w=2070&auto=format&fit=crop",
    price: "$4.50",
  },
  {
    name: "Desayuno Rural",
    description: "Huevo criollo, queso fresco, bizcocho y café de olla.",
    image: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?q=80&w=2070&auto=format&fit=crop",
    price: "$12.00",
  },
];

export default function MenuFeatured() {
  return (
    <section id="menu" className="py-24 bg-crema">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-cafe mb-4">
              Nuestras Especialidades
            </h2>
            <p className="text-tierra text-lg">
              Sabores auténticos que han pasado de generación en generación. 
              Cada plato cuenta una historia de nuestra tierra.
            </p>
          </div>
          <button className="px-8 py-3 bg-cafe text-crema rounded-full font-bold hover:bg-cafe/90 transition-all">
            Ver Menú Completo
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {menuItems.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group cursor-pointer"
            >
              <div className="relative h-80 w-full overflow-hidden rounded-2xl mb-6">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-cafe/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <span className="text-crema font-bold text-xl">{item.price}</span>
                </div>
              </div>
              <h3 className="text-2xl font-serif font-bold text-cafe mb-2 group-hover:text-primary transition-colors">
                {item.name}
              </h3>
              <p className="text-tierra text-sm leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
