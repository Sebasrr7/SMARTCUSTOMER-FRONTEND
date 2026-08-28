import { MapPin, Home, CheckCircle2 } from "lucide-react";

export const AddressComponent = ({ address }) => {
  const addressCard = ({ street, postalCode, city, country }, key) => (
    <div
      key={key}
      className="min-w-[260px] max-w-sm bg-neutral-900/90 p-5 rounded-2xl border border-white/10 hover:border-amber-400/40 transition-all flex flex-col justify-between gap-4 shadow-md"
    >
      <div>
        <div className="flex items-center justify-between mb-3">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider bg-amber-400/10 text-amber-400 border border-amber-400/20 rounded-lg px-2.5 py-1">
            <CheckCircle2 size={12} />
            Dirección Registrada
          </span>
          <Home size={16} className="text-neutral-500" />
        </div>

        <p className="font-bold text-white text-base font-heading flex items-start gap-2">
          <MapPin size={16} className="text-amber-400 shrink-0 mt-1" />
          <span>{street || "Sin calle especificada"}</span>
        </p>

        <span className="text-neutral-400 text-xs mt-1.5 block pl-6">
          {postalCode ? `CP ${postalCode}, ` : ""}{city || ""}{country ? `, ${country}` : ""}
        </span>
      </div>

      <div className="text-[11px] text-neutral-500 pt-2 border-t border-white/5 pl-6">
        <span>Dirección de entrega y facturación</span>
      </div>
    </div>
  );

  const listOfAddress = () => {
    if (Array.isArray(address) && address.length > 0) {
      return address.map((item, i) => addressCard(item, i));
    }
    return (
      <p className="text-xs text-neutral-500 italic">
        No tienes direcciones registradas aún.
      </p>
    );
  };

  return (
    <div className="flex flex-row flex-wrap gap-4 overflow-x-auto pb-2">
      {listOfAddress()}
    </div>
  );
};

