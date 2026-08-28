import { Link } from 'react-router-dom';
import { ArrowUpRight, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';

const ProductCard = ({ item }) => {
  const { _id, banner, price, name, desc, available, type } = item || {};

  const isAvailable = available !== false;
  const formattedPrice = price != null ? Number(price).toLocaleString('es-CO') : '0';

  return (
    <Link
      to={"/details/" + _id}
      className="group flex flex-col bg-gradient-to-b from-[#161616] to-[#0E0E0E] rounded-2xl overflow-hidden border border-white/10 hover:border-amber-400/50 shadow-lg hover:shadow-[0_12px_32px_rgba(245,158,11,0.15)] transition-all duration-300 hover:-translate-y-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 relative"
    >
      {/* Visual Image Stage */}
      <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-b from-neutral-900 to-black flex items-center justify-center">
        {/* Ambient vehicle glow */}
        <div className="absolute inset-0 bg-radial from-amber-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

        <img
          src={banner}
          alt={name}
          loading="lazy"
          className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out"
        />

        {/* Gradient shadow for contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E0E] via-transparent to-black/40 pointer-events-none" />

        {/* Top Badges */}
        <div className="absolute top-3 inset-x-3 flex items-center justify-between pointer-events-none">
          {type ? (
            <span className="bg-black/75 backdrop-blur-md text-amber-400 text-[11px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-lg border border-amber-400/20 shadow-sm">
              {type}
            </span>
          ) : <div />}

          <span
            className={`text-[11px] font-semibold tracking-wide px-2.5 py-1 rounded-lg backdrop-blur-md flex items-center gap-1.5 shadow-sm border ${
              isAvailable
                ? "bg-emerald-950/80 text-emerald-300 border-emerald-500/30"
                : "bg-neutral-900/80 text-neutral-400 border-white/10"
            }`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${isAvailable ? "bg-emerald-400 animate-pulse" : "bg-neutral-500"}`} />
            {isAvailable ? "Disponible" : "Reservado"}
          </span>
        </div>
      </div>

      {/* Card Content */}
      <div className="flex flex-col flex-1 p-5 gap-3">
        <div>
          <h3 className="text-white text-lg sm:text-xl font-bold tracking-tight font-heading group-hover:text-amber-400 transition-colors line-clamp-1">
            {name}
          </h3>
          <p className="text-neutral-400 text-xs sm:text-sm line-clamp-2 mt-1 leading-relaxed">
            {desc || "Vehículo certificado con peritaje e historial verificado por nuestros expertos."}
          </p>
        </div>

        {/* Quick Specs / Trust Tags */}
        <div className="flex items-center gap-3 text-[11px] text-neutral-400 py-1.5 border-y border-white/5">
          <span className="flex items-center gap-1 text-neutral-300">
            <ShieldCheck size={13} className="text-amber-400 shrink-0" />
            Garantía 12M
          </span>
          <span className="text-neutral-600">•</span>
          <span className="flex items-center gap-1 text-neutral-300">
            <Sparkles size={13} className="text-amber-400 shrink-0" />
            Peritaje 150 pts
          </span>
          <span className="text-neutral-600">•</span>
          <span className="flex items-center gap-1 text-neutral-300">
            <CheckCircle2 size={13} className="text-emerald-400 shrink-0" />
            100% Legal
          </span>
        </div>

        {/* Price & CTA Action */}
        <div className="mt-auto pt-2 flex items-center justify-between gap-2">
          <div className="flex flex-col">
            <span className="text-[10px] text-neutral-400 uppercase tracking-wider font-medium">
              Precio Exclusivo
            </span>
            <span className="text-xl sm:text-2xl font-extrabold text-amber-400 font-heading">
              ${formattedPrice}
            </span>
          </div>

          <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 group-hover:border-amber-400/40 group-hover:bg-amber-400 group-hover:text-black text-white flex items-center justify-center transition-all duration-300 shadow-sm shrink-0">
            <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </div>
        </div>
      </div>
    </Link>
  );
};

export { ProductCard };

