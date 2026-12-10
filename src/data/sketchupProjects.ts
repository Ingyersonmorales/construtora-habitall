export type ProjectCategory = 'cabanas' | 'vivienda';

export interface SketchupProject {
  id: string;
  code: string;
  title: string;
  category: ProjectCategory;
  categoryLabel: string;
  dimensions: string;
  areaM2: number;
  levels: string;
  spaces: string[];
  summary: string;
  deliverables: string[];
  images: string[];
  availableAs: ('Planos Digitales' | 'Construcción Llave en Mano')[];
  badge: string;
}

export const SKETCHUP_PROJECTS: SketchupProject[] = [
  {
    id: 'cabana-4x6',
    code: 'SKP-CAB-4X6',
    title: 'Cabaña Modular 4×6 m',
    category: 'cabanas',
    categoryLabel: 'Cabañas & Glamping',
    dimensions: '4.0 m × 6.0 m',
    areaM2: 24,
    levels: '1 Nivel + Altillo opcional',
    spaces: ['Sala social compacta', 'Habitación principal', 'Baño completo', 'Terraza frontal'],
    summary:
      'Diseño modular optimizado para glamping, ecohoteles o vivienda campestre inicial. Pensada en estructura metálica/madera y rápida ejecución en campo.',
    deliverables: [
      'Modelado 3D arquitectónico y vistas de fachada',
      'Planos arquitectónicos y de cimentación (zapatas)',
      'Despiece estructural y lista base de materiales',
    ],
    images: [
      '/projects/cabana-4x6/cabana_4x6_portada.jpg',
      '/projects/cabana-4x6/cabana_4x6_vistas_nocturnas.jpg',
      '/projects/cabana-4x6/03_interior_sala.png',
      '/projects/cabana-4x6/04_interior_habitacion.png',
      '/projects/cabana-4x6/05_planta.png',
    ],
    availableAs: ['Planos Digitales', 'Construcción Llave en Mano'],
    badge: 'Modelo Estrella',
  },
  {
    id: 'casa-lote-10x35',
    code: 'SKP-VIV-10X35',
    title: 'Casa Lote Asimétrico 10×35 m',
    category: 'vivienda',
    categoryLabel: 'Vivienda & Multifamiliar',
    dimensions: '10.0 m × 35.0 m',
    areaM2: 145,
    levels: '1 Piso (2 Apartamentos independientes)',
    spaces: ['Sala-comedor con cocina isla', '2 a 3 habitaciones', 'Baño máster + auxiliar', 'Patio central ventilado'],
    summary:
      'Proyecto residencial optimizado para lotes urbanos profundos o irregulares. Maximiza iluminación natural, ventilación cruzada y privacidad entre unidades.',
    deliverables: [
      'Planos de distribución en planta y cortes',
      'Isometrías amobladas y renders interiores',
      'Esquema estructural con acero de refuerzo 3D',
    ],
    images: [
      '/projects/casa-10x35/vista_fachada_porton.png',
      '/projects/casa-10x35/render_isometria_amoblada.png',
      '/projects/casa-10x35/render_sala_cocina_realista.png',
      '/projects/casa-10x35/render_habitaciones_banos_realista.png',
      '/projects/casa-10x35/planta_lote_asimetrico_top.png',
    ],
    availableAs: ['Planos Digitales', 'Construcción Llave en Mano'],
    badge: 'Diseño Urbano',
  },
  {
    id: 'cabana-1-agua-7x6',
    code: 'SKP-CAB-7X6',
    title: 'Cabaña Moderna 1 Agua 7×6 m',
    category: 'cabanas',
    categoryLabel: 'Cabañas & Glamping',
    dimensions: '7.0 m × 6.0 m',
    areaM2: 42,
    levels: '1 Nivel cubierta inclinada',
    spaces: ['Ventanal panorámico', 'Cocina integrada', 'Alcoba amplia', 'Deck exterior'],
    summary:
      'Cabaña contemporánea de cubierta a un agua que favorece la altura interior, el confort térmico en clima cálido y vistas abiertas hacia el paisaje llanero.',
    deliverables: [
      'Planos arquitectónicos completos',
      'Detalles de cubierta termoacústica',
      'Guía constructiva para ejecución en sitio',
    ],
    images: [
      '/projects/cabana-1-agua/cabana_1_agua_vista1.jpg',
      '/projects/cabana-1-agua/cabana_1_agua_frontal.jpg',
      '/projects/cabana-1-agua/cabana_1_agua_posterior.jpg',
      '/projects/cabana-1-agua/cabana_1_agua_vista2.jpg',
    ],
    availableAs: ['Planos Digitales', 'Construcción Llave en Mano'],
    badge: 'Bioclimática',
  },
  {
    id: 'cabana-6x7',
    code: 'SKP-CAB-6X7',
    title: 'Cabaña Campestre 6×7 m',
    category: 'cabanas',
    categoryLabel: 'Cabañas & Glamping',
    dimensions: '6.0 m × 7.0 m',
    areaM2: 42,
    levels: '1 Nivel + Altillo',
    spaces: ['Zona social abierta y cocina', 'Altillo panorámico', 'Baño privado', 'Deck y alberca exterior'],
    summary:
      'Formato equilibrado para fincas de descanso o renta turística de corta estancia, con proporción ideal para lotes campestres en Casanare y Meta.',
    deliverables: [
      'Planos en PDF y CAD listos para obra',
      'Modelado 3D arquitectónico y renders',
      'Asesoría de implantación en tu lote',
    ],
    images: [
      '/projects/cabana-6x7/cabana_6x7_obra_real.jpg',
      '/projects/cabana-6x7/cabana_6x7_altillo.jpg',
      '/projects/cabana-6x7/cabana_6x7_interior_cocina.jpg',
      '/projects/cabana-6x7/73_FINAL_FACHADA.png',
      '/projects/cabana-6x7/43_ALBERCA_CONJUNTO.png',
      '/projects/cabana-6x7/35_PLANTA_MOB.png',
    ],
    availableAs: ['Planos Digitales', 'Construcción Llave en Mano'],
    badge: 'Alta Rentabilidad',
  },
];
