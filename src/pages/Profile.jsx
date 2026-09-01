import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ShoppingCart,
  Heart,
  ListOrdered,
  Gift,
  Car,
  Mail,
  Phone,
  LogOut,
  MapPin,
  Plus,
  ShieldCheck,
  ArrowUpRight,
  UserCheck
} from "lucide-react";
import {
  onRemoveFromWishlist,
  onViewProfile,
  onAddToCart,
  onRemoveFromCart,
  onCreateAddress,
  onPlaceOrder,
  onLogout,
} from "../store/actions";
import { AddressComponent } from "../components/Address-comp";
import { CartItem } from "../components/Cart-comp";
import { WishItem } from "../components/Wishlist-comp";
import { OrderItem } from "../components/Order-comp";
import { useAppDispatch, useAppSelector } from "../store/hooks";

const TABS = [
  { key: "cart", label: "Mi Carrito", icon: ShoppingCart },
  { key: "wishlist", label: "Lista de Deseos", icon: Heart },
  { key: "orders", label: "Historial de Pedidos", icon: ListOrdered },
];

const displayNameFrom = (email) => {
  if (!email) return "";
  return email
    .split("@")[0]
    .split(/[._-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
};

const Profile = () => {
  const { user, profile, wishlist = [], cart = [], orders = [], address = [] } = useAppSelector(
    (state) => state.userReducer
  );
  const dispatch = useAppDispatch();

  const [activeTab, setActiveTab] = useState("cart");
  const [showAddressForm, setShowAddressForm] = useState(false);
  
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [country, setCountry] = useState("");
  const [isOrdering, setIsOrdering] = useState(false);

  const { token } = user;

  useEffect(() => {
    if (token) {
      dispatch(onViewProfile());
    }
  }, [token, dispatch]);

  const onAdd = ({ _id, qty }) => {
    dispatch(onAddToCart({ _id, qty }));
  };

  const onRemove = ({ _id }) => {
    dispatch(onRemoveFromCart(_id));
  };

  const removeFromWishlist = (_id) => {
    dispatch(onRemoveFromWishlist(_id));
  };

  const onTapPlaceOrder = async () => {
    setIsOrdering(true);
    const txnId = "TXN-" + Math.random().toString(36).substring(2, 9).toUpperCase();
    await dispatch(onPlaceOrder({ txnId }));
    setIsOrdering(false);
    setActiveTab("orders");
  };

  const addNewAddress = (e) => {
    e?.preventDefault?.();
    if (!street) return;
    dispatch(onCreateAddress({ street, postalCode, city, country }));
    setStreet("");
    setCity("");
    setState("");
    setPostalCode("");
    setCountry("");
    setShowAddressForm(false);
  };

  const emptyState = (message, submessage, buttonText, buttonTo) => (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="w-16 h-16 rounded-2xl bg-neutral-900 border border-white/10 text-amber-400 flex items-center justify-center mb-4 shadow-lg">
        <Car size={32} />
      </div>
      <h3 className="text-lg sm:text-xl font-bold text-white font-heading">
        {message}
      </h3>
      <p className="text-neutral-400 text-xs sm:text-sm mt-1 max-w-sm">
        {submessage}
      </p>
      <Link
        to={buttonTo || "/vehicles"}
        className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-400 text-black font-bold text-sm hover:bg-amber-300 transition-all shadow-md"
      >
        <Car size={16} />
        <span>{buttonText || "Explorar Catálogo"}</span>
      </Link>
    </div>
  );

  const displayName = displayNameFrom(profile?.email) || "Cliente VIP";
  const initial = (displayName || profile?.email || "U").charAt(0).toUpperCase();

  const totalAmount = Array.isArray(cart)
    ? cart.reduce((sum, item) => {
        const pPrice = item?.product?.price || 0;
        const pUnit = item?.unit || 1;
        return sum + pUnit * pPrice;
      }, 0)
    : 0;

  const totalUnits = Array.isArray(cart)
    ? cart.reduce((sum, item) => sum + (item?.unit || 1), 0)
    : 0;

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#EDEDED] flex flex-col selection:bg-amber-400 selection:text-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10 py-8 sm:py-10 w-full flex-1 space-y-8">
        
        {/* VIP Account Header */}
        <header className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-neutral-900 via-[#151515] to-neutral-900 border border-white/10 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
          {/* Ambient Glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-[100px] pointer-events-none" />

          <div className="flex items-center gap-5 relative z-10">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-amber-400 via-amber-500 to-amber-700 p-0.5 shadow-[0_0_25px_rgba(245,158,11,0.3)] shrink-0">
              <div className="w-full h-full bg-black rounded-[14px] flex items-center justify-center text-2xl sm:text-3xl font-extrabold text-amber-400 font-heading">
                {initial}
              </div>
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-widest text-amber-400 px-2.5 py-0.5 rounded-full bg-amber-400/10 border border-amber-400/20">
                  Membresía VIP
                </span>
                <span className="text-neutral-500 text-xs flex items-center gap-1">
                  <UserCheck size={12} className="text-emerald-400" /> Verificado
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading mt-1 truncate">
                {displayName}
              </h1>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-1 mt-1 text-xs text-neutral-400">
                {profile?.email && (
                  <span className="flex items-center gap-1.5 truncate">
                    <Mail size={13} className="text-amber-400 shrink-0" />
                    <span>{profile.email}</span>
                  </span>
                )}
                {profile?.phone && (
                  <span className="flex items-center gap-1.5">
                    <Phone size={13} className="text-amber-400 shrink-0" />
                    <span>{profile.phone}</span>
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Quick Action CTAs */}
          <div className="flex items-center gap-3 relative z-10 self-stretch sm:self-auto">
            <Link
              to="/vehicles"
              className="flex-1 sm:flex-initial px-5 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-black font-bold text-sm flex items-center justify-center gap-2 shadow-md transition-all"
            >
              <Car size={16} />
              <span>Ver Catálogo</span>
            </Link>

            <button
              type="button"
              onClick={() => dispatch(onLogout())}
              className="px-4 py-3 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-300 hover:text-white border border-white/10 text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
              title="Cerrar sesión"
            >
              <LogOut size={16} />
              <span className="hidden sm:inline">Cerrar Sesión</span>
            </button>
          </div>
        </header>

        {/* Address Management Section */}
        <section className="p-6 sm:p-8 rounded-3xl bg-neutral-950 border border-white/10 shadow-lg space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MapPin size={20} className="text-amber-400" />
              <h2 className="text-lg sm:text-xl font-bold text-white font-heading">
                Direcciones de Entrega
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setShowAddressForm(!showAddressForm)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-amber-400 border border-amber-400/30 text-xs font-semibold transition-colors"
            >
              <Plus size={14} />
              <span>{showAddressForm ? "Cancelar" : "Agregar Dirección"}</span>
            </button>
          </div>

          {/* New Address Collapsible Form */}
          {showAddressForm && (
            <form onSubmit={addNewAddress} className="p-5 rounded-2xl bg-neutral-900/90 border border-amber-400/30 animate-fade-in space-y-4">
              <h3 className="text-sm font-bold text-white font-heading uppercase tracking-wider">
                Nueva Dirección de Despacho
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-neutral-400 mb-1">Calle y Número *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. Calle 100 # 15-20"
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-neutral-950 border border-white/10 rounded-xl text-white text-sm focus:border-amber-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-400 mb-1">Ciudad *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. Bogotá"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-neutral-950 border border-white/10 rounded-xl text-white text-sm focus:border-amber-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-400 mb-1">Departamento / Estado</label>
                  <input
                    type="text"
                    placeholder="Ej. Cundinamarca"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-neutral-950 border border-white/10 rounded-xl text-white text-sm focus:border-amber-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-400 mb-1">Código Postal</label>
                  <input
                    type="text"
                    placeholder="Ej. 110111"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-neutral-950 border border-white/10 rounded-xl text-white text-sm focus:border-amber-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-400 mb-1">País</label>
                  <input
                    type="text"
                    placeholder="Ej. Colombia"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-neutral-950 border border-white/10 rounded-xl text-white text-sm focus:border-amber-400 focus:outline-none"
                  />
                </div>
                <div className="flex items-end">
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-bold text-sm shadow-md transition-colors"
                  >
                    Guardar Dirección
                  </button>
                </div>
              </div>
            </form>
          )}

          {/* List of Registered Addresses */}
          <AddressComponent address={address} />
        </section>

        {/* Dashboard Tabs & Content */}
        <section className="space-y-6">
          {/* Tab Selector */}
          <div className="flex items-center gap-2 border-b border-white/10 pb-2 overflow-x-auto scrollbar-none">
            {TABS.map(({ key, label, icon: Icon }) => {
              const isActive = activeTab === key;
              const count =
                key === "cart"
                  ? totalUnits
                  : key === "wishlist"
                  ? wishlist.length
                  : orders.length;

              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(key)}
                  className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-xs sm:text-sm font-semibold transition-all shrink-0 ${
                    isActive
                      ? "bg-amber-400 text-black shadow-[0_0_15px_rgba(245,158,11,0.3)]"
                      : "bg-neutral-900/60 text-neutral-400 hover:text-white hover:bg-neutral-900 border border-white/5"
                  }`}
                >
                  <Icon size={16} />
                  <span>{label}</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                    isActive ? "bg-black/20 text-black" : "bg-white/10 text-neutral-400"
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Tab Content Panels */}
          <div className="p-6 sm:p-8 rounded-3xl bg-neutral-950 border border-white/10 shadow-xl min-h-[22rem]">
            {/* CART TAB */}
            {activeTab === "cart" && (
              <div>
                {Array.isArray(cart) && cart.length > 0 ? (
                  <div className="space-y-6">
                    <div className="divide-y divide-white/5">
                      {cart.map((item, i) => (
                        <CartItem
                          key={i}
                          item={item}
                          onAdd={onAdd}
                          onRemove={onRemove}
                        />
                      ))}
                    </div>

                    {/* Order Summary & Checkout Box */}
                    <div className="mt-8 p-6 rounded-2xl bg-gradient-to-r from-neutral-900 via-[#151515] to-neutral-900 border border-amber-400/30 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
                      <div className="space-y-1 text-center md:text-left">
                        <span className="text-xs text-neutral-400 uppercase font-semibold">Total a Liquidar</span>
                        <div className="text-3xl sm:text-4xl font-extrabold text-amber-400 font-heading">
                          ${totalAmount.toLocaleString("es-CO")}
                        </div>
                        <p className="text-xs text-emerald-400 flex items-center justify-center md:justify-start gap-1">
                          <ShieldCheck size={14} /> Incluye contrato de garantía de 12 meses y peritaje
                        </p>
                      </div>

                      <button
                        onClick={onTapPlaceOrder}
                        disabled={isOrdering}
                        className="w-full md:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-black font-extrabold text-base sm:text-lg flex items-center justify-center gap-2.5 shadow-[0_4px_25px_rgba(245,158,11,0.4)] transition-all transform hover:-translate-y-0.5 disabled:opacity-50"
                      >
                        {isOrdering ? (
                          <>
                            <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                            <span>Procesando Pedido...</span>
                          </>
                        ) : (
                          <>
                            <Gift size={20} />
                            <span>Completar y Realizar Pedido</span>
                            <ArrowUpRight size={20} />
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                ) : (
                  emptyState(
                    "Tu carrito está vacío",
                    "Aún no has agregado ningún vehículo a tu orden de compra.",
                    "Explorar Vehículos Disponibles",
                    "/vehicles"
                  )
                )}
              </div>
            )}

            {/* WISHLIST TAB */}
            {activeTab === "wishlist" && (
              <div>
                {Array.isArray(wishlist) && wishlist.length > 0 ? (
                  <div className="space-y-4">
                    {wishlist.map((item, i) => (
                      <WishItem
                        key={i}
                        item={item}
                        onTapRemove={removeFromWishlist}
                      />
                    ))}
                  </div>
                ) : (
                  emptyState(
                    "No tienes favoritos guardados",
                    "Guarda tus modelos preferidos para compararlos y revisarlos más tarde.",
                    "Ver Catálogo para Guardar",
                    "/vehicles"
                  )
                )}
              </div>
            )}

            {/* ORDERS TAB */}
            {activeTab === "orders" && (
              <div>
                {Array.isArray(orders) && orders.length > 0 ? (
                  <div className="space-y-4">
                    {orders.map((item, i) => (
                      <OrderItem
                      key={i}
                      item={item}
                      onTapViewMore={(id) => {
                        console.log("Ver detalle del pedido:", id);
                      }}
                    />
                    ))}
                  </div>
                ) : (
                  emptyState(
                    "No tienes pedidos registrados todavía",
                    "Cuando reserves o adquieras un vehículo, aquí podrás ver el estado y los comprobantes.",
                    "Ver Vehículos Disponibles",
                    "/vehicles"
                  )
                )}
              </div>
            )}
          </div>
        </section>

      </div>
    </div>
  );
};

export { Profile };

