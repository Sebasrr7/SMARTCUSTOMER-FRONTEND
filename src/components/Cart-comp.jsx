import { Minus, Plus, Trash2, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

export const CartItem = ({ item, onAdd, onRemove }) => {
  const productObj = item?.product || {};
  const { _id, name, desc, price, banner, type } = productObj;

  const currentUnit = item?.unit || 1;

  const addCart = () => {
    onAdd({ _id, qty: currentUnit + 1 });
  };

  const removeCart = () => {
    if (!item) return;
    if (currentUnit > 1) {
      onAdd({ _id, qty: currentUnit - 1 });
    } else {
      onRemove({ _id });
    }
  };

  const deleteItem = () => {
    onRemove({ _id });
  };

  if (!item || !item.product) {
    return null;
  }

  const formattedPrice = price != null ? Number(price).toLocaleString("es-CO") : "0";
  const itemTotal = price != null ? Number(price * currentUnit).toLocaleString("es-CO") : "0";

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
          <span className="text-amber-400 font-bold font-heading">
            ${formattedPrice} <span className="text-neutral-500 font-normal text-[11px]">/ unidad</span>
          </span>
          <span className="text-neutral-600">•</span>
          <span className="text-emerald-400 text-[11px] flex items-center gap-1">
            <ShieldCheck size={12} /> Garantía 12M
          </span>
        </div>
      </div>

      {/* Stepper & Total */}
      <div className="flex items-center justify-between sm:justify-end gap-5 pt-3 sm:pt-0 border-t sm:border-t-0 border-white/5">
        <div className="flex items-center gap-2 bg-black/60 p-1 rounded-xl border border-white/10">
          <button
            onClick={removeCart}
            className="w-8 h-8 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-white flex items-center justify-center transition-colors"
            title="Disminuir"
          >
            <Minus size={14} />
          </button>
          <span className="text-sm font-bold text-white w-7 text-center font-heading">
            {currentUnit}
          </span>
          <button
            onClick={addCart}
            className="w-8 h-8 rounded-lg bg-amber-400 hover:bg-amber-300 text-black flex items-center justify-center transition-colors shadow-sm"
            title="Aumentar"
          >
            <Plus size={14} />
          </button>
        </div>

        <div className="text-right min-w-[90px]">
          <span className="text-[10px] text-neutral-500 block uppercase font-medium">Subtotal</span>
          <span className="text-base font-extrabold text-amber-400 font-heading">
            ${itemTotal}
          </span>
        </div>

        <button
          onClick={deleteItem}
          className="p-2 rounded-xl text-neutral-500 hover:text-rose-400 hover:bg-rose-950/40 transition-colors"
          title="Eliminar del carrito"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
};

