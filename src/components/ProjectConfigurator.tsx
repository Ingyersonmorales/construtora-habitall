import React, { useState, useMemo } from 'react';
import { 
  CASANARE_MUNICIPALITIES, 
  ADDON_MODULES 
} from '../data/mockData';
import { 
  Calculator, 
  Trees, 
  Layers, 
  Clock, 
  Check, 
  ArrowRight, 
  FileText, 
  DollarSign,
  MapPin,
  Sparkles
} from 'lucide-react';

interface ProjectConfiguratorProps {
  onGenerateDossier: (configSummary: any) => void;
}

export const ProjectConfigurator: React.FC<ProjectConfiguratorProps> = ({
  onGenerateDossier
}) => {
  const [terrainType, setTerrainType] = useState<'sabana' | 'piedemonte' | 'ribera'>('sabana');
  const [municipalityId, setMunicipalityId] = useState(CASANARE_MUNICIPALITIES[0].id);
  const [areaM2, setAreaM2] = useState(420);
  const [timberSpecies, setTimberSpecies] = useState<'teca' | 'guayacan' | 'eucalipto'>('teca');
  const [selectedModules, setSelectedModules] = useState<string[]>(['solar-offgrid-14', 'infinity-pool']);
  const [currency, setCurrency] = useState<'COP' | 'USD'>('COP');

  // Pricing formula tuned for High Construction in Casanare
  const calculation = useMemo(() => {
    // Base cost per m² according to timber & terrain
    let baseRateM2COP = 4200000; // ~$1,050 USD/m² for structural steel + certified teak
    if (timberSpecies === 'teca') baseRateM2COP = 4600000;
    if (timberSpecies === 'guayacan') baseRateM2COP = 4900000;
    if (timberSpecies === 'eucalipto') baseRateM2COP = 3900000;

    // Terrain modifier
    let terrainFactor = 1.0;
    if (terrainType === 'piedemonte') terrainFactor = 1.12; // containment walls & slope terraces
    if (terrainType === 'ribera') terrainFactor = 1.18; // driven pile foundation & flood mitigation

    // Municipality logistics factor
    const muni = CASANARE_MUNICIPALITIES.find(m => m.id === municipalityId) || CASANARE_MUNICIPALITIES[0];
    const locationFactor = muni.premiumFactor;

    const baseArchitectureCOP = areaM2 * baseRateM2COP * terrainFactor * locationFactor;

    // Add-on modules
    const selectedAddons = ADDON_MODULES.filter(m => selectedModules.includes(m.id));
    const modulesCostCOP = selectedAddons.reduce((acc, curr) => acc + curr.costCOP, 0);
    const modulesCostUSD = selectedAddons.reduce((acc, curr) => acc + curr.costUSD, 0);
    const addedWeeks = selectedAddons.reduce((acc, curr) => acc + curr.weeksAdded, 0);

    const totalCOP = baseArchitectureCOP + modulesCostCOP;
    const copToUsdRate = 4000;
    const totalUSD = Math.round(totalCOP / copToUsdRate);

    // Timeline estimation
    const baseWeeks = Math.round(18 + (areaM2 / 50));
    const totalWeeks = baseWeeks + Math.round(addedWeeks * 0.6); // parallel work

    return {
      baseArchitectureCOP,
      modulesCostCOP,
      totalCOP,
      totalUSD,
      totalWeeks,
      selectedAddons,
      muniName: muni.name
    };
  }, [terrainType, municipalityId, areaM2, timberSpecies, selectedModules]);

  const toggleModule = (moduleId: string) => {
    setSelectedModules(prev => 
      prev.includes(moduleId) ? prev.filter(id => id !== moduleId) : [...prev, moduleId]
    );
  };

  const handleCreateDossier = () => {
    onGenerateDossier({
      terrainType,
      municipalityId,
      municipalityName: calculation.muniName,
      areaM2,
      timberSpecies,
      selectedModules: calculation.selectedAddons,
      totalCOP: calculation.totalCOP,
      totalUSD: calculation.totalUSD,
      totalWeeks: calculation.totalWeeks,
      currency
    });
  };

  return (
    <section id="configurator" className="py-20 bg-[#0e1511] border-b border-[#c2b8a3]/15 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-[#c2b8a3]/15">
          <div className="space-y-3">
            <div className="text-xs uppercase tracking-[0.2em] text-[#d4af37] font-tech flex items-center space-x-2">
              <span className="w-1.5 h-1.5 bg-[#d4af37]" />
              <span>Simulador de Proyecto & Estudio de Viabilidad</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#f9f8f6]">
              Configurador Tectónico de Finca & Retiro
            </h2>
          </div>
          <div className="flex items-center space-x-3 mt-4 md:mt-0">
            <span className="text-xs font-tech text-[#c2b8a3]">MONEDA:</span>
            <div className="inline-flex border border-[#c2b8a3]/25 p-0.5 bg-[#161d19]">
              <button
                onClick={() => setCurrency('COP')}
                className={`px-3 py-1 text-xs font-tech ${currency === 'COP' ? 'bg-[#d4af37] text-[#0e1511] font-bold' : 'text-[#c2b8a3]'}`}
              >
                COP ($)
              </button>
              <button
                onClick={() => setCurrency('USD')}
                className={`px-3 py-1 text-xs font-tech ${currency === 'USD' ? 'bg-[#d4af37] text-[#0e1511] font-bold' : 'text-[#c2b8a3]'}`}
              >
                USD ($)
              </button>
            </div>
          </div>
        </div>

        {/* 2-Column Responsive Configurator Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls Column (Col 7) */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Step 1: Terrain & Topography */}
            <div className="bg-[#161d19] border border-[#c2b8a3]/20 p-6 space-y-4">
              <span className="text-[11px] uppercase tracking-widest font-tech text-[#d4af37] block">
                01. TOPOGRAFÍA DEL PREDIO
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { id: 'sabana', label: 'Sabana Abierta', desc: 'Terreno plano, suelo arcillo-arenoso' },
                  { id: 'piedemonte', label: 'Piedemonte', desc: 'Pendiente media, muros de contención' },
                  { id: 'ribera', label: 'Ribera de Río', desc: 'Suelo aluvial, pilotes elevados' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setTerrainType(item.id as any)}
                    className={`p-3.5 text-left border transition-all ${
                      terrainType === item.id 
                        ? 'border-[#d4af37] bg-[#1b2820]' 
                        : 'border-[#c2b8a3]/20 bg-[#0e1511]/50 hover:border-[#c2b8a3]/40'
                    }`}
                  >
                    <span className="text-xs font-tech uppercase font-semibold text-[#f9f8f6] block">
                      {item.label}
                    </span>
                    <span className="text-[10px] text-[#c2b8a3] block mt-1 leading-snug">
                      {item.desc}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Location in Casanare */}
            <div className="bg-[#161d19] border border-[#c2b8a3]/20 p-6 space-y-4">
              <span className="text-[11px] uppercase tracking-widest font-tech text-[#d4af37] block">
                02. UBICACIÓN GEOGRÁFICA EN CASANARE
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {CASANARE_MUNICIPALITIES.map((muni) => (
                  <button
                    key={muni.id}
                    onClick={() => setMunicipalityId(muni.id)}
                    className={`p-3 text-left border flex items-center justify-between transition-all ${
                      municipalityId === muni.id 
                        ? 'border-[#d4af37] bg-[#1b2820]' 
                        : 'border-[#c2b8a3]/20 bg-[#0e1511]/50 hover:border-[#c2b8a3]/40'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-3.5 h-3.5 text-[#d4af37]" />
                      <span className="text-xs font-tech text-[#dde4dd]">{muni.name}</span>
                    </div>
                    {municipalityId === muni.id && (
                      <Check className="w-3.5 h-3.5 text-[#d4af37]" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Area Slider */}
            <div className="bg-[#161d19] border border-[#c2b8a3]/20 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] uppercase tracking-widest font-tech text-[#d4af37]">
                  03. ESCALA DEL VOLUMEN CONSTRUIDO
                </span>
                <span className="font-tech text-lg font-bold text-[#d4af37]">
                  {areaM2} M² CUBIERTOS
                </span>
              </div>

              <input
                type="range"
                min="180"
                max="1200"
                step="20"
                value={areaM2}
                onChange={(e) => setAreaM2(Number(e.target.value))}
                className="w-full accent-[#d4af37] cursor-pointer bg-[#0e1511] h-2"
              />

              <div className="flex justify-between text-[10px] font-tech text-[#c2b8a3]/70">
                <span>180 m² (Cabaña de Retiro)</span>
                <span>500 m² (Residencia Campestre)</span>
                <span>1,200 m² (Complejo Ecuestre)</span>
              </div>
            </div>

            {/* Step 4: Timber Species */}
            <div className="bg-[#161d19] border border-[#c2b8a3]/20 p-6 space-y-4">
              <span className="text-[11px] uppercase tracking-widest font-tech text-[#d4af37] block">
                04. ESPECIE MADERERA ESTRUCTURAL
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { id: 'teca', name: 'Teca Seleccionada', grade: '35 Años · FSC', dur: 'Durabilidad 65+ años' },
                  { id: 'guayacan', name: 'Guayacán Llanero', grade: 'Madera Fuerte Nativa', dur: 'Durabilidad 75+ años' },
                  { id: 'eucalipto', name: 'Eucalipto Glulam', grade: 'Madera Laminada', dur: 'Durabilidad 45+ años' }
                ].map((wood) => (
                  <button
                    key={wood.id}
                    onClick={() => setTimberSpecies(wood.id as any)}
                    className={`p-3.5 text-left border transition-all ${
                      timberSpecies === wood.id 
                        ? 'border-[#d4af37] bg-[#1b2820]' 
                        : 'border-[#c2b8a3]/20 bg-[#0e1511]/50 hover:border-[#c2b8a3]/40'
                    }`}
                  >
                    <span className="text-xs font-tech uppercase font-semibold text-[#f9f8f6] block">
                      {wood.name}
                    </span>
                    <span className="text-[10px] text-[#d4af37] font-tech block mt-0.5">
                      {wood.grade}
                    </span>
                    <span className="text-[10px] text-[#c2b8a3] block mt-1 leading-snug">
                      {wood.dur}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 5: Add-on Modules */}
            <div className="bg-[#161d19] border border-[#c2b8a3]/20 p-6 space-y-4">
              <span className="text-[11px] uppercase tracking-widest font-tech text-[#d4af37] block">
                05. MÓDULOS DE ALTA CONSTRUCCIÓN
              </span>
              <div className="space-y-2.5">
                {ADDON_MODULES.map((addon) => {
                  const isChecked = selectedModules.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      onClick={() => toggleModule(addon.id)}
                      className={`w-full p-3.5 text-left border transition-all flex items-start justify-between gap-3 ${
                        isChecked 
                          ? 'border-[#d4af37] bg-[#1b2820]' 
                          : 'border-[#c2b8a3]/20 bg-[#0e1511]/50 hover:border-[#c2b8a3]/40'
                      }`}
                    >
                      <div className="flex items-start space-x-3">
                        <div className={`w-4 h-4 mt-0.5 border flex items-center justify-center shrink-0 ${
                          isChecked ? 'bg-[#d4af37] border-[#d4af37] text-[#0e1511]' : 'border-[#c2b8a3]/40'
                        }`}>
                          {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                        <div>
                          <span className="text-xs font-tech font-semibold text-[#f9f8f6] block">
                            {addon.name}
                          </span>
                          <span className="text-[11px] text-[#c2b8a3] font-light block mt-0.5">
                            {addon.description}
                          </span>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-xs font-tech font-bold text-[#d4af37] block">
                          {currency === 'COP' 
                            ? `$${(addon.costCOP / 1000000).toFixed(1)}M` 
                            : `$${addon.costUSD.toLocaleString()} USD`}
                        </span>
                        <span className="text-[9px] font-tech text-[#8d928d]">
                          +{addon.weeksAdded} SEMANAS
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Dossier Summary & Calculation Ledger (Col 5) */}
          <div className="lg:col-span-5 sticky top-28 space-y-6">
            
            <div className="bg-[#161d19] border border-[#d4af37]/60 p-6 sm:p-8 space-y-6 shadow-2xl">
              
              <div className="border-b border-[#c2b8a3]/20 pb-4">
                <span className="text-[10px] uppercase tracking-widest font-tech text-[#d4af37] block">
                  RESUMEN DE VIABILIDAD TÉCNICA
                </span>
                <h3 className="font-display text-2xl text-[#f9f8f6] font-medium mt-1">
                  Presupuesto & Plazos de Obra
                </h3>
                <span className="text-xs font-tech text-[#c2b8a3] block mt-1">
                  Ubicación: {calculation.muniName}
                </span>
              </div>

              {/* Cost Metrics */}
              <div className="space-y-3 font-tech text-xs">
                <div className="flex justify-between text-[#c2b8a3]">
                  <span>Arquitectura & Estructura ({areaM2} m²):</span>
                  <span className="text-[#f9f8f6]">
                    {currency === 'COP'
                      ? `$${Math.round(calculation.baseArchitectureCOP / 1000000).toLocaleString()}M COP`
                      : `$${Math.round(calculation.baseArchitectureCOP / 4000).toLocaleString()} USD`}
                  </span>
                </div>

                <div className="flex justify-between text-[#c2b8a3]">
                  <span>Módulos de Especialidad ({calculation.selectedAddons.length}):</span>
                  <span className="text-[#f9f8f6]">
                    {currency === 'COP'
                      ? `$${Math.round(calculation.modulesCostCOP / 1000000).toLocaleString()}M COP`
                      : `$${Math.round(calculation.modulesCostCOP / 4000).toLocaleString()} USD`}
                  </span>
                </div>

                <div className="flex justify-between text-[#c2b8a3]">
                  <span>Ingeniería Estructural & Permisos NSR-10:</span>
                  <span className="text-[#819085]">Incluido</span>
                </div>

                <div className="pt-3 border-t border-[#c2b8a3]/20 flex justify-between items-baseline">
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-[#d4af37] block">
                      INVERSIÓN ESTIMADA TOTAL
                    </span>
                    <span className="text-[9px] text-[#8d928d]">Precios directos sin intermediarios</span>
                  </div>
                  <div className="text-right">
                    <span className="font-display text-3xl font-semibold text-[#d4af37] block">
                      {currency === 'COP'
                        ? `$${Math.round(calculation.totalCOP / 1000000).toLocaleString()}M`
                        : `$${calculation.totalUSD.toLocaleString()}`}
                    </span>
                    <span className="text-[10px] font-tech text-[#c2b8a3]">
                      {currency}
                    </span>
                  </div>
                </div>
              </div>

              {/* Timeline Gauge */}
              <div className="bg-[#1b2820] border border-[#c2b8a3]/20 p-4 space-y-2">
                <div className="flex items-center justify-between text-xs font-tech">
                  <span className="text-[#c2b8a3] flex items-center space-x-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#d4af37]" />
                    <span>PLAZO ESTIMADO DE ENTREGA:</span>
                  </span>
                  <span className="text-[#f9f8f6] font-bold">
                    {calculation.totalWeeks} SEMANAS (~{(calculation.totalWeeks / 4.3).toFixed(1)} MESES)
                  </span>
                </div>
                <div className="w-full bg-[#0e1511] h-1.5 overflow-hidden">
                  <div 
                    className="bg-[#d4af37] h-full"
                    style={{ width: `${Math.min((calculation.totalWeeks / 52) * 100, 100)}%` }}
                  />
                </div>
                <span className="text-[10px] font-tech text-[#8d928d] block text-right">
                  Incluye 6 semanas de prefabricación en taller
                </span>
              </div>

              {/* Action Button: Generate Stamped Dossier */}
              <button
                onClick={handleCreateDossier}
                className="w-full py-4 bg-[#d4af37] hover:bg-[#e5c460] text-[#0e1511] text-xs uppercase tracking-[0.18em] font-semibold font-tech transition-colors flex items-center justify-center space-x-2 shadow-lg"
              >
                <FileText className="w-4 h-4" />
                <span>Generar Expediente PDF de Viabilidad</span>
              </button>

              <p className="text-[10px] text-[#c2b8a3]/70 font-tech text-center leading-relaxed">
                Este estudio preliminar genera una ficha con desglose de materiales, huella de carbono y anteproyecto descargable para el predio.
              </p>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
