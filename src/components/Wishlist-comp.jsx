import { Trash2, ShieldCheck, Eye } from "lucide-react";
import { Link } from "react-router-dom";

export const WishItem = ({ item, onTapRemove }) => {
  const { _id, name, desc, price, banner, type } = item || {};

  const formattedPrice = price != null ? Number(price).toLocaleString("es-CO") : "0";

  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 p-4 sm:p-5 mb-4 rounded-2xl bg-neutral-900/80 border border-white/10 hover:border-amber-400/40 transition-all duration-300 shadow-md group">
      {/* Thumbnail */}
      <Link to={"/details/" + _id} className="relative w-full sm:w-36 h-28 rounded-xl overflow-hidden bg-black shrink-0">
        <img
          src={banner}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {type && (
          <span className="absolute top-2 left-2 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-black/80 text-amber-400 border border-amber-400/20">
            {type}
          </span>
        )}
      </Link>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <Link to={"/details/" + _id} className="block">
          <h4 className="text-white font-bold text-base sm:text-lg font-heading group-hover:text-amber-400 transition-colors truncate">
            {name}
          </h4>
        </Link>
        <p className="text-neutral-400 text-xs line-clamp-1 mt-0.5">
          {desc || "Vehículo con peritaje certificado y garantía directa."}
        </p>
        <div className="flex items-center gap-3 mt-2 text-xs text-neutral-400">
          <span className="text-amber-400 font-bold font-heading text-base">
            ${formattedPrice}
          </span>
          <span className="text-neutral-600">•</span>
          <span className="text-emerald-400 text-[11px] flex items-center gap-1">
            <ShieldCheck size={12} /> Garantía 12M
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between sm:justify-end gap-3 pt-3 sm:pt-0 border-t sm:border-t-0 border-white/5">
        <Link
          to={"/details/" + _id}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-white text-xs font-semibold border border-white/10 transition-colors"
        >
          <Eye size={14} />
          <span>Ver Detalles</span>
        </Link>

        <button
          className="p-2.5 rounded-xl text-neutral-400 hover:text-rose-400 hover:bg-rose-950/40 border border-white/10 hover:border-rose-500/30 transition-colors"
          title="Eliminar de favoritos"
          onClick={() => onTapRemove(_id)}
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
};

