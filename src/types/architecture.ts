export type ProjectTypology = 
  | 'todos'
  | 'villas-ecuestres'
  | 'pabellones-madera'
  | 'refugios-rio'
  | 'cabanas-autor';

export interface ProjectSpec {
  areaM2: number;
  lotHectares: number;
  timberSpecies: string;
  structuralSteel: string;
  bioclimaticOrientation: string;
  overhangLength: string;
  energySystem: string;
  location: string;
  elevation: string;
  completionYear: string;
  status: 'Entregado' | 'En Construcción' | 'Fase Ejecutiva';
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  typology: ProjectTypology;
  locationDisplay: string;
  coordinates: string;
  heroImage: string;
  galleryImages: string[];
  specs: ProjectSpec;
  narrative: string;
  architecturalConcept: string;
  materialsUsed: string[];
  features: string[];
}

export interface BlueprintLayer {
  id: string;
  name: string;
  code: string;
  description: string;
  visible: boolean;
  color: string;
}

export interface MaterialItem {
  id: string;
  name: string;
  scientificOrGrade: string;
  origin: string;
  category: 'Madera Estructural' | 'Metales & Acero' | 'Piedra & Áridos' | 'Vidrio & Envolvente';
  durabilityYears: number;
  thermalTransmittance: string; // Valor U W/m²K
  moistureResistance: string;
  carbonBalance: string;
  image: string;
  description: string;
  application: string;
}

export interface ConfiguratorState {
  terrainType: 'sabana' | 'piedemonte' | 'ribera';
  areaM2: number;
  timberSpecies: 'teca' | 'guayacan' | 'eucalipto';
  selectedModules: string[];
  currency: 'COP' | 'USD';
  clientName: string;
  clientPhone: string;
  clientEmail: string;
  lotLocation: string;
}
