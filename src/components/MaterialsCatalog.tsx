import React, { useState } from 'react';
import { MATERIALS } from '../data/mockData';
import { MaterialItem } from '../types/architecture';
import { Shield, Sparkles, CheckCircle, Leaf, Flame, Droplets, ArrowRight } from 'lucide-react';

export const MaterialsCatalog: React.FC = () => {
  const [selectedMaterial, setSelectedMaterial] = useState<MaterialItem>(MATERIALS[0]);

  return (
    <section id="materials" className="py-20 bg-[#0e1511] border-b border-[#c2b8a3]/15 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-[#c2b8a3]/15">
          <div className="space-y-3">
            <div className="text-xs uppercase tracking-[0.2em] text-[#d4af37] font-tech flex items-center space-x-2">
              <span className="w-1.5 h-1.5 bg-[#d4af37]" />
              <span>Tectónica & Resistencia al Clima de la Orinoquía</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#f9f8f6]">
              Materiales Nobles & Certificación Pasiva
            </h2>
          </div>
          <p className="text-sm text-[#c2b8a3] max-w-md mt-4 md:mt-0 font-light leading-relaxed">
            El trópico llanero exige materiales que maduren con dignidad bajo 36°C de radiación cenital y 1,800 mm de precipitación anual sin degradarse.
          </p>
        </div>

        {/* 2-Column Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Material Selection List (Col 5) */}
          <div className="lg:col-span-5 space-y-3">
            {MATERIALS.map((mat) => {
              const isSelected = selectedMaterial.id === mat.id;
              return (
                <button
                  key={mat.id}
                  onClick={() => setSelectedMaterial(mat)}
                  className={`w-full text-left p-5 border transition-all flex flex-col justify-between ${
                    isSelected 
                      ? 'bg-[#1b2820] border-[#d4af37]' 
                      : 'bg-[#161d19] border-[#c2b8a3]/20 hover:border-[#c2b8a3]/40'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase font-tech tracking-wider text-[#d4af37]">
                      {mat.category}
                    </span>
                    <span className="text-xs font-tech text-[#c2b8a3]">
                      {mat.durabilityYears}+ Años de vida
                    </span>
                  </div>

                  <h3 className="font-display text-xl text-[#f9f8f6] font-medium mt-1">
                    {mat.name}
                  </h3>

                  <span className="text-xs text-[#c2b8a3] font-light mt-1 line-clamp-1">
                    {mat.scientificOrGrade}
                  </span>

                  <div className="mt-3 pt-3 border-t border-[#c2b8a3]/10 flex items-center justify-between text-xs font-tech">
                    <span className="text-[#8d928d] truncate">{mat.thermalTransmittance}</span>
                    <span className={`text-xs ${isSelected ? 'text-[#d4af37]' : 'text-[#c2b8a3]'}`}>
                      {isSelected ? 'Inspeccionando →' : 'Seleccionar'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Detailed Material Technical Dossier (Col 7) */}
          <div className="lg:col-span-7 bg-[#161d19] border border-[#c2b8a3]/25 p-6 sm:p-8 space-y-6">
            
            {/* Visual Header */}
            <div className="relative aspect-[16/8] overflow-hidden bg-[#0e1511] border border-[#c2b8a3]/20">
              <img
                src={selectedMaterial.image}
                alt={selectedMaterial.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover filter contrast-[105%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0e1511] via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-tech text-[#f9f8f6]">
                <span className="bg-[#0e1511]/90 px-3 py-1 border border-[#d4af37]/40 text-[#d4af37]">
                  ORIGEN: {selectedMaterial.origin}
                </span>
                <span className="bg-[#1b2820]/90 px-3 py-1 border border-[#c2b8a3]/30">
                  {selectedMaterial.scientificOrGrade}
                </span>
              </div>
            </div>

            {/* Narrative Breakdown */}
            <div className="space-y-3">
              <h3 className="font-display text-2xl text-[#f9f8f6]">
                {selectedMaterial.name}
              </h3>
              <p className="text-sm text-[#c2b8a3] font-light leading-relaxed">
                {selectedMaterial.description}
              </p>
            </div>

            {/* Engineering Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#c2b8a3]/15">
              
              <div className="bg-[#1b2820] p-4 border border-[#c2b8a3]/15 space-y-1">
                <div className="flex items-center space-x-2 text-[#d4af37]">
                  <Leaf className="w-4 h-4" />
                  <span className="text-[10px] uppercase font-tech tracking-wider">HUELLA DE CARBONO</span>
                </div>
                <span className="font-tech text-sm text-[#f9f8f6] font-semibold block">
                  {selectedMaterial.carbonBalance}
                </span>
                <span className="text-[10px] text-[#c2b8a3] block">
                  Contribución directa a la neutralidad climática
                </span>
              </div>

              <div className="bg-[#1b2820] p-4 border border-[#c2b8a3]/15 space-y-1">
                <div className="flex items-center space-x-2 text-[#d4af37]">
                  <Droplets className="w-4 h-4" />
                  <span className="text-[10px] uppercase font-tech tracking-wider">RESISTENCIA A LA HUMEDAD</span>
                </div>
                <span className="font-tech text-sm text-[#f9f8f6] font-semibold block">
                  {selectedMaterial.moistureResistance}
                </span>
                <span className="text-[10px] text-[#c2b8a3] block">
                  Adaptado a la época de lluvias torrenciales
                </span>
              </div>

              <div className="bg-[#1b2820] p-4 border border-[#c2b8a3]/15 space-y-1">
                <div className="flex items-center space-x-2 text-[#d4af37]">
                  <Shield className="w-4 h-4" />
                  <span className="text-[10px] uppercase font-tech tracking-wider">TRANSMITANCIA TÉRMICA (VALOR U)</span>
                </div>
                <span className="font-tech text-sm text-[#f9f8f6] font-semibold block">
                  {selectedMaterial.thermalTransmittance}
                </span>
                <span className="text-[10px] text-[#c2b8a3] block">
                  Disipación activa del calor solar
                </span>
              </div>

              <div className="bg-[#1b2820] p-4 border border-[#c2b8a3]/15 space-y-1">
                <div className="flex items-center space-x-2 text-[#d4af37]">
                  <Sparkles className="w-4 h-4" />
                  <span className="text-[10px] uppercase font-tech tracking-wider">APLICACIÓN CONSTRUCTIVA</span>
                </div>
                <span className="font-tech text-xs text-[#f9f8f6] block leading-snug">
                  {selectedMaterial.application}
                </span>
              </div>

            </div>

            {/* Quality Standard Note */}
            <div className="pt-4 border-t border-[#c2b8a3]/10 flex items-center justify-between text-xs font-tech text-[#c2b8a3]">
              <span>HOMOLOGACIÓN: NSR-10 · ICONTEC 2500</span>
              <span className="text-[#d4af37]">GARANTÍA ESTRUCTURAL 25 AÑOS</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
