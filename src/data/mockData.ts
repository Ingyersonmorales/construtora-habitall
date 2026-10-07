import { ProjectItem, MaterialItem, BlueprintLayer } from '../types/architecture';

export const CASANARE_LOCATION_COORDINATES = '05°20\'48" N · 72°23\'44" W · ELV 310M';

export const BLUEPRINT_LAYERS: BlueprintLayer[] = [
  {
    id: 'structural',
    name: 'Estructura Portante',
    code: 'EST-01',
    description: 'Zapatas en concreto reforzado, columnas en perfiles tubulares de acero negro y vigas madre de teca laminada.',
    visible: true,
    color: '#D4AF37'
  },
  {
    id: 'envelope',
    name: 'Envolvente & Celosías',
    code: 'ENV-02',
    description: 'Brise-soleil basculantes en madera teca grado A con protección UV y aleros de sombra de 3.20m.',
    visible: true,
    color: '#C2B8A3'
  },
  {
    id: 'bioclimatic',
    name: 'Vientos Alisios & Sombra',
    code: 'BIO-03',
    description: 'Vectores de ventilación cruzada desde el Nororiente (18 km/h) y zonas de sombra térmica proyectada.',
    visible: true,
    color: '#819085'
  },
  {
    id: 'distribution',
    name: 'Distribución & Cotas',
    code: 'DIS-04',
    description: 'Ejes estructurales 1 a 6 y A a E, cotas en milímetros, accesos principales y áreas húmedas.',
    visible: true,
    color: '#F9F8F6'
  },
  {
    id: 'systems',
    name: 'Red Off-Grid & Pluvial',
    code: 'SIS-05',
    description: 'Batería solar fotovoltaica 14.4 kWp, colector pluvial 18,000L con desarenador biológico.',
    visible: false,
    color: '#E9C349'
  }
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'los-morichales',
    title: 'Finca Campestre Los Morichales',
    subtitle: 'Residencia Principal & Complejo Ecuestre',
    typology: 'villas-ecuestres',
    locationDisplay: 'Yopal, Casanare · Sector Sirivana',
    coordinates: '05°21\'12" N, 72°24\'05" W',
    heroImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=1200&q=80'
    ],
    specs: {
      areaM2: 740,
      lotHectares: 3.8,
      timberSpecies: 'Teca Tectona grandis (35 años)',
      structuralSteel: 'Perfiles HEB-240 Acabado Mate',
      bioclimaticOrientation: '14° Nororiente (Eje Alisios)',
      overhangLength: '3.40 m perimetral',
      energySystem: '100% Solar Off-Grid (18 kWp)',
      location: 'Valle del Río Cravo, Sirivana',
      elevation: '318 m.s.n.m.',
      completionYear: '2025',
      status: 'Entregado'
    },
    narrative: 'Emplazada en una suave terraza natural bordeada por moriches centenarios, Los Morichales conjuga la masividad de la piedra de río con una osada estructura aérea de teca aceitada y acero estructural. El pabellón social se abre 360 grados hacia la sabana, eliminando barreras visuales y capturando las corrientes térmicas vespertinas.',
    architecturalConcept: 'Monumento biophilic a la horizontalidad llanera. La cubierta vuela 3.4 metros para salvaguardar los cerramientos de madera del sol implacable y el aguacero torrencial de mayo a octubre.',
    materialsUsed: [
      'Teca cultivada grado exportación',
      'Acero estructural A572 grado 50',
      'Piedra canto rodado río Cravo',
      'Pisos en concreto vaciado esmerilado',
      'Vidrio bioclimático low-e'
    ],
    features: [
      'Master suite con jardín de lluvia interior',
      '4 suites para huéspedes con terrazas independientes',
      'Área ecuestre con 6 pesebreras de lujo y guadarnés climatizado',
      'Piscina sinfín de 22 metros revestida en piedra basáltica',
      'Sistema de tratamiento de aguas grises con humedal fitodepurador'
    ]
  },
  {
    id: 'guayacan-negro',
    title: 'Pabellón Guayacán Negro',
    subtitle: 'Retiro Bioclimático en Sabana Abierta',
    typology: 'pabellones-madera',
    locationDisplay: 'Vereda Picón, Casanare',
    coordinates: '05°18\'40" N, 72°22\'18" W',
    heroImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80'
    ],
    specs: {
      areaM2: 490,
      lotHectares: 2.1,
      timberSpecies: 'Guayacán seleccionado & Teca aceitada',
      structuralSteel: 'Vigas cajón soldadas en taller',
      bioclimaticOrientation: '10° Noreste (Sombra cenital)',
      overhangLength: '3.10 m',
      energySystem: 'Híbrido Solar + Red de Respaldo',
      location: 'Sabana Alta de Picón',
      elevation: '295 m.s.n.m.',
      completionYear: '2025',
      status: 'Entregado'
    },
    narrative: 'Diseñado como una plataforma suspendida que parece levitar sobre el pastizal nativo. Una secuencia de celosías corredizas en guayacán macizo permite que la casa respire al ritmo de los vientos alisios, regulando la entrada de luz sin encender aire acondicionado en ningún momento del día.',
    architecturalConcept: 'La arquitectura como filtro climático. Las paredes exteriores no son muros opacos sino persianas técnicas orientables que disipan el calor antes de tocar el espacio habitable.',
    materialsUsed: [
      'Madera de Guayacán en celosías',
      'Estructura de pórticos de acero grafito',
      'Cubierta termocústica con corcho natural',
      'Pérgolas en madera laminada'
    ],
    features: [
      'Estar exterior en desnivel con fogata en piedra volcánica',
      'Cava subterránea pasiva con control de humedad natural',
      'Cocina abierta con mesón monolítico en granito negro San Gabriel',
      'Doble altura en zona social con ventilación convectiva superior'
    ]
  },
  {
    id: 'refugio-cinaruco',
    title: 'Refugio Ribereño Cinaruco',
    subtitle: 'Santuario Palafítico en Piedemonte',
    typology: 'refugios-rio',
    locationDisplay: 'Reserva Natural Sirivana · Río Cravo',
    coordinates: '05°23\'05" N, 72°26\'42" W',
    heroImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80'
    ],
    specs: {
      areaM2: 320,
      lotHectares: 1.5,
      timberSpecies: 'Teca estructural curada con boro',
      structuralSteel: 'Pilotes tubulares hincados 6m',
      bioclimaticOrientation: '8° Norte franco (Eje fluvial)',
      overhangLength: '2.80 m',
      energySystem: '100% Solar Off-Grid 12 kWp',
      location: 'Cañón del Cravo Sur, Yopal',
      elevation: '410 m.s.n.m.',
      completionYear: '2026',
      status: 'En Construcción'
    },
    narrative: 'Elevado 2.20 metros sobre la cota máxima histórica de inundación del río Cravo Sur, este refugio abraza la topografía escarpada del piedemonte. El sonido permanente del agua corre bajo los decks de teca, creando una atmósfera de desconexión absoluta para sus propietarios.',
    architecturalConcept: 'Arquitectura anfibia y de mínimo impacto edáfico. Cimentación puntual que no interrumpe el ciclo hídrico ni las raíces de la selva de galería.',
    materialsUsed: [
      'Teca estructural grado pesado',
      'Acero corten con pátina natural',
      'Mallas tensadas de acero inoxidable para mirador',
      'Vidrio doble cámara insulado'
    ],
    features: [
      'Muelle privado suspendido sobre el cañón del río',
      'Piscina plunge pool en piedra natural tallada in-situ',
      'Taller de lectura y contemplación en voladizo extremo',
      'Huerto biointensivo integrado en la azotea vegetal'
    ]
  },
  {
    id: 'el-centauro',
    title: 'Haras & Hacienda El Centauro',
    subtitle: 'Complejo Ecuestre & Residencia de Autor',
    typology: 'villas-ecuestres',
    locationDisplay: 'Sabanas de Maní, Casanare',
    coordinates: '04°48\'22" N, 72°17\'10" W',
    heroImage: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1600&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1200&q=80'
    ],
    specs: {
      areaM2: 1280,
      lotHectares: 15.0,
      timberSpecies: 'Teca de 40 años & Guayacán negro',
      structuralSteel: 'Pórticos metálicos modulares',
      bioclimaticOrientation: '16° Noreste (Vientos cruzados)',
      overhangLength: '4.00 m en zonas de establo',
      energySystem: 'Micro-red Solar 32 kWp con banco LiFePO4',
      location: 'Valle del Cusiana, Maní',
      elevation: '215 m.s.n.m.',
      completionYear: '2024',
      status: 'Entregado'
    },
    narrative: 'La máxima expresión del lujo ecuestre contemporáneo en la Orinoquía. Incluye una residencia patronal de dos plantas conectada visualmente con un picadero cubierto y 12 pesebreras diseñadas con los estándares de confort equino más exigentes del mundo.',
    architecturalConcept: 'La nobleza del caballo criollo y el paso fino reflejada en ensambles de carpintería tradicional de alta precisión combinados con ingeniería civil de gran escala.',
    materialsUsed: [
      'Teca pulida con aceites naturales alemanes',
      'Herrería forjada a mano con remaches a la vista',
      'Piedra pizarra importada y pisos de caucho amortiguante',
      'Techos altos con linterna de escape térmico'
    ],
    features: [
      'Pista ecuestre reglamentaria techada con iluminación LED indirecta',
      'Pesebreras de 4.5m x 4.5m con comederos automatizados y bebederos de nivel',
      'Club house privado para criadores con bar en teca maciza y chimenea llanera',
      'Heli-punto certificado con balizamiento solar'
    ]
  },
  {
    id: 'alcaravan',
    title: 'Cabaña Voladizo Alcaraván',
    subtitle: 'Refugio de Mirador en Piedemonte',
    typology: 'cabanas-autor',
    locationDisplay: 'Cerros de Aguazul, Casanare',
    coordinates: '05°10\'30" N, 72°33\'15" W',
    heroImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1600&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80'
    ],
    specs: {
      areaM2: 210,
      lotHectares: 1.0,
      timberSpecies: 'Eucalipto grandis laminado & Teca',
      structuralSteel: 'Cerchas espaciales de alta resistencia',
      bioclimaticOrientation: '22° Nororiente (Mirador llanura)',
      overhangLength: '2.50 m',
      energySystem: 'Sistema Solar Autónomo 8 kWp',
      location: 'Filo de cordillera, Aguazul',
      elevation: '620 m.s.n.m.',
      completionYear: '2026',
      status: 'Fase Ejecutiva'
    },
    narrative: 'Proyectada sobre una ladera de 35 grados con vista ininterrumpida de 80 kilómetros sobre el océano verde de la sabana. La suite principal vuela 7 metros en el aire sin apoyos intermedios, proporcionando la sensación de flotar sobre el amanecer llanero.',
    architecturalConcept: 'Audacia estructural y ligereza tectónica. Todo el edificio fue prefabricado en módulo para no perturbar la vegetación nativa de la ladera.',
    materialsUsed: [
      'Madera laminada encolada (Glulam)',
      'Estructura triangulada en acero estructural',
      'Fachada ventilada en listones de teca carbonizada',
      'Ventanales de piso a techo con vidrio templado de 10mm'
    ],
    features: [
      'Terraza mirador con suelo de vidrio estructural transitable',
      'Ducha exterior en piedra laja con vista al horizonte infinito',
      'Chimenea bioetanol suspendida del techo',
      'Sistema domótico autónomo con monitoreo satelital Starlink'
    ]
  },
  {
    id: 'humedal-encanto',
    title: 'Pabellón El Humedal',
    subtitle: 'Santuario Bioclimático & Spa Natural',
    typology: 'cabanas-autor',
    locationDisplay: 'Reserva El Encanto, Casanare',
    coordinates: '05°15\'10" N, 72°19\'55" W',
    heroImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80'
    ],
    specs: {
      areaM2: 360,
      lotHectares: 4.2,
      timberSpecies: 'Teca de plantación sostenible FSC',
      structuralSteel: 'Acero galvanizado en caliente + pintura epoxi',
      bioclimaticOrientation: '12° Nororiente',
      overhangLength: '3.00 m',
      energySystem: 'Fotovoltaico 100% off-grid con almacenamiento de respaldo',
      location: 'Humedales de Sirivana',
      elevation: '305 m.s.n.m.',
      completionYear: '2025',
      status: 'Entregado'
    },
    narrative: 'Articulado alrededor de un espejo de agua natural donde anidan garzas y corocoras. El edificio funciona como un filtro acústico y térmico, manteniendo temperaturas interiores de 24°C cuando el exterior supera los 36°C en pleno verano.',
    architecturalConcept: 'Microclima pasivo generado por la evaporación del agua perimetral impulsada por las corrientes de aire a través de aberturas bajas.',
    materialsUsed: [
      'Teca aceitada de grano cerrado',
      'Basalto gris oscuro martillado',
      'Tejido de mimbre y caña brava en cielorrasos',
      'Deck en madera composite de alto tránsito'
    ],
    features: [
      'Piscina de inmersión templada con sales naturales',
      'Zona de meditación sobre plataforma de agua',
      'Sauna seco en madera de cedro amargo con vista al bosque',
      'Tratamiento de aguas residuales anaeróbico certificado'
    ]
  }
];

export const MATERIALS: MaterialItem[] = [
  {
    id: 'mat-teca',
    name: 'Madera de Teca Certificada',
    scientificOrGrade: 'Tectona grandis · Grado A Exportación (30-35 años)',
    origin: 'Plantaciones forestales sostenibles de los Llanos y Bajo Magdalena',
    category: 'Madera Estructural',
    durabilityYears: 65,
    thermalTransmittance: 'U = 0.13 W/m²K (Aislamiento excepcional)',
    moistureResistance: 'Excelente (Aceites de tequiol naturales anti-pudrición)',
    carbonBalance: '-1,420 kg CO₂ eq/m³ (Secuestro de carbono neto)',
    image: 'https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&w=800&q=80',
    description: 'La reina de las maderas para la intemperie tropical. Su densidad de 650 kg/m³ y alto contenido de sílice y resinas naturales la hacen inmune a las termitas llaneras (comején) y a los ciclos severos de lluvia torrencial y sol calcinante.',
    application: 'Pórticos estructurales, vigas maestras, celosías bioclimáticas y decks exteriores sin barnices sintéticos.'
  },
  {
    id: 'mat-acero',
    name: 'Acero Estructural con Acabado Epoxi Grafito',
    scientificOrGrade: 'ASTM A572 Grado 50 / Perfiles IPE y HEB',
    origin: 'Laminación siderúrgica nacional con protección anticorrosiva C4',
    category: 'Metales & Acero',
    durabilityYears: 80,
    thermalTransmittance: 'Conductividad alta (Tratado con rotura de puente térmico)',
    moistureResistance: 'Máxima (Imprimación epóxica rica en zinc + poliuretano mate)',
    carbonBalance: '+1,800 kg CO₂ eq/ton (100% Reciclable de por vida)',
    image: 'https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=800&q=80',
    description: 'Permite grandes luces libres (hasta 18 metros) y voladizos dramáticos imposibles con mampostería tradicional, reduciendo el número de apoyos y preservando la topografía natural del predio.',
    application: 'Columnas esbeltas, vigas madre de cubierta, cerchas espaciales y tirantes de rigidez antisísmica NSR-10.'
  },
  {
    id: 'mat-piedra',
    name: 'Piedra Rodada de Aluvión & Basalto',
    scientificOrGrade: 'Canto rodado de río Cravo & Laja de cantera regional',
    origin: 'Depósitos aluviales cuaternarios del Río Cravo Sur, Casanare',
    category: 'Piedra & Áridos',
    durabilityYears: 120,
    thermalTransmittance: 'Alta inercia térmica (Disipa calor en la noche)',
    moistureResistance: 'Inmune (Cero absorción de agua, no genera hongos)',
    carbonBalance: '-45 kg CO₂ eq/m² (Extracción local con transporte mínimo)',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
    description: 'Seleccionada a mano en las riveras del piedemonte. Cada piedra aporta los tonos ocres, grises y carbón característicos del suelo llanero, creando un anclaje telúrico que contrasta con la ligereza de la madera.',
    application: 'Muros de contención ciclópeos, enchapes de zócalos, chimeneas y lechos de agua decorativos.'
  },
  {
    id: 'mat-vidrio',
    name: 'Vidrio Insulado de Control Solar Bioclimático',
    scientificOrGrade: 'Doble acristalamiento 6+12+6 con gas Argón y capa Low-E',
    origin: 'Transformación técnica de alta precisión',
    category: 'Vidrio & Envolvente',
    durabilityYears: 40,
    thermalTransmittance: 'U = 1.4 W/m²K (Factor solar g = 0.28)',
    moistureResistance: 'Hermético con doble sellado de butilo estructural',
    carbonBalance: '+85 kg CO₂ eq/m²',
    image: 'https://images.unsplash.com/photo-1509644851169-2acc08aa25b5?auto=format&fit=crop&w=800&q=80',
    description: 'Bloquea el 72% de la radiación infrarroja y el 99% de los rayos ultravioleta sin perder la transparencia cristalina requerida para admirar el amanecer y atardecer llanero.',
    application: 'Grandes cerramientos panorámicos, puertas corredizas de suelo a techo y lucernarios cenitales.'
  }
];

export const CASANARE_MUNICIPALITIES = [
  { id: 'yopal-sirivana', name: 'Yopal · Sector Sirivana / Morichal', premiumFactor: 1.0 },
  { id: 'yopal-picon', name: 'Yopal · Vereda Picón / Matepantano', premiumFactor: 0.98 },
  { id: 'aguazul-piedemonte', name: 'Aguazul · Piedemonte & Cerros', premiumFactor: 1.02 },
  { id: 'tauramena-llanura', name: 'Tauramena · Sabanas & Río Chitamena', premiumFactor: 1.04 },
  { id: 'mani-cusiana', name: 'Maní · Río Cusiana / Sector Ganadero', premiumFactor: 1.05 },
  { id: 'pore-historico', name: 'Pore · Llanura Abierta / Hatos', premiumFactor: 1.06 },
  { id: 'nunchia-serrania', name: 'Nunchía · Serranía & Piedemonte', premiumFactor: 1.03 }
];

export const ADDON_MODULES = [
  {
    id: 'stables-4',
    name: 'Módulo de Pesebreras de Lujo (4 Boxes + Guadarnés)',
    description: 'Estructura en teca maciza y herrajes negros, piso amortiguante y bebederos automáticos.',
    costCOP: 145000000,
    costUSD: 36000,
    weeksAdded: 6
  },
  {
    id: 'infinity-pool',
    name: 'Piscina Sinfín en Basalto & Jacuzzi Térmico (18m)',
    description: 'Revestimiento en piedra volcánica, equipo de filtración biológica salina y deck perimetral.',
    costCOP: 185000000,
    costUSD: 46000,
    weeksAdded: 8
  },
  {
    id: 'solar-offgrid-14',
    name: 'Sistema Solar Autónomo 14.4 kWp + Baterías LiFePO4',
    description: 'Inversores Victron, banco de baterías de litio 20kWh y monitoreo satelital continuo.',
    costCOP: 98000000,
    costUSD: 24500,
    weeksAdded: 3
  },
  {
    id: 'dock-river',
    name: 'Muelle Palafítico & Deck de Contemplación en Teca',
    description: 'Pasarela suspendida sobre río o humedal con iluminación tenue indirecta.',
    costCOP: 52000000,
    costUSD: 13000,
    weeksAdded: 4
  },
  {
    id: 'picadero-pro',
    name: 'Picadero de Entrenamiento Iluminado (Arena Sílica)',
    description: 'Círculo de doma de 20m de diámetro con cerramiento en teca y drenaje subsuperficial.',
    costCOP: 115000000,
    costUSD: 28500,
    weeksAdded: 5
  }
];
