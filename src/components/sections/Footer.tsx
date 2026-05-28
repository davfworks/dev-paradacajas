import Link from "next/link";
import { Coffee, Instagram, Facebook, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-cafe text-crema pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <Coffee className="w-8 h-8 text-primary" />
              <span className="text-2xl font-serif font-bold tracking-tight">
                Tradición <span className="text-primary italic font-light">Rural</span>
              </span>
            </Link>
            <p className="text-crema/60 leading-relaxed">
              Preservando los sabores de nuestra tierra desde hace más de 50 años. 
              Una experiencia gastronómica que alimenta el alma.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-serif font-bold mb-6">Enlaces Rápidos</h4>
            <ul className="space-y-4 text-crema/60">
              <li><Link href="#inicio" className="hover:text-primary transition-colors">Inicio</Link></li>
              <li><Link href="#menu" className="hover:text-primary transition-colors">Nuestro Menú</Link></li>
              <li><Link href="#historia" className="hover:text-primary transition-colors">Nuestra Historia</Link></li>
              <li><Link href="#ubicacion" className="hover:text-primary transition-colors">Cómo Llegar</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-serif font-bold mb-6">Horarios</h4>
            <ul className="space-y-4 text-crema/60">
              <li>
                <span className="block text-crema font-bold">Sábados y Domingos</span>
                7:00 AM - 4:00 PM
              </li>
              <li>
                <span className="block text-crema font-bold">Festivos</span>
                7:00 AM - 4:00 PM
              </li>
              <li>
                <span className="block text-crema font-bold">Lunes a Viernes</span>
                Cerrado por mantenimiento del huerto
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-serif font-bold mb-6">Contacto</h4>
            <ul className="space-y-4 text-crema/60">
              <li>Vía al Campo Km 45, Sector La Hacienda.</li>
              <li>+57 300 123 4567</li>
              <li>contacto@tradicionrural.com</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 text-center text-crema/40 text-sm">
          <p>© {new Date().getFullYear()} Restaurante Tradición Rural. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
