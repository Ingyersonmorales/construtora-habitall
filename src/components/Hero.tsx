import React, { useState } from 'react';
import { City, PropertyType } from '../types';
import {
  Search,
  MapPin,
  Home,
  DollarSign,
  CheckCircle2,
  Compass,
  Building2,
  X,
} from 'lucide-react';

interface HeroProps {
  selectedCity: City;
  onSelectCity: (city: City) => void;
  onSearch: (filters: {
    tab: 'comprar' | 'alquilar';
    city: City;
    type?: PropertyType | 'todos';
    priceRange?: string;
    onlyVerified?: boolean;
    searchQuery?: string;
  }) => void;
  onChooseSection: (section: 'proyectos' | 'propiedades', shouldScroll?: boolean) => void;
}

const HERO_BACKGROUND_IMAGE =
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80';

export const Hero: React.FC<HeroProps> = ({
  selectedCity,
  onSelectCity,
  onSearch,
  onChooseSection,
}) => {
  const [showPropertySearch, setShowPropertySearch] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'comprar' | 'alquilar'>('comprar');
  const [propertyType, setPropertyType] = useState<PropertyType | 'todos'>('todos');
  const [priceRange, setPriceRange] = useState<string>('todos');
  const [onlyVerified, setOnlyVerified] = useState<boolean>(true);
  const [searchQuery] = useState<string>('');

  const handleExecuteSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({
      tab: activeTab,
      city: selectedCity,
      type: propertyType,
      priceRange,
      onlyVerified,
      searchQuery,
    });
  };

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] pt-28 pb-20 md:pt-36 md:pb-24 bg-[#0E100F] text-white overflow-hidden flex items-center border-b border-stone-800/80"
    >
      {/* Portada fotográfica de fondo (estilo Constructora Habitall) */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src={HERO_BACKGROUND_IMAGE}
          alt="Arquitectura campestre, acabados de lujo y construcción en los Llanos Orientales"
          width={1600}
          height={1067}
          fetchPriority="high"
          className="w-full h-full object-cover brightness-[0.72] hero-ken-burns"
        />
      </div>

      {/* Overlay degradado editorial para legibilidad y contraste */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(14, 16, 15, 0.55) 0%, rgba(14, 16, 15, 0.72) 65%, rgba(14, 16, 15, 0.94) 100%)',
        }}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Titular editorial en Noto Serif */}
        <div className="max-w-4xl mx-auto space-y-5 text-center mb-10">
          <h1 className="font-serif-editorial text-4xl sm:text-5xl md:text-6xl font-light tracking-tight text-white leading-[1.15]">
            Tu hábitat y tu proyecto de construcción en el Llano,{' '}
            <span className="italic font-normal text-[#E5C9A3]">
              con la mejor calidad y diseño.
            </span>
          </h1>
          <p className="text-base sm:text-lg text-white/85 max-w-2xl mx-auto font-normal leading-relaxed">
            Lotes campestres, viviendas y obras llave en mano en Casanare y Meta. Nos encargamos desde la verificación técnica y diseño 3D hasta acabados, cocinas integrales y construcción sismorresistente.
          </p>

          {/* Dos botones principales para elegir qué ver primero */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 pt-4 w-full max-w-2xl mx-auto">
            <button
              type="button"
              id="hero-btn-planos-proyectos"
              onClick={() => {
                setShowPropertySearch(false);
                onChooseSection('proyectos', true);
              }}
              className={`w-full sm:w-auto sm:min-w-[270px] inline-flex items-center justify-center gap-3 px-9 py-4 sm:py-5 rounded-2xl font-bold text-base sm:text-lg border shadow-lg shadow-black/30 transition-all duration-200 cursor-pointer ${
                !showPropertySearch
                  ? 'bg-[#9C794D] hover:bg-[#B08A5A] text-white border-[#E5C9A3]/50'
                  : 'bg-white/15 hover:bg-white/25 text-white border-white/30 backdrop-blur-md'
              }`}
            >
              <Compass className="w-5 h-5" />
              <span>Planos y Proyectos</span>
            </button>
            <button
              type="button"
              id="hero-btn-alquiler-ventas"
              onClick={() => {
                setShowPropertySearch(true);
                onChooseSection('propiedades', false);
              }}
              className={`w-full sm:w-auto sm:min-w-[270px] inline-flex items-center justify-center gap-3 px-9 py-4 sm:py-5 rounded-2xl font-bold text-base sm:text-lg border shadow-lg shadow-black/25 transition-all duration-200 cursor-pointer ${
                showPropertySearch
                  ? 'bg-[#9C794D] hover:bg-[#B08A5A] text-white border-[#E5C9A3]'
                  : 'bg-white/15 hover:bg-white/25 text-white border-white/30 backdrop-blur-md'
              }`}
            >
              <Building2 className={`w-5 h-5 ${showPropertySearch ? 'text-white' : 'text-[#E5C9A3]'}`} />
              <span>Alquiler y Ventas</span>
            </button>
          </div>
        </div>

        {/* Buscador interactivo integrado (visible al oprimir Alquiler y Ventas) */}
        {showPropertySearch && (
        <div className="bg-[#121413]/80 border border-white/15 rounded-2xl p-4 sm:p-6 shadow-2xl shadow-black/60 backdrop-blur-md">
          {/* Selector de pestañas */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-white/10">
            <div className="flex flex-wrap gap-2">
              <button
                id="tab-comprar"
                type="button"
                onClick={() => setActiveTab('comprar')}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  activeTab === 'comprar'
                    ? 'bg-[#9C794D] text-white shadow-md shadow-black/30'
                    : 'bg-white/5 text-stone-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Home className="w-4 h-4" />
                <span>Comprar Lote / Casa</span>
              </button>

              <button
                id="tab-alquilar"
                type="button"
                onClick={() => setActiveTab('alquilar')}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  activeTab === 'alquilar'
                    ? 'bg-[#9C794D] text-white shadow-md shadow-black/30'
                    : 'bg-white/5 text-stone-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <DollarSign className="w-4 h-4" />
                <span>Alquilar Inmueble</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowPropertySearch(false)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-stone-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Cerrar buscador de inmuebles"
            >
              <X className="w-3.5 h-3.5" />
              <span>Cerrar buscador</span>
            </button>
          </div>

          <form onSubmit={handleExecuteSearch} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                {/* Ciudad */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="hero-search-city"
                    className="text-[11px] font-semibold uppercase tracking-wider text-stone-300 flex items-center gap-1.5"
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#C8A77B]" />
                    <span>Ciudad / Territorio</span>
                  </label>
                  <select
                    id="hero-search-city"
                    value={selectedCity}
                    onChange={(e) => onSelectCity(e.target.value as City)}
                    className="w-full bg-[#1A1C1B]/90 border border-white/15 rounded-xl px-3 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-[#C8A77B] font-medium"
                  >
                    <option value="Todos">Todos los Llanos (Yopal &amp; Villavo)</option>
                    <option value="Yopal">Yopal, Casanare</option>
                    <option value="Villavicencio">Villavicencio, Meta</option>
                  </select>
                </div>

                {/* Tipo de inmueble */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="hero-search-type"
                    className="text-[11px] font-semibold uppercase tracking-wider text-stone-300 flex items-center gap-1.5"
                  >
                    <Home className="w-3.5 h-3.5 text-[#C8A77B]" />
                    <span>Tipo de Inmueble</span>
                  </label>
                  <select
                    id="hero-search-type"
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value as PropertyType | 'todos')}
                    className="w-full bg-[#1A1C1B]/90 border border-white/15 rounded-xl px-3 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-[#C8A77B] font-medium"
                  >
                    <option value="todos">Todos los Tipos</option>
                    <option value="Lote Campestre">Lotes Campestres</option>
                    <option value="Casa Campestre">Casas Campestres</option>
                    <option value="Casa Urbana">Casas Urbanas</option>
                    <option value="Finca / Parcela">Fincas / Parcelas</option>
                    <option value="Apartamento">Apartamentos</option>
                    <option value="Local Comercial">Locales Comerciales</option>
                  </select>
                </div>

                {/* Presupuesto */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="hero-search-price"
                    className="text-[11px] font-semibold uppercase tracking-wider text-stone-300 flex items-center gap-1.5"
                  >
                    <DollarSign className="w-3.5 h-3.5 text-[#C8A77B]" />
                    <span>Rango de Presupuesto</span>
                  </label>
                  <select
                    id="hero-search-price"
                    value={priceRange}
                    onChange={(e) => setPriceRange(e.target.value)}
                    className="w-full bg-[#1A1C1B]/90 border border-white/15 rounded-xl px-3 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-[#C8A77B] font-medium"
                  >
                    <option value="todos">Cualquier Presupuesto</option>
                    <option value="hasta-350m">Hasta $ 350 Millones</option>
                    <option value="350m-600m">$ 350M - $ 600 Millones</option>
                    <option value="mas-600m">Más de $ 600 Millones</option>
                  </select>
                </div>

                {/* Botón buscar */}
                <div className="flex flex-col justify-end">
                  <button
                    id="hero-submit-search-btn"
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#9C794D] hover:bg-[#B08A5A] text-white font-bold text-xs sm:text-sm shadow-lg shadow-black/30 transition-all duration-200 cursor-pointer"
                  >
                    <Search className="w-4 h-4 stroke-[2.5]" />
                    <span>Buscar Inmuebles</span>
                  </button>
                </div>
              </div>

              {/* Filtros rápidos */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="verify-check"
                    checked={onlyVerified}
                    onChange={(e) => setOnlyVerified(e.target.checked)}
                    className="w-4 h-4 rounded accent-[#9C794D] bg-[#1A1C1B] border-white/20"
                  />
                  <label htmlFor="verify-check" className="text-stone-300 flex items-center gap-1.5 cursor-pointer">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>
                      Solo inmuebles con <strong>Ficha Técnica de Suelos y Títulos Verificados</strong>
                    </span>
                  </label>
                </div>

                <div className="text-stone-400">
                  <span>Sectores Populares: </span>
                  <button
                    type="button"
                    className="text-[#E5C9A3] font-semibold cursor-pointer hover:underline"
                    onClick={() => onSelectCity('Yopal')}
                  >
                    Sirivana
                  </button>
                  {', '}
                  <button
                    type="button"
                    className="text-[#E5C9A3] font-semibold cursor-pointer hover:underline"
                    onClick={() => onSelectCity('Villavicencio')}
                  >
                    Vanguardia
                  </button>
                  {', '}
                  <button
                    type="button"
                    className="text-[#E5C9A3] font-semibold cursor-pointer hover:underline"
                    onClick={() => onSelectCity('Yopal')}
                  >
                    Morichal
                  </button>
                  {', '}
                  <button
                    type="button"
                    className="text-[#E5C9A3] font-semibold cursor-pointer hover:underline"
                    onClick={() => onSelectCity('Villavicencio')}
                  >
                    El Buque
                  </button>
                </div>
              </div>
            </form>
        </div>
        )}
      </div>
    </section>
  );
};
