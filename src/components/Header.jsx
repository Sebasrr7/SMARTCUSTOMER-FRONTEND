import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSelector } from "react-redux";
import { ShoppingBag, Heart, User, Menu, X, Car, ShieldCheck, Sparkles } from "lucide-react";

export const Header = () => {
  const { user, cart, wishlist } = useSelector((state) => state.userReducer);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const { token } = user;
  const cartCount = Array.isArray(cart) ? cart.reduce((total, item) => total + (item.unit || 1), 0) : 0;
  const wishlistCount = Array.isArray(wishlist) ? wishlist.length : 0;

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-[#0A0A0A]/90 backdrop-blur-xl border-b border-white/10 transition-all">
      {/* Top micro-bar for prestige feel */}
      <div className="hidden lg:flex items-center justify-between px-6 lg:px-12 py-1.5 bg-black/60 border-b border-white/5 text-[11px] text-neutral-400 tracking-wider uppercase font-medium">
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-1.5 text-amber-400/90">
            <Sparkles size={12} />
            Concesionario Oficial Premium
          </span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck size={12} className="text-emerald-400" />
            150 Puntos de Peritaje Garantizado
          </span>
        </div>
        <div className="flex items-center gap-4 text-neutral-400">
          <span>Atención Exclusiva: Lun - Sáb 8:00 - 19:00</span>
          <span className="text-amber-400 font-semibold">•</span>
          <span className="text-neutral-300">Bogotá, Colombia</span>
        </div>
      </div>

      <nav className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-8 lg:px-10 py-3.5 sm:py-4">
        {/* Brand Logo */}
        <Link
          to="/"
          className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-lg p-1"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 via-amber-500 to-amber-700 p-0.5 shadow-[0_0_15px_rgba(245,158,11,0.3)] group-hover:shadow-[0_0_22px_rgba(245,158,11,0.5)] transition-all duration-300">
            <div className="w-full h-full bg-[#0A0A0A] rounded-[10px] flex items-center justify-center">
              <Car size={20} className="text-amber-400 group-hover:scale-110 transition-transform duration-300" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-white text-lg sm:text-xl font-bold tracking-tight font-heading flex items-center gap-1.5">
              AUTOS <span className="text-amber-400 font-extrabold">ÉNFASIS</span>
            </span>
            <span className="text-[10px] text-neutral-400 uppercase tracking-[0.2em] font-medium -mt-1">
              Colección Exclusiva
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-1 lg:gap-2">
          <Link
            to="/"
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              isActive("/") 
                ? "text-amber-400 bg-white/5 shadow-inner" 
                : "text-neutral-300 hover:text-white hover:bg-white/5"
            }`}
          >
            Inicio
          </Link>
          <Link
            to="/vehicles"
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-1.5 ${
              isActive("/vehicles") 
                ? "text-amber-400 bg-white/5 shadow-inner" 
                : "text-neutral-300 hover:text-white hover:bg-white/5"
            }`}
          >
            <Car size={15} className={isActive("/vehicles") ? "text-amber-400" : "text-neutral-400"} />
            Vehículos
          </Link>
          <a
            href="/#beneficios"
            className="px-4 py-2 rounded-lg text-sm font-medium text-neutral-300 hover:text-white hover:bg-white/5 transition-all"
          >
            Garantía & Beneficios
          </a>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Wishlist Link */}
          <Link
            to="/login"
            className="relative p-2.5 rounded-xl text-neutral-300 hover:text-white hover:bg-white/5 transition-all border border-transparent hover:border-white/10"
            title="Lista de Deseos"
            aria-label="Wishlist"
          >
            <Heart size={20} className="hover:text-rose-400 transition-colors" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[11px] font-bold rounded-full min-w-5 h-5 flex items-center justify-center px-1 shadow-[0_0_10px_rgba(244,63,94,0.5)]">
                {wishlistCount}
              </span>
            )}
          </Link>

          {/* Cart Link */}
          <Link
            to="/login"
            className="relative p-2.5 rounded-xl text-neutral-300 hover:text-white hover:bg-white/5 transition-all border border-transparent hover:border-white/10 group"
            title="Carrito de Compras"
            aria-label="Carrito"
          >
            <ShoppingBag size={20} className="group-hover:text-amber-400 transition-colors" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-gradient-to-r from-amber-400 to-amber-500 text-black text-[11px] font-bold rounded-full min-w-5 h-5 flex items-center justify-center px-1 shadow-[0_0_10px_rgba(245,158,11,0.5)] animate-scale-in">
                {cartCount}
              </span>
            )}
          </Link>

          {/* User Profile / Auth CTA */}
          <Link
            to="/login"
            className={`flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 ${
              token
                ? "bg-neutral-900 hover:bg-neutral-800 text-white border border-amber-500/30 hover:border-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.15)]"
                : "bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black shadow-[0_2px_15px_rgba(245,158,11,0.3)] hover:shadow-[0_4px_20px_rgba(245,158,11,0.4)]"
            }`}
          >
            <User size={18} className={token ? "text-amber-400" : "text-black"} />
            <span className="hidden sm:inline">
              {token ? "Mi Cuenta" : "Ingresar"}
            </span>
          </Link>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2.5 rounded-xl text-neutral-300 hover:text-white hover:bg-white/5 border border-white/10"
            aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0F0F0F] border-b border-white/10 px-5 py-6 space-y-4 animate-fade-in">
          <div className="flex flex-col space-y-2">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className={`px-4 py-3 rounded-xl text-base font-medium flex items-center justify-between ${
                isActive("/") ? "bg-amber-400/10 text-amber-400 border border-amber-400/20" : "text-neutral-300 hover:bg-white/5"
              }`}
            >
              <span>Inicio</span>
              <span className="text-xs text-neutral-500">→</span>
            </Link>
            <Link
              to="/vehicles"
              onClick={() => setMobileMenuOpen(false)}
              className={`px-4 py-3 rounded-xl text-base font-medium flex items-center justify-between ${
                isActive("/vehicles") ? "bg-amber-400/10 text-amber-400 border border-amber-400/20" : "text-neutral-300 hover:bg-white/5"
              }`}
            >
              <span className="flex items-center gap-2">
                <Car size={18} className="text-amber-400" />
                Catálogo de Vehículos
              </span>
              <span className="text-xs text-neutral-500">→</span>
            </Link>
            <a
              href="/#beneficios"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-3 rounded-xl text-base font-medium text-neutral-300 hover:bg-white/5 flex items-center justify-between"
            >
              <span>Garantía & Beneficios</span>
              <span className="text-xs text-neutral-500">→</span>
            </a>
            <Link
              to="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-3 rounded-xl text-base font-medium text-neutral-300 hover:bg-white/5 flex items-center justify-between"
            >
              <span className="flex items-center gap-2">
                <User size={18} className="text-amber-400" />
                {token ? "Mi Perfil y Pedidos" : "Iniciar Sesión / Registro"}
              </span>
              <span className="text-xs text-neutral-500">→</span>
            </Link>
          </div>

          <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-neutral-400">
            <span className="flex items-center gap-1.5 text-amber-400 font-medium">
              <Sparkles size={14} /> Garantía Premium 12M
            </span>
            <span>Bogotá, CO</span>
          </div>
        </div>
      )}
    </header>
  );
};

