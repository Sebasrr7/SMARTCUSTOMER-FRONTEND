import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  ShieldCheck,
  BadgeCheck,
  Wrench,
  Gauge,
  Sparkles,
  CheckCircle2,
  Car,
  ChevronRight,
  PhoneCall,
  MapPin,
  Clock,
  Shield,
  Award
} from "lucide-react";

const HERO_CAR_IMAGE =
  "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1200&q=85"; // High-end Porsche Taycan / Sports luxury vehicle

const CAR_SHOWCASE_1 =
  "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600&q=80"; // Porsche 911
const CAR_SHOWCASE_2 =
  "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=600&q=80"; // BMW M Series
const CAR_SHOWCASE_3 =
  "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=600&q=80"; // Mercedes AMG
const CAR_SHOWCASE_4 =
  "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=600&q=80"; // Luxury SUV

const BENEFITS_LIST = [
  {
    icon: ShieldCheck,
    title: "Garantía Integral 12 Meses",
    desc: "Cobertura mecánica, eléctrica y de transmisión incluida en cada vehículo entregado sin costo adicional.",
    tag: "Protección Total"
  },
  {
    icon: BadgeCheck,
    title: "Peritaje de 150 Puntos",
    desc: "Diagnóstico computarizado exhaustivo de motor, chasis, suspensión, frenos e interiores.",
    tag: "Certificado"
  },
  {
    icon: Wrench,
    title: "Primer Mantenimiento Gratis",
    desc: "Cambio de fluidos, filtros y revisión preventiva general en nuestra red de talleres especializados.",
    tag: "Post-Venta VIP"
  },
  {
    icon: Gauge,
    title: "Kilometraje 100% Verificado",
    desc: "Historial de mantenimientos oficial en concesionario y verificación legal libre de embargos.",
    tag: "Transparencia"
  },
];

const CATEGORIES_SHOWCASE = [
  {
    name: "Deportivos & Coupé",
    image: CAR_SHOWCASE_1,
    desc: "Rendimiento extremo y adrenalina pura",
    count: "Disponibilidad Inmediata"
  },
  {
    name: "SUVs de Lujo",
    image: CAR_SHOWCASE_4,
    desc: "Confort supremo y tracción todoterreno",
    count: "Familiares & Ejecutivos"
  },
  {
    name: "Sedán Premium",
    image: CAR_SHOWCASE_2,
    desc: "Sofisticación, tecnología y confort de marcha",
    count: "Gama Alta"
  },
  {
    name: "Híbridos & Eléctricos",
    image: CAR_SHOWCASE_3,
    desc: "El futuro de la movilidad sostenible con máxima potencia",
    count: "Eco-Performance"
  }
];

const STATS_DATA = [
  { value: "+1,200", label: "Vehículos Entregados", sub: "A nivel nacional con satisfacción garantizada" },
  { value: "150", label: "Puntos de Peritaje", sub: "Inspección rigurosa antes de cada entrega" },
  { value: "100%", label: "Historial Limpio", sub: "Sin siniestros ocultos ni pendientes legales" },
  { value: "4.9 ★", label: "Calificación de Clientes", sub: "Basado en más de 850 reseñas verificadas" }
];

const Home = () => {
  const [activeBenefit, setActiveBenefit] = useState(0);

  // Auto rotate benefits showcase
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveBenefit((prev) => (prev + 1) % BENEFITS_LIST.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#EDEDED] flex flex-col selection:bg-amber-400 selection:text-black">
      
      {/* -------------------- HERO SECTION -------------------- */}
      <section className="relative min-h-[90vh] lg:min-h-[95vh] flex items-center overflow-hidden pt-12 pb-16 sm:py-20 lg:py-24 border-b border-white/10">
        {/* Ambient Backlight Glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[900px] h-[450px] bg-amber-500/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute top-10 right-10 w-96 h-96 bg-neutral-800/20 rounded-full blur-[120px] pointer-events-none" />

        {/* Subtle grid background pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10 w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Hero Content */}
            <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6 sm:space-y-8 animate-fade-up">
              
              {/* Badge */}
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-neutral-900/90 border border-amber-400/30 text-amber-400 text-xs sm:text-sm font-semibold tracking-wide shadow-[0_0_20px_rgba(245,158,11,0.15)]">
                <Sparkles size={14} className="animate-spin-slow" />
                <span>EXPERIENCIA AUTOMOTRIZ DE ÉLITE</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white font-heading leading-[1.05]">
                Potencia, Elegancia &amp;{" "}
                <span className="gold-gradient-text block mt-1">
                  Distinción Real
                </span>
              </h1>

              {/* Subtitle */}
              <p className="text-base sm:text-lg lg:text-xl text-neutral-300 max-w-2xl font-light leading-relaxed">
                Descubre nuestra colección exclusiva de vehículos premium certificados.
                Cada automóvil cuenta con peritaje de 150 puntos, historial legal transparente y garantía mecánica de 12 meses.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto pt-2">
                <Link
                  to="/vehicles"
                  className="px-8 py-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-black font-bold text-base sm:text-lg flex items-center justify-center gap-2.5 shadow-[0_4px_25px_rgba(245,158,11,0.35)] hover:shadow-[0_6px_35px_rgba(245,158,11,0.5)] transition-all duration-300 transform hover:-translate-y-0.5"
                >
                  <Car size={20} />
                  <span>Explorar Catálogo</span>
                  <ArrowUpRight size={20} />
                </Link>

                <a
                  href="#beneficios"
                  className="px-8 py-4 rounded-xl bg-neutral-900/80 hover:bg-neutral-800 text-white font-semibold text-base sm:text-lg border border-white/15 hover:border-amber-400/40 flex items-center justify-center gap-2 transition-all duration-300"
                >
                  <ShieldCheck size={20} className="text-amber-400" />
                  <span>Nuestra Garantía</span>
                </a>
              </div>

              {/* Key Trust Signals */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-white/10 w-full text-xs sm:text-sm text-neutral-400">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                  <span>Peritaje 150 Pts</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-amber-400 shrink-0" />
                  <span>Garantía 12 Meses</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                  <span>Entrega Inmediata</span>
                </div>
              </div>

            </div>

            {/* Right Hero Visual Card */}
            <div className="lg:col-span-5 relative animate-fade-in delay-200">
              <div className="relative rounded-3xl p-1 bg-gradient-to-b from-amber-400/40 via-white/10 to-transparent shadow-2xl">
                <div className="relative rounded-[22px] overflow-hidden bg-neutral-950 border border-white/10 aspect-[4/3] sm:aspect-[16/11]">
                  <img
                    src={HERO_CAR_IMAGE}
                    alt="Vehículo de Lujo Concesionario"
                    className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                  
                  {/* Floating Price/Feature Tag */}
                  <div className="absolute bottom-4 inset-x-4 p-4 rounded-xl bg-black/80 backdrop-blur-md border border-white/15 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-amber-400 uppercase tracking-widest font-semibold block">
                        Modelo Destacado
                      </span>
                      <span className="text-white font-bold text-base sm:text-lg font-heading">
                        Superdeportivos &amp; Gran Turismo
                      </span>
                    </div>
                    <Link
                      to="/vehicles"
                      className="w-10 h-10 rounded-lg bg-amber-400 text-black flex items-center justify-center hover:bg-amber-300 transition-colors shadow-sm shrink-0"
                    >
                      <ArrowUpRight size={20} />
                    </Link>
                  </div>

                  {/* Corner Badge */}
                  <div className="absolute top-4 left-4 bg-black/75 backdrop-blur-md px-3 py-1 rounded-full border border-amber-400/30 text-amber-400 text-xs font-semibold flex items-center gap-1.5">
                    <Award size={14} />
                    <span>Certificación Premium</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* -------------------- METRICS / STATS BAR -------------------- */}
      <section className="py-12 bg-neutral-950 border-b border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {STATS_DATA.map((stat, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-neutral-900/50 border border-white/5 flex flex-col justify-between hover:border-amber-400/30 transition-all group"
              >
                <div>
                  <span className="text-3xl sm:text-4xl font-extrabold text-white group-hover:text-amber-400 transition-colors font-heading tracking-tight">
                    {stat.value}
                  </span>
                  <h4 className="text-sm sm:text-base font-bold text-neutral-200 mt-1 font-heading">
                    {stat.label}
                  </h4>
                </div>
                <p className="text-xs text-neutral-400 mt-2 leading-relaxed">
                  {stat.sub}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------- CATEGORIES / SHOWCASE -------------------- */}
      <section className="py-20 sm:py-24 max-w-7xl mx-auto px-4 sm:px-8 lg:px-10 w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-amber-400 text-xs sm:text-sm font-semibold tracking-wider uppercase mb-2">
              <Car size={16} />
              <span>Gama de Vehículos</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold text-white font-heading tracking-tight">
              Encuentra la Línea Perfecta Para Ti
            </h2>
          </div>
          <Link
            to="/vehicles"
            className="inline-flex items-center gap-2 text-amber-400 hover:text-amber-300 font-semibold text-base transition-colors group"
          >
            <span>Ver todo el inventario</span>
            <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {CATEGORIES_SHOWCASE.map((cat, idx) => (
            <Link
              key={idx}
              to="/vehicles"
              className="group relative rounded-2xl overflow-hidden bg-neutral-900 border border-white/10 hover:border-amber-400/50 shadow-xl transition-all duration-500 hover:-translate-y-2 flex flex-col"
            >
              <div className="aspect-[4/3] overflow-hidden relative">
                <img
                  src={cat.image}
                  alt={cat.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-black/40 to-transparent" />
                <span className="absolute top-3 right-3 text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-md bg-black/70 backdrop-blur-md text-amber-400 border border-amber-400/20">
                  {cat.count}
                </span>
              </div>
              <div className="p-5 flex flex-col flex-1 justify-between bg-[#0F0F0F]">
                <div>
                  <h3 className="text-white text-lg font-bold font-heading group-hover:text-amber-400 transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-neutral-400 text-xs sm:text-sm mt-1.5 leading-relaxed">
                    {cat.desc}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-xs font-semibold text-neutral-300 group-hover:text-amber-400 transition-colors">
                  <span>Explorar modelos</span>
                  <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* -------------------- BENEFITS & CERTIFICATION -------------------- */}
      <section id="beneficios" className="py-20 sm:py-24 bg-neutral-950 border-y border-white/10 relative overflow-hidden">
        {/* Ambient lighting */}
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 text-amber-400 text-xs font-semibold uppercase tracking-wider border border-amber-400/20">
              <ShieldCheck size={14} />
              Estándar de Calidad Autos Énfasis
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold text-white font-heading tracking-tight">
              ¿Por Qué Comprar Con Nosotros?
            </h2>
            <p className="text-neutral-400 text-base sm:text-lg font-light">
              Garantizamos una experiencia de compra transparente, segura y libre de sorpresas. Tu tranquilidad es nuestra prioridad.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {BENEFITS_LIST.map((benefit, idx) => {
              const Icon = benefit.icon;
              const isActive = idx === activeBenefit;
              return (
                <div
                  key={idx}
                  onClick={() => setActiveBenefit(idx)}
                  className={`p-6 sm:p-7 rounded-2xl bg-neutral-900/60 border transition-all duration-500 flex flex-col justify-between group shadow-lg cursor-pointer ${
                    isActive
                      ? "border-amber-400/60 bg-neutral-900 shadow-[0_8px_30px_rgba(245,158,11,0.15)] -translate-y-1"
                      : "border-white/10 hover:border-amber-400/40 hover:bg-neutral-900"
                  }`}
                >
                  <div>
                    <div className={`w-12 h-12 rounded-xl border flex items-center justify-center mb-5 transition-all duration-300 ${
                      isActive
                        ? "bg-amber-400 text-black border-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.3)]"
                        : "bg-amber-400/10 border-amber-400/20 text-amber-400 group-hover:bg-amber-400 group-hover:text-black"
                    }`}>
                      <Icon size={24} />
                    </div>
                    <span className="text-[11px] font-bold text-amber-400/90 tracking-wider uppercase block mb-1">
                      {benefit.tag}
                    </span>
                    <h3 className="text-xl font-bold text-white font-heading group-hover:text-amber-400 transition-colors">
                      {benefit.title}
                    </h3>
                    <p className="text-neutral-400 text-sm mt-2.5 leading-relaxed">
                      {benefit.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-1.5 text-xs text-neutral-400">
                    <CheckCircle2 size={14} className="text-emerald-400" />
                    <span>Certificado por contrato</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Guarantee Banner Card */}
          <div className="mt-12 p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-neutral-900 via-[#141414] to-neutral-900 border border-amber-400/30 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-2xl">
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 rounded-2xl bg-amber-400 text-black flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(245,158,11,0.3)]">
                <Award size={36} />
              </div>
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold text-white font-heading">
                  Inspección y Peritaje Certificado
                </h3>
                <p className="text-neutral-300 text-sm sm:text-base mt-1 max-w-xl">
                  Cada vehículo es sometido a escaneo computarizado OBD2, prueba de compresión, verificación de carrocería y revisión de antecedentes judiciales.
                </p>
              </div>
            </div>
            <Link
              to="/vehicles"
              className="px-7 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-bold text-base transition-colors shrink-0 flex items-center gap-2 shadow-md"
            >
              <span>Ver Vehículos Disponibles</span>
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* -------------------- FINAL CALL TO ACTION -------------------- */}
      <section className="py-20 sm:py-28 relative overflow-hidden bg-gradient-to-b from-neutral-950 via-[#0D0D0D] to-[#0A0A0A]">
        <div className="max-w-5xl mx-auto px-4 sm:px-8 text-center relative z-10 space-y-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 text-black mx-auto flex items-center justify-center shadow-[0_0_25px_rgba(245,158,11,0.4)]">
            <Car size={32} />
          </div>

          <h2 className="text-4xl sm:text-6xl font-extrabold text-white font-heading tracking-tight">
            El Auto de Tus Sueños a Solo Un Clic de Distancia
          </h2>

          <p className="text-neutral-300 text-base sm:text-xl max-w-2xl mx-auto font-light leading-relaxed">
            Revisa nuestro catálogo en línea, añade tu vehículo favorito al carrito y da el primer paso hacia una conducción sin límites.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              to="/vehicles"
              className="w-full sm:w-auto px-10 py-4 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-black font-bold text-lg flex items-center justify-center gap-2 shadow-[0_4px_30px_rgba(245,158,11,0.4)] transition-all transform hover:-translate-y-0.5"
            >
              <Car size={22} />
              <span>Explorar Todos los Vehículos</span>
              <ArrowUpRight size={22} />
            </Link>

            <Link
              to="/login"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white font-semibold text-lg border border-white/15 hover:border-amber-400/40 transition-colors"
            >
              <span>Acceder a Mi Cuenta</span>
            </Link>
          </div>
        </div>
      </section>

      {/* -------------------- LUXURY FOOTER -------------------- */}
      <footer className="bg-black border-t border-white/10 pt-16 pb-12 text-sm text-neutral-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-12 pb-12 border-b border-white/10">
            
            {/* Brand column */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 p-0.5">
                  <div className="w-full h-full bg-black rounded-[10px] flex items-center justify-center">
                    <Car size={18} className="text-amber-400" />
                  </div>
                </div>
                <span className="text-white text-lg font-bold tracking-tight font-heading">
                  AUTOS <span className="text-amber-400">ÉNFASIS</span>
                </span>
              </div>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                Concesionario de vehículos premium y deportivos seleccionados con los más estrictos estándares de calidad y peritaje mecánico.
              </p>
              <div className="flex items-center gap-3 pt-2 text-amber-400 text-xs font-semibold">
                <Shield size={16} />
                <span>Garantía de Satisfacción 100%</span>
              </div>
            </div>

            {/* Links column */}
            <div>
              <h4 className="text-white font-bold uppercase tracking-wider text-xs mb-4 font-heading">
                Navegación
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm">
                <li>
                  <Link to="/" className="hover:text-amber-400 transition-colors">Inicio</Link>
                </li>
                <li>
                  <Link to="/vehicles" className="hover:text-amber-400 transition-colors">Catálogo de Vehículos</Link>
                </li>
                <li>
                  <a href="#beneficios" className="hover:text-amber-400 transition-colors">Beneficios &amp; Garantía</a>
                </li>
                <li>
                  <Link to="/login" className="hover:text-amber-400 transition-colors">Portal de Clientes</Link>
                </li>
              </ul>
            </div>

            {/* Hours & Attention */}
            <div>
              <h4 className="text-white font-bold uppercase tracking-wider text-xs mb-4 font-heading">
                Horarios de Atención
              </h4>
              <div className="space-y-3 text-xs sm:text-sm">
                <div className="flex items-start gap-2">
                  <Clock size={16} className="text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-neutral-200 block font-medium">Lunes a Viernes</span>
                    <span className="text-neutral-400">8:00 AM - 7:00 PM</span>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Clock size={16} className="text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-neutral-200 block font-medium">Sábados y Domingos</span>
                    <span className="text-neutral-400">9:00 AM - 5:00 PM</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact & Location */}
            <div>
              <h4 className="text-white font-bold uppercase tracking-wider text-xs mb-4 font-heading">
                Showroom Principal
              </h4>
              <div className="space-y-3 text-xs sm:text-sm">
                <div className="flex items-start gap-2">
                  <MapPin size={16} className="text-amber-400 shrink-0 mt-0.5" />
                  <span>Av. Principal de Automotores #100-24, Bogotá, Colombia</span>
                </div>
                <div className="flex items-center gap-2">
                  <PhoneCall size={16} className="text-amber-400 shrink-0" />
                  <span>+57 (601) 800-AUTOS</span>
                </div>
              </div>
            </div>

          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
            <p>© {new Date().getFullYear()} Autos Énfasis-I. Todos los derechos reservados.</p>
            <p className="flex items-center gap-4">
              <span>Términos y Condiciones</span>
              <span>•</span>
              <span>Política de Privacidad</span>
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
};

export { Home };

