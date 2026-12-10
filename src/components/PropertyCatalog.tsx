import React, { useState, useMemo } from 'react';
import { Property, City, PropertyType } from '../types';
import { PropertyCard } from './PropertyCard';
import { 
  Building, 
  MapPin, 
  Filter, 
  SlidersHorizontal, 
  Sparkles, 
  ShieldCheck, 
  Search, 
  Maximize2,
  RefreshCw,
  Grid,
  List
} from 'lucide-react';

interface PropertyCatalogProps {
  properties: Property[];
  selectedCity: City;
  onSelectCity: (city: City) => void;
  onOpenDetails: (property: Property) => void;
  activeFilterType?: PropertyType | 'todos';
  initialSearchQuery?: string;
}

export const PropertyCatalog: React.FC<PropertyCatalogProps> = ({
  properties,
  selectedCity,
  onSelectCity,
  onOpenDetails,
  activeFilterType = 'todos',
  initialSearchQuery = '',
}) => {
  const [currentType, setCurrentType] = useState<PropertyType | 'todos'>(activeFilterType);
  const [searchQuery, setSearchQuery] = useState<string>(initialSearchQuery);
  const [sortBy, setSortBy] = useState<'precio-asc' | 'precio-desc' | 'area-desc' | 'recientes'>('recientes');
  const [onlyVerified, setOnlyVerified] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Filter types list
  const propertyTypes: { label: string; value: PropertyType | 'todos' }[] = [
    { label: 'Todos los Inmuebles', value: 'todos' },
    { label: 'Lotes Campestres', value: 'Lote Campestre' },
    { label: 'Casas Campestres', value: 'Casa Campestre' },
    { label: 'Casas Urbanas', value: 'Casa Urbana' },
    { label: 'Fincas / Parcelas', value: 'Finca / Parcela' },
    { label: 'Apartamentos', value: 'Apartamento' },
  ];

  // Filtering logic
  const filteredProperties = useMemo(() => {
    return properties.filter((prop) => {
      // City check
      if (selectedCity !== 'Todos' && prop.city !== selectedCity) {
        return false;
      }
      // Type check
      if (currentType !== 'todos' && prop.type !== currentType) {
        return false;
      }
      // Only verified check
      if (onlyVerified && !prop.civilEngineeringVerified) {
        return false;
      }
      // Search query check
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const matchesTitle = prop.title.toLowerCase().includes(q);
        const matchesSector = prop.sector.toLowerCase().includes(q);
        const matchesCode = prop.code.toLowerCase().includes(q);
        const matchesCity = prop.city.toLowerCase().includes(q);
        const matchesDesc = prop.description.toLowerCase().includes(q);
        if (!matchesTitle && !matchesSector && !matchesCode && !matchesCity && !matchesDesc) {
          return false;
        }
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'precio-asc') return a.price - b.price;
      if (sortBy === 'precio-desc') return b.price - a.price;
      if (sortBy === 'area-desc') return b.area - a.area;
      return 0; // Default order
    });
  }, [properties, selectedCity, currentType, onlyVerified, searchQuery, sortBy]);

  const handleResetFilters = () => {
    onSelectCity('Todos');
    setCurrentType('todos');
    setSearchQuery('');
    setOnlyVerified(false);
    setSortBy('recientes');
  };

  return (
    <section id="propiedades" className="py-16 md:py-24 bg-[#F5F1E8] text-[#171716] border-b border-[#E8E3DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#9C794D]/12 text-[#7A5C36] text-xs font-semibold border border-[#9C794D]/25">
              <Building className="w-3.5 h-3.5 text-[#9C794D]" />
              <span>Catálogo Verificado por HABITALL</span>
            </div>
            <h2 className="font-serif-editorial text-3xl sm:text-4xl font-normal text-[#1A211B] tracking-tight">
              Alquiler y Ventas de Inmuebles en el Llano
            </h2>
            <p className="text-sm sm:text-base text-[#585D57] max-w-2xl">
              Explora lotes campestres, casas y fincas en Yopal y Villavicencio. Cada predio cuenta con estudio de suelos preliminar y títulos libres garantizados.
            </p>
          </div>

          {/* City Toggle Buttons */}
          <div className="flex items-center gap-1.5 p-1.5 bg-white rounded-xl border border-[#E8E3DC] shadow-sm self-start md:self-auto">
            {(['Todos', 'Yopal', 'Villavicencio'] as City[]).map((city) => (
              <button
                key={city}
                id={`catalog-city-${city.toLowerCase()}`}
                onClick={() => onSelectCity(city)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  selectedCity === city
                    ? 'bg-[#1A211B] text-[#FCF9F4] shadow-sm'
                    : 'text-[#585D57] hover:text-[#171716] hover:bg-[#F8F5EE]'
                }`}
              >
                {city === 'Todos' ? 'Todos los Llanos' : city}
              </button>
            ))}
          </div>
        </div>

        {/* Filter and Search Toolbar */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E8E3DC] shadow-sm space-y-4">
          
          {/* Top Row: Search Input & Sort Selector */}
          <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
            
            {/* Search Box */}
            <div className="relative w-full sm:max-w-md">
              <Search className="w-4 h-4 text-[#858B84] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Buscar por sector (Sirivana, Morichal, Vanguardia...), ref o palabra clave..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-[#F8F5EE] border border-[#E8E3DC] rounded-xl text-xs sm:text-sm text-[#171716] placeholder-[#858B84] focus:outline-none focus:border-[#9C794D] focus:bg-white transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#858B84] hover:text-[#171716] font-bold cursor-pointer"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Right Controls: Sorter & View Toggle */}
            <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
              <div className="flex items-center gap-2">
                <span className="text-xs text-[#585D57] font-medium whitespace-nowrap">Ordenar por:</span>
                <select
                  id="catalog-sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="bg-[#F8F5EE] border border-[#E8E3DC] rounded-xl px-3 py-1.5 text-xs text-[#171716] font-semibold focus:outline-none focus:border-[#9C794D]"
                >
                  <option value="recientes">Más destacados</option>
                  <option value="precio-asc">Menor precio primero</option>
                  <option value="precio-desc">Mayor precio primero</option>
                  <option value="area-desc">Mayor área (m²)</option>
                </select>
              </div>

              <div className="flex items-center gap-1 bg-[#F8F5EE] p-1 rounded-lg border border-[#E8E3DC]">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-1 rounded cursor-pointer ${viewMode === 'grid' ? 'bg-white shadow-xs text-[#9C794D]' : 'text-[#585D57]'}`}
                  title="Vista en cuadrícula"
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-1 rounded cursor-pointer ${viewMode === 'list' ? 'bg-white shadow-xs text-[#9C794D]' : 'text-[#585D57]'}`}
                  title="Vista en lista"
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>

          {/* Property Type Pills Carousel */}
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
            {propertyTypes.map((typeObj) => (
              <button
                key={typeObj.value}
                onClick={() => setCurrentType(typeObj.value)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors shrink-0 cursor-pointer ${
                  currentType === typeObj.value
                    ? 'bg-[#1A211B] text-[#FCF9F4] shadow-xs'
                    : 'bg-[#F8F5EE] text-[#585D57] border border-[#E8E3DC] hover:bg-[#E9DFD1]/60'
                }`}
              >
                {typeObj.label}
              </button>
            ))}
          </div>

          {/* Bottom Bar: Results Count & Active Filters Indicator */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#E8E3DC] text-xs text-[#585D57]">
            <div className="flex items-center gap-2">
              <span className="font-bold text-[#171716]">
                {filteredProperties.length} {filteredProperties.length === 1 ? 'inmueble encontrado' : 'inmuebles encontrados'}
              </span>
              {selectedCity !== 'Todos' && (
                <span className="bg-[#E9DFD1] text-[#7A5C36] px-2 py-0.5 rounded font-semibold">
                  En {selectedCity}
                </span>
              )}
            </div>

            <div className="flex items-center gap-3">
              <label className="flex items-center gap-1.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={onlyVerified}
                  onChange={(e) => setOnlyVerified(e.target.checked)}
                  className="w-3.5 h-3.5 rounded accent-[#9C794D] bg-[#F8F5EE] border-[#D4CDC2]"
                />
                <span className="text-[#585D57] font-medium">Solo verificados por ingeniero</span>
              </label>

              {(selectedCity !== 'Todos' || currentType !== 'todos' || searchQuery !== '' || onlyVerified) && (
                <button
                  onClick={handleResetFilters}
                  className="flex items-center gap-1 text-[#9C794D] font-bold hover:underline cursor-pointer"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Limpiar filtros</span>
                </button>
              )}
            </div>
          </div>

        </div>

        {/* Properties Grid */}
        {filteredProperties.length > 0 ? (
          <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
            {filteredProperties.map((prop) => (
              <PropertyCard
                key={prop.id}
                property={prop}
                onOpenDetails={onOpenDetails}
              />
            ))}
          </div>
        ) : (
          /* Empty State */
          properties.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl border border-[#E8E3DC] p-8 space-y-4 shadow-sm">
              <div className="w-14 h-14 rounded-full bg-[#E9DFD1] text-[#9C794D] flex items-center justify-center mx-auto">
                <Building className="w-7 h-7" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-serif-editorial text-xl font-normal text-[#1A211B]">
                  Próximamente nuevos inmuebles disponibles
                </h3>
                <p className="text-xs sm:text-sm text-[#585D57] max-w-md mx-auto">
                  Estamos cargando nuestro inventario verificado en Yopal y Villavicencio. Si buscas un lote, casa o finca en específico, escríbenos directamente por WhatsApp.
                </p>
              </div>
              <a
                href="https://wa.me/573104829180?text=Hola%20HABITALL%20by%20Artemisa,%20busco%20informaci%C3%B3n%20sobre%20inmuebles%20en%20alquiler%20o%20venta."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#9C794D] text-white font-semibold text-xs hover:bg-[#B08A5A] transition-colors"
              >
                Consultar disponibilidad por WhatsApp
              </a>
            </div>
          ) : (
            <div className="text-center py-16 bg-white rounded-2xl border border-[#E8E3DC] p-8 space-y-4 shadow-sm">
              <div className="w-14 h-14 rounded-full bg-[#E9DFD1] text-[#9C794D] flex items-center justify-center mx-auto">
                <Search className="w-7 h-7" />
              </div>
              <div className="space-y-1">
                <h3 className="font-serif-editorial text-xl font-normal text-[#1A211B]">
                  No encontramos inmuebles con esos filtros
                </h3>
                <p className="text-xs sm:text-sm text-[#585D57] max-w-md mx-auto">
                  Intenta ajustando la ciudad, el tipo de propiedad o el texto de búsqueda.
                </p>
              </div>
              <button
                onClick={handleResetFilters}
                className="px-5 py-2.5 rounded-xl bg-[#1A211B] text-[#E5C9A3] font-semibold text-xs hover:bg-[#2C382E] transition-colors cursor-pointer"
              >
                Restablecer todos los filtros
              </button>
            </div>
          )
        )}

      </div>
    </section>
  );
};
