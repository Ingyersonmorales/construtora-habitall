import React, { useState } from 'react';
import { BLUEPRINT_LAYERS } from '../data/mockData';
import { 
  ZoomIn, 
  ZoomOut, 
  RotateCcw, 
  Wind, 
  Sun, 
  Layers, 
  Compass, 
  CheckSquare, 
  Square,
  Info,
  Sliders,
  FileDown
} from 'lucide-react';

interface BlueprintViewerProps {
  onOpenConsultation: () => void;
}

interface RoomHotspot {
  id: string;
  name: string;
  code: string;
  areaM2: number;
  x: number;
  y: number;
  width: number;
  height: number;
  timberSpec: string;
  structuralElement: string;
  airFlow: string;
  elevation: string;
  description: string;
}

const ROOM_HOTSPOTS: RoomHotspot[] = [
  {
    id: 'pabellon-social',
    name: 'Pabellón Social & Estar Llanero',
    code: 'Z-01',
    areaM2: 155,
    x: 240,
    y: 160,
    width: 280,
    height: 180,
    timberSpec: 'Teca laminada 20x40cm en vigas y cielorraso en tablilla biselada',
    structuralElement: '4 Pórticos de acero HEB-240 con luz libre de 14.0m',
    airFlow: 'Ventilación cruzada NE -> SO permanente a través de celosías orientables',
    elevation: '+0.85m sobre cota de terreno natural',
    description: 'Área libre de muros intermedios con vista panorámica de 270 grados hacia la sabana abierta y el espejo de agua.'
  },
  {
    id: 'master-suite',
    name: 'Master Suite & Jardín de Lluvia',
    code: 'Z-02',
    areaM2: 68,
    x: 80,
    y: 120,
    width: 140,
    height: 160,
    timberSpec: 'Pisos en teca maciza curada con cera de abejas y linaza',
    structuralElement: 'Muro ciclópeo de piedra de río Cravo con cámara de aire aislante',
    airFlow: 'Efecto chimenea por claraboya cenital con extracción pasiva',
    elevation: '+0.95m sobre terreno',
    description: 'Espacio de descanso aislado térmicamente con tina exterior tallada en roca monolítica y vestier en madera cerrada.'
  },
  {
    id: 'suite-invitados',
    name: 'Módulo de Suites para Huéspedes',
    code: 'Z-03',
    areaM2: 95,
    x: 80,
    y: 300,
    width: 140,
    height: 150,
    timberSpec: 'Puertas pivote en teca maciza de 2.80m de altura libre',
    structuralElement: 'Zapatas aisladas amarradas con vigas de cimentación 40x40cm',
    airFlow: 'Aleros de 3.2m que bloquean el 100% de la radiación vespertina del oeste',
    elevation: '+0.85m sobre terreno',
    description: 'Dos habitaciones independientes conectadas por un corredor apergolado con vegetación endémica.'
  },
  {
    id: 'cocina-cava',
    name: 'Cocina Abierta & Cava Pasiva',
    code: 'Z-04',
    areaM2: 52,
    x: 540,
    y: 160,
    width: 120,
    height: 180,
    timberSpec: 'Mobiliario en teca hidrófuga con mesones en granito negro cepillado',
    structuralElement: 'Muro de carga en concreto visto con pátina carbón',
    airFlow: 'Campana extractora perimetral integrada en viga estructural',
    elevation: '+0.85m sobre terreno',
    description: 'Centro gastronómico con asador llanero de leña y cava subterránea que aprovecha la geotermia profunda.'
  },
  {
    id: 'piscina-deck',
    name: 'Espejo de Agua & Deck de Basalto',
    code: 'Z-05',
    areaM2: 180,
    x: 240,
    y: 360,
    width: 280,
    height: 110,
    timberSpec: 'Deck exterior en teca de alto tráfico sin fijaciones a la vista (clips ocultos)',
    structuralElement: 'Vaso en concreto impermeable aditivado con puzolanas',
    airFlow: 'Superficie de evaporación que reduce la temperatura ambiental en 3.5°C',
    elevation: '+0.40m sobre terreno',
    description: 'Piscina de borde infinito de 20 metros orientada a la puesta de sol con canal perimetral de piedra rodada.'
  }
];

export const BlueprintViewer: React.FC<BlueprintViewerProps> = ({ onOpenConsultation }) => {
  const [layers, setLayers] = useState(BLUEPRINT_LAYERS);
  const [selectedHotspot, setSelectedHotspot] = useState<RoomHotspot>(ROOM_HOTSPOTS[0]);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [showGrid, setShowGrid] = useState(true);
  const [windAnimation, setWindAnimation] = useState(true);

  const toggleLayer = (layerId: string) => {
    setLayers(prev => prev.map(l => l.id === layerId ? { ...l, visible: !l.visible } : l));
  };

  const isLayerActive = (layerId: string) => {
    const layer = layers.find(l => l.id === layerId);
    return layer ? layer.visible : false;
  };

  return (
    <section id="blueprint" className="py-20 bg-[#0e1511] border-b border-[#c2b8a3]/15 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-6 border-b border-[#c2b8a3]/15">
          <div className="space-y-3">
            <div className="text-xs uppercase tracking-[0.2em] text-[#d4af37] font-tech flex items-center space-x-2">
              <span className="w-1.5 h-1.5 bg-[#d4af37]" />
              <span>Visor Arquitectónico CAD · Proyecto Los Morichales</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-[#f9f8f6]">
              Blueprint Técnico & Capas Bioclimáticas
            </h2>
          </div>
          <div className="flex items-center space-x-4 mt-4 md:mt-0 font-tech text-xs text-[#c2b8a3]">
            <span>ESCALA 1:100</span>
            <span>·</span>
            <span>NORMA NSR-10 TÍTULO E/F</span>
            <span>·</span>
            <span className="text-[#d4af37]">YOPAL 05°21' N</span>
          </div>
        </div>

        {/* CAD Canvas + Layer Controls Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Main Interactive CAD Blueprint Canvas (Col 8) */}
          <div className="lg:col-span-8 bg-[#161d19] border border-[#c2b8a3]/25 relative overflow-hidden shadow-2xl">
            
            {/* Top CAD Toolstrip */}
            <div className="bg-[#1b2820] border-b border-[#c2b8a3]/20 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs font-tech text-[#c2b8a3]">
              <div className="flex items-center space-x-4">
                <span className="text-[#f9f8f6] font-semibold tracking-wider flex items-center space-x-1.5">
                  <Compass className="w-3.5 h-3.5 text-[#d4af37]" />
                  <span>PLANO GENERAL DE PLANTA (NIVEL +0.85M)</span>
                </span>
                <span className="hidden sm:inline text-[#8d928d]">COTAS EN MILÍMETROS</span>
              </div>

              {/* Viewport Zoom & Action Controls */}
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setZoomLevel(prev => Math.min(prev + 0.15, 1.6))}
                  className="p-1.5 bg-[#161d19] border border-[#c2b8a3]/20 text-[#c2b8a3] hover:text-[#d4af37] hover:border-[#d4af37] transition-colors"
                  title="Acercar plano"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setZoomLevel(prev => Math.max(prev - 0.15, 0.75))}
                  className="p-1.5 bg-[#161d19] border border-[#c2b8a3]/20 text-[#c2b8a3] hover:text-[#d4af37] hover:border-[#d4af37] transition-colors"
                  title="Alejar plano"
                >
                  <ZoomOut className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setZoomLevel(1)}
                  className="p-1.5 bg-[#161d19] border border-[#c2b8a3]/20 text-[#c2b8a3] hover:text-[#d4af37] hover:border-[#d4af37] transition-colors"
                  title="Restablecer zoom"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setShowGrid(!showGrid)}
                  className={`px-2 py-1 border text-[11px] font-tech uppercase ${
                    showGrid 
                      ? 'border-[#d4af37] text-[#d4af37] bg-[#d4af37]/10' 
                      : 'border-[#c2b8a3]/20 text-[#c2b8a3]'
                  }`}
                >
                  Cuadrícula
                </button>
                <button
                  onClick={() => setWindAnimation(!windAnimation)}
                  className={`px-2 py-1 border text-[11px] font-tech uppercase flex items-center space-x-1 ${
                    windAnimation 
                      ? 'border-[#819085] text-[#819085] bg-[#819085]/10' 
                      : 'border-[#c2b8a3]/20 text-[#c2b8a3]'
                  }`}
                >
                  <Wind className="w-3 h-3" />
                  <span>Vientos</span>
                </button>
              </div>
            </div>

            {/* SVG Blueprint Canvas Viewport */}
            <div className="relative w-full aspect-[16/11] bg-[#0e1511] overflow-hidden flex items-center justify-center p-4">
              
              {/* Optional Blueprint Fine Drafting Grid */}
              {showGrid && (
                <div className="absolute inset-0 bg-blueprint-fine opacity-70 pointer-events-none" />
              )}

              {/* Architectural North Arrow & Compass Rose */}
              <div className="absolute top-4 right-4 z-10 bg-[#161d19]/90 border border-[#c2b8a3]/30 p-2.5 flex flex-col items-center text-[10px] font-tech text-[#c2b8a3]">
                <div className="relative w-8 h-8 flex items-center justify-center">
                  <div className="absolute w-[1px] h-full bg-[#c2b8a3]/40" />
                  <div className="absolute h-[1px] w-full bg-[#c2b8a3]/40" />
                  {/* North Pointer */}
                  <div className="w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-b-[14px] border-b-[#d4af37] -translate-y-1.5" />
                </div>
                <span className="text-[#d4af37] font-bold mt-1">N 14° E</span>
                <span className="text-[9px] text-[#8d928d]">ALISIOS</span>
              </div>

              {/* Structural Dimension Callout Headers (CAD Axes) */}
              <div className="absolute top-3 left-12 flex space-x-14 text-[9px] font-tech text-[#c2b8a3]/60">
                <span>EJE 1</span>
                <span>EJE 2</span>
                <span>EJE 3</span>
                <span>EJE 4</span>
                <span>EJE 5</span>
                <span>EJE 6</span>
              </div>
              <div className="absolute top-16 left-3 flex flex-col space-y-12 text-[9px] font-tech text-[#c2b8a3]/60">
                <span>EJE A</span>
                <span>EJE B</span>
                <span>EJE C</span>
                <span>EJE D</span>
              </div>

              {/* Interactive Vector Blueprint Drawing */}
              <div 
                className="transition-transform duration-300 relative select-none"
                style={{ transform: `scale(${zoomLevel})` }}
              >
                <svg
                  viewBox="0 0 740 500"
                  className="w-[680px] h-[460px] max-w-full"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Layer: Solar Shadow Gradient (BIOCLIMATIC) */}
                  {isLayerActive('bioclimatic') && (
                    <g opacity="0.25">
                      <polygon
                        points="60,40 700,40 680,480 40,480"
                        fill="url(#solarGradient)"
                      />
                      <defs>
                        <linearGradient id="solarGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#d4af37" stopOpacity="0.6" />
                          <stop offset="60%" stopColor="#1b2820" stopOpacity="0.1" />
                          <stop offset="100%" stopColor="#0e1511" stopOpacity="0.8" />
                        </linearGradient>
                      </defs>
                    </g>
                  )}

                  {/* Layer: Envelope Overhang Lines (Aleros 3.4m) */}
                  {isLayerActive('envelope') && (
                    <g stroke="#c2b8a3" strokeWidth="1" strokeDasharray="6,4" fill="none">
                      <rect x="50" y="80" width="630" height="400" />
                      <text x="60" y="72" fill="#c2b8a3" fontSize="10" fontFamily="Space Grotesk">
                        LIMITE DE ALERO PROTECTOR (3.40 M DE VOLADIZO)
                      </text>
                    </g>
                  )}

                  {/* Layer: Structural Steel Columns & Slabs (ESTRUCTURA) */}
                  {isLayerActive('structural') && (
                    <g>
                      {/* Perimeter Steel Frame Columns (HEB-240) */}
                      {[
                        [70, 110], [210, 110], [530, 110], [670, 110],
                        [70, 270], [210, 270], [530, 270], [670, 270],
                        [70, 460], [210, 460], [530, 460], [670, 460]
                      ].map(([cx, cy], idx) => (
                        <g key={idx}>
                          {/* Column Footing */}
                          <rect
                            x={cx - 10}
                            y={cy - 10}
                            width="20"
                            height="20"
                            fill="#161d19"
                            stroke="#d4af37"
                            strokeWidth="1.5"
                          />
                          {/* HEB Column Crosshair */}
                          <line x1={cx - 6} y1={cy} x2={cx + 6} y2={cy} stroke="#d4af37" strokeWidth="1" />
                          <line x1={cx} y1={cy - 6} x2={cx} y2={cy + 6} stroke="#d4af37" strokeWidth="1" />
                        </g>
                      ))}

                      {/* Structural Primary Steel Beams */}
                      <line x1="70" y1="110" x2="670" y2="110" stroke="#d4af37" strokeWidth="2" strokeOpacity="0.8" />
                      <line x1="70" y1="270" x2="670" y2="270" stroke="#d4af37" strokeWidth="2" strokeOpacity="0.8" />
                      <line x1="70" y1="460" x2="670" y2="460" stroke="#d4af37" strokeWidth="2" strokeOpacity="0.8" />
                      
                      <line x1="70" y1="110" x2="70" y2="460" stroke="#d4af37" strokeWidth="2" strokeOpacity="0.8" />
                      <line x1="210" y1="110" x2="210" y2="460" stroke="#d4af37" strokeWidth="2" strokeOpacity="0.8" />
                      <line x1="530" y1="110" x2="530" y2="460" stroke="#d4af37" strokeWidth="2" strokeOpacity="0.8" />
                      <line x1="670" y1="110" x2="670" y2="460" stroke="#d4af37" strokeWidth="2" strokeOpacity="0.8" />
                    </g>
                  )}

                  {/* Hotspots / Architectural Room Enclosures */}
                  {ROOM_HOTSPOTS.map((room) => {
                    const isSelected = selectedHotspot.id === room.id;
                    return (
                      <g
                        key={room.id}
                        className="cursor-pointer transition-all"
                        onClick={() => setSelectedHotspot(room)}
                      >
                        {/* Room Area Fill */}
                        <rect
                          x={room.x}
                          y={room.y}
                          width={room.width}
                          height={room.height}
                          fill={isSelected ? '#d4af37' : '#1b2820'}
                          fillOpacity={isSelected ? 0.22 : 0.65}
                          stroke={isSelected ? '#d4af37' : '#c2b8a3'}
                          strokeWidth={isSelected ? 2 : 1}
                          strokeDasharray={isSelected ? 'none' : '4,2'}
                        />

                        {/* Room Code Badge */}
                        <rect
                          x={room.x + 8}
                          y={room.y + 8}
                          width="36"
                          height="18"
                          fill="#0e1511"
                          stroke={isSelected ? '#d4af37' : '#c2b8a3'}
                          strokeWidth="1"
                        />
                        <text
                          x={room.x + 26}
                          y={room.y + 20}
                          textAnchor="middle"
                          fill={isSelected ? '#d4af37' : '#c2b8a3'}
                          fontSize="9"
                          fontFamily="Space Grotesk"
                          fontWeight="600"
                        >
                          {room.code}
                        </text>

                        {/* Room Title & Area Label */}
                        <text
                          x={room.x + room.width / 2}
                          y={room.y + room.height / 2 - 4}
                          textAnchor="middle"
                          fill="#f9f8f6"
                          fontSize="11"
                          fontFamily="Space Grotesk"
                          fontWeight="500"
                        >
                          {room.name}
                        </text>
                        <text
                          x={room.x + room.width / 2}
                          y={room.y + room.height / 2 + 14}
                          textAnchor="middle"
                          fill={isSelected ? '#d4af37' : '#c2b8a3'}
                          fontSize="10"
                          fontFamily="Space Grotesk"
                        >
                          {room.areaM2} m² · Cotas Específicas
                        </text>
                      </g>
                    );
                  })}

                  {/* Layer: Wind Flow Vectors (ALISIOS) */}
                  {isLayerActive('bioclimatic') && windAnimation && (
                    <g stroke="#819085" strokeWidth="1.5" strokeDasharray="8,6" fill="none">
                      <path d="M 680,60 Q 500,120 280,240 T 80,380" opacity="0.75" />
                      <path d="M 690,120 Q 520,180 320,290 T 100,430" opacity="0.65" />
                      <path d="M 660,200 Q 480,260 260,340 T 70,460" opacity="0.7" />
                      {/* Wind Direction Arrows */}
                      <polygon points="340,210 355,205 345,220" fill="#819085" />
                      <polygon points="380,260 395,255 385,270" fill="#819085" />
                      <text x="500" y="90" fill="#819085" fontSize="10" fontFamily="Space Grotesk">
                        FLUJO ALISIOS (NE → SO 18 KM/H)
                      </text>
                    </g>
                  )}

                  {/* Layer: Distribution Dimension Lines */}
                  {isLayerActive('distribution') && (
                    <g stroke="#c2b8a3" strokeWidth="1" fill="#c2b8a3" opacity="0.85">
                      {/* Top Horizontal Dimension Line */}
                      <line x1="70" y1="50" x2="670" y2="50" />
                      <line x1="70" y1="44" x2="70" y2="56" />
                      <line x1="670" y1="44" x2="670" y2="56" />
                      <text x="370" y="45" textAnchor="middle" fontSize="10" fontFamily="Space Grotesk">
                        24,000 MM (LUZ TOTAL TRANSVERSAL)
                      </text>

                      {/* Right Vertical Dimension Line */}
                      <line x1="710" y1="110" x2="710" y2="460" />
                      <line x1="704" y1="110" x2="716" y2="110" />
                      <line x1="704" y1="460" x2="716" y2="460" />
                      <text x="718" y="290" fontSize="10" fontFamily="Space Grotesk" transform="rotate(90, 718, 290)">
                        17,500 MM (FONDO TOTAL)
                      </text>
                    </g>
                  )}

                  {/* Layer: Off-Grid Systems (SIS-05) */}
                  {isLayerActive('systems') && (
                    <g>
                      {/* Solar PV array zone */}
                      <rect x="540" y="60" width="130" height="40" fill="#e9c349" fillOpacity="0.2" stroke="#e9c349" strokeWidth="1" strokeDasharray="3,3" />
                      <text x="605" y="85" textAnchor="middle" fill="#e9c349" fontSize="9" fontFamily="Space Grotesk">
                        14.4 KWP SOLAR OFF-GRID
                      </text>
                      {/* Rainwater tank symbol */}
                      <circle cx="90" cy="470" r="14" fill="#1b2820" stroke="#819085" strokeWidth="1.5" />
                      <text x="90" y="473" textAnchor="middle" fill="#819085" fontSize="8" fontFamily="Space Grotesk">18K L</text>
                    </g>
                  )}
                </svg>
              </div>

              {/* Bottom Blueprint Watermark Stamp */}
              <div className="absolute bottom-3 left-4 text-[10px] font-tech text-[#c2b8a3]/70">
                PROYECTO: HABITALL-MORICHALES-DWG-04 · REVISIÓN C
              </div>
            </div>

          </div>

          {/* Right Column: Layer Toggles & Live Room Spec Sheet (Col 4) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Layer Control Panel */}
            <div className="bg-[#1b2820] border border-[#c2b8a3]/25 p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-[#c2b8a3]/15 pb-3">
                <span className="text-xs uppercase tracking-[0.18em] font-tech text-[#f9f8f6] font-semibold flex items-center space-x-2">
                  <Layers className="w-4 h-4 text-[#d4af37]" />
                  <span>Capas Arquitectónicas</span>
                </span>
                <span className="text-[10px] font-tech text-[#c2b8a3]">5 CAPAS CAD</span>
              </div>

              <div className="space-y-2">
                {layers.map((layer) => (
                  <button
                    key={layer.id}
                    onClick={() => toggleLayer(layer.id)}
                    className={`w-full text-left p-2.5 border transition-all flex items-start space-x-3 ${
                      layer.visible 
                        ? 'bg-[#161d19] border-[#c2b8a3]/30' 
                        : 'bg-[#0e1511]/40 border-transparent text-[#8d928d]'
                    }`}
                  >
                    <div className="mt-0.5 shrink-0 text-[#d4af37]">
                      {layer.visible ? (
                        <CheckSquare className="w-4 h-4" />
                      ) : (
                        <Square className="w-4 h-4 text-[#8d928d]" />
                      )}
                    </div>
                    <div className="space-y-0.5">
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-tech font-semibold text-[#f9f8f6]">
                          {layer.name}
                        </span>
                        <span 
                          className="text-[9px] font-tech px-1.5 py-0.2 border"
                          style={{ borderColor: layer.color, color: layer.color }}
                        >
                          {layer.code}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#c2b8a3] font-light leading-snug">
                        {layer.description}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Selected Room Technical Dossier Card */}
            <div className="bg-[#161d19] border border-[#d4af37]/40 p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-[#c2b8a3]/15 pb-3">
                <div>
                  <span className="text-[10px] uppercase tracking-widest font-tech text-[#d4af37] block">
                    ESPACIO SELECCIONADO [{selectedHotspot.code}]
                  </span>
                  <h4 className="font-display text-lg text-[#f9f8f6] font-medium mt-0.5">
                    {selectedHotspot.name}
                  </h4>
                </div>
                <div className="text-right">
                  <span className="text-xs font-tech text-[#d4af37] font-bold block">
                    {selectedHotspot.areaM2} M²
                  </span>
                  <span className="text-[10px] font-tech text-[#c2b8a3]">ÁREA CUBIERTA</span>
                </div>
              </div>

              <p className="text-xs text-[#c2b8a3] font-light leading-relaxed">
                {selectedHotspot.description}
              </p>

              {/* Technical Specifications Breakdown */}
              <div className="space-y-2.5 pt-2 border-t border-[#c2b8a3]/15 text-xs font-tech">
                <div>
                  <span className="text-[10px] uppercase text-[#8d928d] block">ESPECIFICACIÓN MADERA:</span>
                  <span className="text-[#dde4dd] text-[11px]">{selectedHotspot.timberSpec}</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase text-[#8d928d] block">ELEMENTO ESTRUCTURAL:</span>
                  <span className="text-[#dde4dd] text-[11px]">{selectedHotspot.structuralElement}</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase text-[#8d928d] block">COMPORTAMIENTO TÉRMICO / VIENTOS:</span>
                  <span className="text-[#dde4dd] text-[11px]">{selectedHotspot.airFlow}</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase text-[#8d928d] block">COTA DE CIMENTACIÓN:</span>
                  <span className="text-[#d4af37] text-[11px]">{selectedHotspot.elevation}</span>
                </div>
              </div>

              <div className="pt-3">
                <button
                  onClick={onOpenConsultation}
                  className="w-full py-2.5 bg-[#d4af37] hover:bg-[#e5c460] text-[#0e1511] text-xs uppercase tracking-wider font-semibold font-tech transition-colors text-center"
                >
                  Solicitar Planos Completos en PDF
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
