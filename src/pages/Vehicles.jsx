import { useEffect, useState, useMemo } from "react";
import { ProductCard } from "../components/ProductCard";
import { onGetProducts } from "../store/actions";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { Search, SlidersHorizontal, Car, Sparkles, RotateCcw, ArrowUpDown } from "lucide-react";

const Vehicles = () => {
  const { categories = [], products = [] } = useAppSelector((state) => state.shoppingReducer);
  const dispatch = useAppDispatch();
  
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchVehicles = async () => {
      setIsLoading(true);
      await dispatch(onGetProducts());
      setIsLoading(false);
    };
    fetchVehicles();
  }, [dispatch]);

  // Client-side filtering & sorting without altering backend API
  const filteredAndSortedProducts = useMemo(() => {
    let result = Array.isArray(products) ? [...products] : [];

    // 1. Filter by category
    if (activeCategory !== "all") {
      result = result.filter((item) => item.type?.toLowerCase() === activeCategory.toLowerCase());
    }

    // 2. Filter by search query
    if (searchTerm.trim() !== "") {
      const term = searchTerm.toLowerCase();
      result = result.filter(
        (item) =>
          item.name?.toLowerCase().includes(term) ||
          item.desc?.toLowerCase().includes(term) ||
          item.type?.toLowerCase().includes(term)
      );
    }

    // 3. Sort
    if (sortBy === "price-asc") {
      result.sort((a, b) => (Number(a.price) || 0) - (Number(b.price) || 0));
    } else if (sortBy === "price-desc") {
      result.sort((a, b) => (Number(b.price) || 0) - (Number(a.price) || 0));
    } else if (sortBy === "name-asc") {
      result.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
    }

    return result;
  }, [products, activeCategory, searchTerm, sortBy]);

  const resetFilters = () => {
    setActiveCategory("all");
    setSearchTerm("");
    setSortBy("default");
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#EDEDED] flex flex-col selection:bg-amber-400 selection:text-black">
      {/* Showroom Header */}
      <section className="relative pt-10 pb-8 sm:py-12 border-b border-white/10 overflow-hidden bg-gradient-to-b from-[#111] via-[#0D0D0D] to-[#0A0A0A]">
        {/* Ambient Top Glow */}
        <div className="absolute top-0 left-1/3 w-[500px] h-[250px] bg-amber-500/10 rounded-full blur-[130px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 text-amber-400 text-xs font-semibold uppercase tracking-wider border border-amber-400/20 mb-3">
                <Sparkles size={13} />
                <span>Showroom Premium</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-heading tracking-tight">
                Nuestra Colección de Vehículos
              </h1>
              <p className="text-neutral-400 text-sm sm:text-base mt-2 max-w-xl font-light">
                Selección exclusiva de automóviles certificados con garantía de 12 meses, peritaje de 150 puntos e historial garantizado.
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs font-semibold text-neutral-400 bg-neutral-900/80 px-4 py-2 rounded-xl border border-white/10 self-start md:self-auto">
              <Car size={16} className="text-amber-400" />
              <span>
                {filteredAndSortedProducts.length} {filteredAndSortedProducts.length === 1 ? "vehículo encontrado" : "vehículos encontrados"}
              </span>
            </div>
          </div>

          {/* Controls Bar: Search & Sort */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-12 gap-3">
            {/* Search Input */}
            <div className="sm:col-span-8 lg:col-span-9 relative">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500 pointer-events-none"
              />
              <input
                type="text"
                placeholder="Buscar por modelo, tipo, marca o características..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-neutral-900/90 border border-white/10 hover:border-white/20 focus:border-amber-400/80 rounded-xl text-white placeholder-neutral-500 text-sm focus:outline-none focus:ring-1 focus:ring-amber-400 transition-all shadow-inner"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white text-xs px-2 py-1 bg-white/5 rounded-md"
                >
                  Limpiar
                </button>
              )}
            </div>

            {/* Sort Dropdown */}
            <div className="sm:col-span-4 lg:col-span-3 relative">
              <ArrowUpDown
                size={16}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none"
              />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full pl-10 pr-8 py-3 bg-neutral-900/90 border border-white/10 hover:border-white/20 focus:border-amber-400/80 rounded-xl text-neutral-200 text-sm focus:outline-none focus:ring-1 focus:ring-amber-400 transition-all appearance-none cursor-pointer"
              >
                <option value="default" className="bg-neutral-900 text-white">Ordenar por: Relevancia</option>
                <option value="price-asc" className="bg-neutral-900 text-white">Precio: Menor a Mayor</option>
                <option value="price-desc" className="bg-neutral-900 text-white">Precio: Mayor a Menor</option>
                <option value="name-asc" className="bg-neutral-900 text-white">Nombre: A - Z</option>
              </select>
              <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-neutral-500 text-xs">
                ▼
              </div>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="mt-5 flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            <span className="text-xs text-neutral-500 uppercase tracking-wider font-semibold mr-1 shrink-0 flex items-center gap-1">
              <SlidersHorizontal size={12} />
              Filtrar:
            </span>

            <button
              onClick={() => setActiveCategory("all")}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold tracking-wide capitalize transition-all shrink-0 ${
                activeCategory === "all"
                  ? "bg-amber-400 text-black shadow-[0_0_15px_rgba(245,158,11,0.35)]"
                  : "bg-neutral-900 text-neutral-300 hover:text-white hover:bg-neutral-800 border border-white/10"
              }`}
            >
              Todos los modelos ({products.length})
            </button>

            {categories.map((cat) => {
              const count = products.filter((p) => p.type?.toLowerCase() === cat?.toLowerCase()).length;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold tracking-wide capitalize transition-all shrink-0 flex items-center gap-1.5 ${
                    activeCategory === cat
                      ? "bg-amber-400 text-black shadow-[0_0_15px_rgba(245,158,11,0.35)]"
                      : "bg-neutral-900 text-neutral-300 hover:text-white hover:bg-neutral-800 border border-white/10"
                  }`}
                >
                  <span>{cat}</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                    activeCategory === cat ? "bg-black/20 text-black" : "bg-white/10 text-neutral-400"
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Vehicle Grid Showcase */}
      <main className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10 py-12 flex-1 w-full">
        {/* Loading Skeletons */}
        {isLoading && products.length === 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <div
                key={n}
                className="rounded-2xl bg-neutral-900/60 border border-white/5 overflow-hidden animate-pulse flex flex-col"
              >
                <div className="aspect-[16/10] bg-neutral-800" />
                <div className="p-5 space-y-3">
                  <div className="h-5 bg-neutral-800 rounded w-3/4" />
                  <div className="h-3 bg-neutral-800 rounded w-full" />
                  <div className="h-3 bg-neutral-800 rounded w-2/3" />
                  <div className="h-6 bg-neutral-800 rounded w-1/2 mt-4" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredAndSortedProducts.length === 0 ? (
          /* Empty Search / Filter State */
          <div className="py-20 flex flex-col items-center justify-center text-center max-w-md mx-auto">
            <div className="w-16 h-16 rounded-2xl bg-neutral-900 border border-white/10 text-amber-400 flex items-center justify-center mb-4 shadow-lg">
              <Car size={32} />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
              No se encontraron vehículos
            </h3>
            <p className="text-neutral-400 text-sm mt-2">
              No encontramos ningún modelo que coincida con tus criterios de búsqueda o filtro seleccionado.
            </p>
            <button
              onClick={resetFilters}
              className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 text-black font-semibold text-sm hover:bg-amber-300 transition-colors shadow-md"
            >
              <RotateCcw size={16} />
              <span>Restablecer Filtros</span>
            </button>
          </div>
        ) : (
          /* Vehicle Cards Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
            {filteredAndSortedProducts.map((item) => (
              <ProductCard key={item._id} item={item} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export { Vehicles };

