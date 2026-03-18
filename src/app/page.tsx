'use client';

import React, { useMemo, useState } from 'react';
import {
  Activity,
  Award,
  BookOpen,
  ChevronRight,
  Clock,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Menu,
  MessageSquare,
  Newspaper,
  Phone,
  ShoppingBag,
  Twitter,
  Users,
  X,
} from 'lucide-react';

type TabKey = 'inicio' | 'servicios' | 'equipos' | 'blog';

type NavLinkProps = {
  to: TabKey;
  activeTab: TabKey;
  onNavigate: (to: TabKey) => void;
  children: React.ReactNode;
};

function NavLink({ to, activeTab, onNavigate, children }: NavLinkProps) {
  return (
    <button
      type="button"
      onClick={() => onNavigate(to)}
      className={`px-4 py-2 text-sm font-medium transition-colors ${
        activeTab === to ? 'text-blue-600' : 'text-gray-600 hover:text-blue-500'
      }`}
    >
      {children}
    </button>
  );
}

const ASSETS = {
  brandLogo: '/assets/brand/logo.svg',
  hero: '/assets/hero/hero.jpg',
  about: '/assets/about/cesar.jpg',
  equipos: {
    masaje: '/assets/equipos/pistola-masaje.jpg',
    bandas: '/assets/equipos/bandas-resistencia.jpg',
    ventosas: '/assets/equipos/ventosas.jpg',
  },
};

export default function Page() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<TabKey>('inicio');

  const servicios = useMemo(
    () => [
      {
        title: 'Rehabilitación Deportiva',
        desc: 'Tratamiento especializado para atletas de alto rendimiento.',
        icon: <Activity className="w-8 h-8" />,
      },
      {
        title: 'Terapia Manual',
        desc: 'Técnicas avanzadas para el alivio del dolor y movilidad.',
        icon: <Users className="w-8 h-8" />,
      },
      {
        title: 'Fisioterapia Neurológica',
        desc: 'Atención a pacientes con lesiones del sistema nervioso.',
        icon: <Award className="w-8 h-8" />,
      },
    ],
    [],
  );

  const equipos = useMemo(
    () => [
      { id: 1, name: 'Pistola de Masaje Pro', price: '$149.99', img: ASSETS.equipos.masaje },
      { id: 2, name: 'Bandas de Resistencia', price: '$29.99', img: ASSETS.equipos.bandas },
      { id: 3, name: 'Kit de Ventosas', price: '$55.00', img: ASSETS.equipos.ventosas },
    ],
    [],
  );

  const blogPosts = useMemo(
    () => [
      {
        title: 'Entrevista en Canal Nacional: El futuro de la fisio',
        date: '15 May 2023',
        media: 'Televisión Nacional',
        desc: 'César Juárez explica las nuevas tendencias en recuperación acelerada.',
      },
      {
        title: 'Nota en El Diario: Postura en el teletrabajo',
        date: '02 Jun 2023',
        media: 'Prensa Escrita',
        desc: 'Cómo evitar lesiones cervicales trabajando desde casa.',
      },
    ],
    [],
  );

  const navigate = (to: TabKey) => {
    setActiveTab(to);
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-gray-900">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Activity className="text-white w-6 h-6" />
              </div>
              <div>
                <span className="text-xl font-bold text-blue-900 block leading-none">César Juárez</span>
                <span className="text-xs text-blue-500 font-semibold tracking-widest uppercase">Fisioterapeuta</span>
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-4">
              <NavLink to="inicio" activeTab={activeTab} onNavigate={navigate}>Inicio</NavLink>
              <NavLink to="servicios" activeTab={activeTab} onNavigate={navigate}>Servicios</NavLink>
              <NavLink to="equipos" activeTab={activeTab} onNavigate={navigate}>Equipos</NavLink>
              <NavLink to="blog" activeTab={activeTab} onNavigate={navigate}>Prensa</NavLink>
              <button className="bg-blue-600 text-white px-6 py-2 rounded-full font-medium hover:bg-blue-700 transition-all shadow-md">
                Agendar Cita
              </button>
            </div>

            {/* Mobile Toggle */}
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen((v) => !v)} className="p-2 text-gray-600" aria-label="Toggle menu">
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-b px-4 py-6 space-y-4 flex flex-col items-center">
            <NavLink to="inicio" activeTab={activeTab} onNavigate={navigate}>Inicio</NavLink>
            <NavLink to="servicios" activeTab={activeTab} onNavigate={navigate}>Servicios</NavLink>
            <NavLink to="equipos" activeTab={activeTab} onNavigate={navigate}>Equipos</NavLink>
            <NavLink to="blog" activeTab={activeTab} onNavigate={navigate}>Prensa</NavLink>
            <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium">Agendar Cita</button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      {activeTab === 'inicio' && (
        <>
          <header className="relative h-[600px] flex items-center overflow-hidden bg-slate-900">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={ASSETS.hero} className="absolute inset-0 w-full h-full object-cover opacity-40" alt="Fisioterapia Profesional" />
            <div className="relative max-w-7xl mx-auto px-4 w-full z-10 text-white">
              <div className="max-w-2xl bg-black/30 backdrop-blur-md p-8 rounded-2xl border border-white/20">
                <h1 className="text-5xl font-bold mb-6">Tu Salud es Nuestra Prioridad</h1>
                <p className="text-xl mb-8 opacity-90 leading-relaxed">
                  César Juárez González ofrece un enfoque integral para la recuperación física, combinando tecnología de punta con
                  terapia manual experta.
                </p>
                <div className="flex flex-wrap gap-4">
                  <button className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-500 transition-all shadow-lg flex items-center">
                    Agenda Ahora <ChevronRight className="ml-2 w-5 h-5" />
                  </button>
                  <button
                    onClick={() => navigate('servicios')}
                    className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-xl font-bold backdrop-blur-sm border border-white/30 transition-all"
                  >
                    Ver Servicios
                  </button>
                </div>
              </div>
            </div>
          </header>

          {/* Intro Section */}
          <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={ASSETS.about} alt="César Juárez" className="w-full" />
              </div>
              <div className="space-y-6">
                <h2 className="text-4xl font-bold text-blue-900">Pasión por el Movimiento</h2>
                <p className="text-gray-600 text-lg">
                  Con más de 10 años de experiencia en fisioterapia deportiva y neurológica, me especializo en devolverle a mis
                  pacientes la calidad de vida que merecen.
                </p>
                <ul className="space-y-4">
                  {['Evaluaciones personalizadas', 'Tecnología de última generación', 'Certificación internacional'].map((item) => (
                    <li key={item} className="flex items-center text-gray-700">
                      <div className="bg-blue-100 text-blue-600 p-1 rounded-full mr-3">
                        <ChevronRight size={16} />
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
                <button className="bg-blue-50 text-blue-700 px-8 py-3 rounded-xl font-bold hover:bg-blue-100 transition-all">
                  Conocer mi trayectoria
                </button>
              </div>
            </div>
          </section>
        </>
      )}

      {/* Services Section */}
      {(activeTab === 'inicio' || activeTab === 'servicios') && (
        <section className="py-20 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-blue-900 mb-4">Nuestros Servicios</h2>
              <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {servicios.map((s) => (
                <div
                  key={s.title}
                  className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-xl transition-all group"
                >
                  <div className="bg-blue-50 text-blue-600 p-4 rounded-2xl w-fit mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    {s.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-blue-900">{s.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-6">{s.desc}</p>
                  <button className="text-blue-600 font-semibold flex items-center group-hover:translate-x-2 transition-transform">
                    Más información <ChevronRight size={18} className="ml-1" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Equipment Sales Section */}
      {activeTab === 'equipos' && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 mb-12">
              <div>
                <h2 className="text-3xl font-bold text-blue-900">Venta de Equipo</h2>
                <p className="text-gray-500 mt-2">Material profesional para tu recuperación en casa.</p>
              </div>
              <button className="bg-blue-100 text-blue-700 px-6 py-2 rounded-lg font-semibold flex items-center">
                <ShoppingBag size={20} className="mr-2" /> Carrito (0)
              </button>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {equipos.map((e) => (
                <div key={e.id} className="group border rounded-2xl overflow-hidden hover:shadow-lg transition-all">
                  <div className="aspect-video overflow-hidden bg-gray-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={e.img} alt={e.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-gray-800">{e.name}</h3>
                    <p className="text-blue-600 font-bold text-xl my-2">{e.price}</p>
                    <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium mt-4 hover:bg-blue-700">
                      Añadir al carrito
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Blog / Media Section */}
      {activeTab === 'blog' && (
        <section className="py-20 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-blue-900 mb-12 flex items-center">
              <Newspaper className="mr-3 text-blue-600" /> Presencia en Medios Nacionales
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {blogPosts.map((post) => (
                <div key={post.title} className="bg-white p-8 rounded-2xl shadow-sm border flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <span className="bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                        {post.media}
                      </span>
                      <span className="text-sm text-gray-400">{post.date}</span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-3">{post.title}</h3>
                    <p className="text-gray-600 mb-6">{post.desc}</p>
                  </div>
                  <button className="text-blue-600 font-bold flex items-center hover:underline">
                    Leer nota completa <BookOpen className="ml-2 w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
            <div className="mt-16 bg-blue-600 rounded-3xl p-10 text-white flex flex-col md:flex-row items-center justify-between">
              <div className="mb-6 md:mb-0">
                <h3 className="text-2xl font-bold mb-2">Suscríbete a mi Boletín</h3>
                <p className="opacity-90">Recibe consejos de salud y avisos de nuevas notas en prensa.</p>
              </div>
              <div className="flex w-full md:w-auto space-x-2">
                <input
                  type="email"
                  placeholder="tu@email.com"
                  className="px-6 py-3 rounded-xl text-gray-900 w-full md:w-72 outline-none"
                />
                <button className="bg-blue-900 px-6 py-3 rounded-xl font-bold hover:bg-black transition-colors">Unirse</button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Testimonials (Solo en Inicio) */}
      {activeTab === 'inicio' && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-center text-3xl font-bold text-blue-900 mb-16">Lo que dicen nuestros pacientes</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  name: 'Carlos Ruiz',
                  text: 'Excelente atención, recuperé mi movilidad en tiempo récord gracias a las sesiones personalizadas.',
                },
                {
                  name: 'Lucía Méndez',
                  text: 'La tecnología que usa César marcó la diferencia en mi lesión crónica de espalda.',
                },
                {
                  name: 'Andrés Silva',
                  text: 'Muy profesional y empático. Me explicó todo el proceso de mi rehabilitación deportiva.',
                },
              ].map((t) => (
                <div key={t.name} className="p-8 rounded-2xl bg-slate-50 relative">
                  <div className="text-blue-200 absolute top-4 left-4 text-6xl font-serif">“</div>
                  <p className="relative z-10 text-gray-700 italic mb-6 leading-relaxed">{t.text}</p>
                  <h4 className="font-bold text-blue-900">— {t.name}</h4>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="bg-slate-900 text-white pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <div className="flex items-center space-x-2">
                <Activity className="text-blue-500 w-8 h-8" />
                <span className="text-2xl font-bold">César Juárez</span>
              </div>
              <p className="text-slate-400 leading-relaxed">
                Centro especializado en fisioterapia, kinesiología y venta de equipo profesional.
              </p>
              <div className="flex space-x-4">
                <Facebook className="hover:text-blue-500 cursor-pointer" />
                <Instagram className="hover:text-blue-500 cursor-pointer" />
                <Twitter className="hover:text-blue-500 cursor-pointer" />
              </div>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6">Horario de Atención</h4>
              <ul className="space-y-4 text-slate-400">
                <li className="flex items-start">
                  <Clock size={18} className="mr-3 text-blue-500 mt-1" />
                  <div>
                    <span className="block text-white">Lunes a Viernes</span>
                    08:00 am - 19:00 pm
                  </div>
                </li>
                <li className="flex items-start">
                  <Clock size={18} className="mr-3 text-blue-500 mt-1" />
                  <div>
                    <span className="block text-white">Sábados</span>
                    08:00 am - 13:00 pm
                  </div>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6">Contacto</h4>
              <ul className="space-y-4 text-slate-400">
                <li className="flex items-center">
                  <MapPin size={18} className="mr-3 text-blue-500" />
                  Av. Principal #123, Ciudad de México
                </li>
                <li className="flex items-center">
                  <Phone size={18} className="mr-3 text-blue-500" />
                  +52 555 123 4567
                </li>
                <li className="flex items-center">
                  <Mail size={18} className="mr-3 text-blue-500" />
                  contacto@cesarjuarez.com
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6">Ubicación</h4>
              <div className="rounded-xl overflow-hidden h-40 bg-slate-800 flex items-center justify-center border border-slate-700">
                <span className="text-slate-500 flex flex-col items-center">
                  <MapPin className="mb-2" />
                  Mapa Interactivo
                </span>
              </div>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-slate-500 text-sm">
            <p>&copy; 2026 César Juárez González. Todos los derechos reservados.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <button className="hover:text-white">Aviso de Privacidad</button>
              <button className="hover:text-white">Términos y Condiciones</button>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <button
        className="fixed bottom-8 right-8 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform z-50"
        aria-label="WhatsApp"
      >
        <MessageSquare size={32} />
      </button>
    </div>
  );
}
