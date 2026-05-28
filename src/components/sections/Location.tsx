"use client";

import { motion } from "framer-motion";
import { MapPin, Clock, Car, Navigation } from "lucide-react";

export default function Location() {
  return (
    <section id="ubicacion" className="py-24 bg-crema/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-10"
          >
            <div>
              <h2 className="text-3xl md:text-5xl font-serif font-bold text-cafe mb-6">
                Tu próxima parada <br /> deliciosa
              </h2>
              <p className="text-tierra text-lg max-w-md">
                Ubicados en el kilómetro 45 de la vía principal, rodeados de naturaleza 
                y aire puro. ¡Te esperamos para el mejor desayuno de tu viaje!
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm shrink-0">
                  <MapPin className="text-primary w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-cafe">Dirección</h4>
                  <p className="text-tierra">Vía al Campo Km 45, Sector La Hacienda.</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm shrink-0">
                  <Clock className="text-primary w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-cafe">Horarios</h4>
                  <p className="text-tierra">Sábados, Domingos y Festivos</p>
                  <p className="text-tierra">7:00 AM - 4:00 PM</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm shrink-0">
                  <Car className="text-primary w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-cafe">Parqueadero</h4>
                  <p className="text-tierra">Contamos con amplio parqueadero gratuito para clientes.</p>
                </div>
              </div>
            </div>

            <button className="flex items-center gap-3 px-8 py-4 bg-primary text-crema rounded-full font-bold hover:bg-primary/90 transition-all shadow-lg">
              <Navigation className="w-5 h-5" />
              ¿Cómo llegar?
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="h-[400px] lg:h-full min-h-[500px] bg-tierra/20 rounded-3xl relative overflow-hidden border-4 border-white shadow-xl"
          >
            {/* Placeholder for Google Maps */}
            <div className="absolute inset-0 bg-[url('https://api.mapbox.com/styles/v1/mapbox/light-v10/static/-78.50,0.00,10/800x600?access_token=your_token')] bg-cover bg-center grayscale opacity-50"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-crema p-6 rounded-2xl shadow-2xl text-center max-w-xs border border-cafe/10">
                <MapPin className="text-primary w-10 h-10 mx-auto mb-4" />
                <h4 className="text-xl font-serif font-bold text-cafe mb-2">Restaurante Tradicional</h4>
                <p className="text-sm text-tierra">Presiona el botón para abrir en tu aplicación de mapas favorita.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
