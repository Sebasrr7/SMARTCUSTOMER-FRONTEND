import { Eye, Calendar, ShieldCheck, Car } from "lucide-react";

export const OrderItem = ({ item, onTapViewMore }) => {
  const {
    _id,
    txnId,
    amount,
    status,
    date,
    items = [],
  } = item || {};

  const formattedDate = date
    ? new Date(date).toLocaleDateString("es-CO", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "Fecha reciente";

  const orderNumber = txnId || _id || "ORD-000";
  const formattedAmount = Number(amount || 0).toLocaleString("es-CO");

  return (
    <div className="flex flex-col gap-4 mb-4 p-5 sm:p-6 border border-white/10 rounded-2xl bg-neutral-900/80 hover:border-amber-400/40 transition-all duration-300 shadow-md">
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3 border-b border-white/5">
        <div>
          <span className="text-[10px] text-neutral-400 uppercase tracking-widest font-semibold block">
            Comprobante de Pedido
          </span>
          <p className="font-bold text-white text-base sm:text-lg font-heading break-all mt-0.5">
            #{orderNumber}
          </p>
        </div>

        <div className="text-left sm:text-right">
          <span className="text-[10px] text-neutral-400 uppercase tracking-widest font-semibold block">
            Monto Total
          </span>
          <p className="font-extrabold text-xl sm:text-2xl text-amber-400 font-heading">
            ${formattedAmount}
          </p>
        </div>
      </div>

      {/* Meta Bar */}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-neutral-300">
        <div className="flex items-center gap-1.5">
          <span className="text-neutral-500">Estado:</span>
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase bg-emerald-950/80 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            {status || "Procesado / Confirmado"}
          </span>
        </div>

        <div className="flex items-center gap-1.5 text-neutral-400">
          <Calendar size={13} className="text-amber-400" />
          <span>{formattedDate}</span>
        </div>

        <div className="flex items-center gap-1.5 text-neutral-400">
          <Car size={13} className="text-amber-400" />
          <span>{items.length} {items.length === 1 ? "vehículo" : "vehículos"}</span>
        </div>
      </div>

      {/* Items list if available */}
      {Array.isArray(items) && items.length > 0 && (
        <div className="pt-2 flex flex-wrap gap-2">
          {items.map((prod, idx) => (
            <div key={idx} className="flex items-center gap-2 p-2 rounded-xl bg-black/40 border border-white/5 text-xs text-neutral-300">
              {prod.product?.banner && (
                <img src={prod.product.banner} alt="" className="w-10 h-7 object-cover rounded" />
              )}
              <span className="font-semibold">{prod.product?.name || "Vehículo"}</span>
              <span className="text-neutral-500">x{prod.unit || 1}</span>
            </div>
          ))}
        </div>
      )}

      {/* Footer Action */}
      <div className="pt-2 flex items-center justify-between">
        <span className="text-[11px] text-neutral-500 flex items-center gap-1">
          <ShieldCheck size={13} className="text-emerald-400" /> Garantía de compra vigente
        </span>

        <button
          type="button"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-semibold text-xs transition-colors shadow-sm"
          onClick={() => onTapViewMore(_id)}
        >
          <Eye size={14} />
          <span>Ver Detalles</span>
        </button>
      </div>
    </div>
  );
};

