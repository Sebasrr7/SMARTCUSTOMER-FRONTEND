import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  Heart,
  Minus,
  Plus,
  ShoppingCart,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Car,
  ChevronRight,
  ArrowLeft,
  FileCheck,
  PhoneCall,
  Clock,
  Award,
} from "lucide-react";

import { useAppDispatch, useAppSelector } from "../store/hooks";

import {
  onGetProductDetails,
  onAddToWishlist,
  onAddToCart,
  onRemoveFromWishlist,
  onRemoveFromCart,
} from "../store/actions";

const ProductDetails = () => {
  const { id } = useParams();
  const dispatch = useAppDispatch();

  const { currentProduct } = useAppSelector(
    (state) => state.shoppingReducer
  );

  const { wishlist, cart } = useAppSelector(
    (state) => state.userReducer
  );

  const {
    _id,
    banner,
    price,
    name,
    desc,
    type,
    available,
  } = currentProduct || {};

  useEffect(() => {
    if (id) {
      dispatch(onGetProductDetails(id));
    }
  }, [id, dispatch]);

  /*
   * Verificamos si el producto actual está en wishlist.
   */
  const isWishlisted =
    Array.isArray(wishlist) &&
    wishlist.some(
      (item) => String(item?._id) === String(_id)
    );

  /*
   * Buscamos el producto dentro del carrito.
   */
  const cartEntry =
    Array.isArray(cart) &&
    cart.find(
      ({ product }) =>
        String(product?._id) === String(_id) ||
        String(product) === String(_id)
    );

  const currentUnit = Number(cartEntry?.unit || 0);

  /*
   * ========================================================
   * CART
   * ========================================================
   *
   * IMPORTANTE:
   * onAddToCart recibe:
   *
   *   (productoCompleto, cantidad)
   *
   * Ya no enviamos solamente {_id, qty}.
   */
  const addCart = () => {
    if (!_id) {
      console.error(
        "No se puede agregar al carrito: falta _id"
      );
      return;
    }

    const quantity = currentUnit + 1;

    dispatch(
      onAddToCart(
        {
          _id,
          name,
          desc,
          type,
          banner,
          price,
          available,
        },
        quantity
      )
    );
  };

  const removeCart = () => {
    if (!_id) {
      return;
    }

    if (currentUnit > 1) {
      dispatch(
        onAddToCart(
          {
            _id,
            name,
            desc,
            type,
            banner,
            price,
            available,
          },
          currentUnit - 1
        )
      );
    } else if (currentUnit === 1) {
      dispatch(onRemoveFromCart(_id));
    }
  };

  /*
   * ========================================================
   * WISHLIST
   * ========================================================
   *
   * También enviamos el producto completo.
   */
  const toggleWishlist = () => {
    if (!_id) {
      console.error(
        "No se puede modificar favoritos: falta _id"
      );
      return;
    }

    if (isWishlisted) {
      dispatch(onRemoveFromWishlist(_id));
      return;
    }

    dispatch(
      onAddToWishlist({
        _id,
        name,
        desc,
        type,
        banner,
        price,
        available,
      })
    );
  };

  const isAvailable = available !== false;

  const formattedPrice =
    price != null
      ? Number(price).toLocaleString("es-CO")
      : "0";

  const estimatedMonthly =
    price != null
      ? Math.round(Number(price) / 48).toLocaleString(
          "es-CO"
        )
      : "0";

  /*
   * Mientras carga el producto.
   */
  if (!currentProduct || !_id) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex flex-col items-center justify-center text-white space-y-4">
        <div className="w-12 h-12 border-2 border-amber-400 border-t-transparent rounded-full animate-spin" />

        <p className="text-neutral-400 text-sm">
          Cargando especificaciones del vehículo...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#EDEDED] flex flex-col selection:bg-amber-400 selection:text-black">

      {/* =====================================================
          TOP BREADCRUMB
      ====================================================== */}
      <div className="border-b border-white/10 bg-neutral-950/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10 py-3.5 flex items-center justify-between text-xs text-neutral-400">

          <div className="flex items-center gap-2 overflow-x-auto whitespace-nowrap scrollbar-none">

            <Link
              to="/"
              className="hover:text-amber-400 transition-colors"
            >
              Inicio
            </Link>

            <ChevronRight
              size={14}
              className="text-neutral-600 shrink-0"
            />

            <Link
              to="/vehicles"
              className="hover:text-amber-400 transition-colors"
            >
              Vehículos
            </Link>

            {type && (
              <>
                <ChevronRight
                  size={14}
                  className="text-neutral-600 shrink-0"
                />

                <span className="capitalize text-neutral-300">
                  {type}
                </span>
              </>
            )}

            <ChevronRight
              size={14}
              className="text-neutral-600 shrink-0"
            />

            <span className="text-amber-400 font-medium truncate max-w-[200px] sm:max-w-xs">
              {name}
            </span>
          </div>

          <Link
            to="/vehicles"
            className="hidden sm:inline-flex items-center gap-1.5 text-neutral-400 hover:text-white transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Volver al catálogo</span>
          </Link>
        </div>
      </div>

      {/* =====================================================
          MAIN
      ====================================================== */}
      <main className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10 py-10 lg:py-14 w-full flex-1">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">

          {/* =================================================
              LEFT COLUMN
          ================================================== */}
          <div className="lg:col-span-7 space-y-6">

            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-b from-[#181818] to-[#0E0E0E] border border-white/10 shadow-2xl group">

              {/* BADGES */}
              <div className="absolute top-4 inset-x-4 flex items-center justify-between z-10 pointer-events-none">

                <span className="px-3 py-1 rounded-full bg-black/80 backdrop-blur-md border border-amber-400/30 text-amber-400 text-xs font-bold uppercase tracking-wider">
                  {type || "PREMIUM"}
                </span>

                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold tracking-wide backdrop-blur-md border ${
                    isAvailable
                      ? "bg-emerald-950/80 text-emerald-300 border-emerald-500/40"
                      : "bg-red-950/80 text-red-300 border-red-500/40"
                  }`}
                >
                  {isAvailable
                    ? "● Disponible en Showroom"
                    : "● Reservado"}
                </span>
              </div>

              {/* IMAGE */}
              <div className="aspect-[16/11] sm:aspect-[16/10] overflow-hidden flex items-center justify-center bg-black/40">

                <img
                  src={banner}
                  alt={name}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>

              {/* SEAL */}
              <div className="p-4 bg-black/70 backdrop-blur-md border-t border-white/5 flex items-center justify-between text-xs text-neutral-400">

                <span className="flex items-center gap-1.5 text-neutral-300">
                  <ShieldCheck
                    size={16}
                    className="text-amber-400"
                  />
                  Peritaje de 150 puntos certificado
                </span>

                <span className="flex items-center gap-1.5 text-neutral-300">
                  <Sparkles
                    size={16}
                    className="text-emerald-400"
                  />
                  Garantía mecánica 12 meses
                </span>
              </div>
            </div>

            {/* SPECS */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">

              <div className="p-4 rounded-2xl bg-neutral-900/70 border border-white/5 flex flex-col">
                <ShieldCheck
                  size={20}
                  className="text-amber-400 mb-2"
                />

                <span className="text-[10px] text-neutral-400 uppercase font-semibold">
                  Garantía
                </span>

                <span className="text-sm font-bold text-white mt-0.5">
                  12 Meses Incluida
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-neutral-900/70 border border-white/5 flex flex-col">
                <Award
                  size={20}
                  className="text-amber-400 mb-2"
                />

                <span className="text-[10px] text-neutral-400 uppercase font-semibold">
                  Peritaje
                </span>

                <span className="text-sm font-bold text-white mt-0.5">
                  150 Puntos Aprobado
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-neutral-900/70 border border-white/5 flex flex-col">
                <FileCheck
                  size={20}
                  className="text-emerald-400 mb-2"
                />

                <span className="text-[10px] text-neutral-400 uppercase font-semibold">
                  Documentación
                </span>

                <span className="text-sm font-bold text-white mt-0.5">
                  100% al Día
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-neutral-900/70 border border-white/5 flex flex-col">
                <Clock
                  size={20}
                  className="text-emerald-400 mb-2"
                />

                <span className="text-[10px] text-neutral-400 uppercase font-semibold">
                  Entrega
                </span>

                <span className="text-sm font-bold text-white mt-0.5">
                  Inmediata
                </span>
              </div>
            </div>
          </div>

          {/* =================================================
              RIGHT COLUMN
          ================================================== */}
          <div className="lg:col-span-5 space-y-6">

            {/* TITLE */}
            <div>

              <div className="inline-flex items-center gap-1.5 text-xs text-amber-400 font-semibold uppercase tracking-wider mb-2">

                <Car size={14} />

                <span>
                  Línea {type || "Exclusiva"}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-heading tracking-tight leading-tight">
                {name}
              </h1>

              {/* PRICE */}
              <div className="mt-4 p-5 rounded-2xl bg-gradient-to-r from-neutral-900 via-[#151515] to-neutral-900 border border-amber-400/30">

                <div className="flex items-baseline justify-between">

                  <span className="text-xs text-neutral-400 uppercase tracking-wider font-semibold">
                    Precio de Venta
                  </span>

                  <span className="text-xs text-emerald-400 font-medium">
                    IVA &amp; Documentos Incluidos
                  </span>
                </div>

                <div className="text-3xl sm:text-4xl font-extrabold text-amber-400 font-heading mt-1">
                  ${formattedPrice}
                </div>

                <p className="text-xs text-neutral-400 mt-2 border-t border-white/10 pt-2 flex items-center justify-between">

                  <span>
                    Financiamiento estimado:
                  </span>

                  <span className="text-neutral-200 font-bold">
                    Desde ${estimatedMonthly} / mes
                    (48 meses)
                  </span>
                </p>
              </div>
            </div>

            {/* DESCRIPTION */}
            <div className="space-y-2">

              <h3 className="text-sm font-bold text-neutral-200 uppercase tracking-wider font-heading">
                Descripción &amp; Especificaciones
              </h3>

              <p className="text-neutral-300 text-sm sm:text-base leading-relaxed font-light bg-neutral-900/40 p-4 rounded-xl border border-white/5">
                {desc ||
                  "Vehículo en estado impecable, peritaje certificado de 150 puntos, historial de mantenimientos al día y garantía mecánica directa por 12 meses."}
              </p>
            </div>

            {/* GUARANTEES */}
            <div className="space-y-2.5 pt-2">

              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-neutral-300">
                <CheckCircle2
                  size={16}
                  className="text-emerald-400 shrink-0"
                />

                <span>
                  Garantía de motor y transmisión de
                  12 meses o 20,000 km.
                </span>
              </div>

              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-neutral-300">
                <CheckCircle2
                  size={16}
                  className="text-emerald-400 shrink-0"
                />

                <span>
                  Traspaso y trámites de tránsito
                  gestionados al 100%.
                </span>
              </div>

              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-neutral-300">
                <CheckCircle2
                  size={16}
                  className="text-emerald-400 shrink-0"
                />

                <span>
                  Revisión técnica de antecedentes
                  judiciales y libre de embargos.
                </span>
              </div>
            </div>

            {/* =================================================
                ACTIONS
            ================================================== */}
            <div className="pt-4 space-y-3">

              <div className="flex items-center gap-3">

                {/* CART */}
                {cartEntry && currentUnit > 0 ? (

                  <div className="flex-1 flex items-center justify-between p-2 rounded-xl bg-neutral-900 border border-amber-400/40">

                    <button
                      onClick={removeCart}
                      className="w-11 h-11 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-white flex items-center justify-center transition-colors active:scale-95"
                      aria-label="Disminuir cantidad"
                    >
                      <Minus size={18} />
                    </button>

                    <div className="flex flex-col items-center">

                      <span className="text-xs text-neutral-400">
                        En el carrito
                      </span>

                      <span className="text-lg font-bold text-amber-400 font-heading">
                        {currentUnit} un.
                      </span>
                    </div>

                    <button
                      onClick={addCart}
                      className="w-11 h-11 rounded-lg bg-amber-400 hover:bg-amber-300 text-black flex items-center justify-center transition-colors active:scale-95 shadow-sm"
                      aria-label="Aumentar cantidad"
                    >
                      <Plus size={18} />
                    </button>
                  </div>

                ) : (

                  <button
                    onClick={addCart}
                    className="flex-1 py-4 px-6 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-black font-bold text-base sm:text-lg flex items-center justify-center gap-2.5 shadow-[0_4px_25px_rgba(245,158,11,0.35)] transition-all duration-300 active:scale-[0.99]"
                  >
                    <ShoppingCart size={20} />

                    <span>
                      Agregar al Carrito
                    </span>
                  </button>
                )}

                {/* WISHLIST */}
                <button
                  onClick={toggleWishlist}
                  className={`p-4 rounded-xl border flex items-center justify-center transition-all duration-300 active:scale-95 shrink-0 ${
                    isWishlisted
                      ? "bg-rose-950/70 border-rose-500/50 text-rose-400 shadow-[0_0_15px_rgba(244,63,94,0.3)]"
                      : "bg-neutral-900 border-white/10 text-neutral-400 hover:text-rose-400 hover:border-rose-400/40"
                  }`}
                  title={
                    isWishlisted
                      ? "Quitar de favoritos"
                      : "Guardar en favoritos"
                  }
                  aria-label={
                    isWishlisted
                      ? "Quitar de favoritos"
                      : "Guardar en favoritos"
                  }
                >
                  <Heart
                    size={22}
                    className={
                      isWishlisted
                        ? "fill-rose-400 text-rose-400"
                        : ""
                    }
                  />
                </button>
              </div>

              {/* VIP */}
              <div className="p-3.5 rounded-xl bg-neutral-900/50 border border-white/5 flex items-center justify-between text-xs text-neutral-400">

                <span className="flex items-center gap-2">

                  <PhoneCall
                    size={15}
                    className="text-amber-400"
                  />

                  ¿Deseas atención personalizada?
                </span>

                <span className="text-amber-400 font-semibold">
                  Asesor VIP en Línea
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export { ProductDetails };