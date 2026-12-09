export type City = 'Yopal' | 'Villavicencio' | 'Todos';

export type PropertyType = 
  | 'Lote Campestre'
  | 'Casa Campestre'
  | 'Casa Urbana'
  | 'Apartamento'
  | 'Finca / Parcela'
  | 'Local Comercial'
  | 'Proyecto sobre Planos';

export type TransactionType = 'Venta' | 'Alquiler' | 'Proyecto';

export type PropertyStatus = 'Disponible' | 'Separado' | 'En Construcción' | 'Vendido';

export type EngineeringStatus = 
  | 'Verificado NSR-10 / Suelo'
  | 'Construcción Tradicional'
  | 'En Trámite de Peritaje'
  | 'Lote sin Construir'
  | 'No Aplica';

export interface PropertyServices {
  water: string;
  power: string;
  gas: string;
  access: string;
  internet: string;
}

export interface Property {
  id: string;
  code: string;
  title: string;
  city: 'Yopal' | 'Villavicencio';
  department: 'Casanare' | 'Meta';
  sector: string;
  type: PropertyType;
  transaction: TransactionType;
  price: number;
  priceFormatted: string;
  area: number;
  builtArea?: number;
  bedrooms?: number;
  bathrooms?: number;
  garages?: number;
  topography: string;
  services: PropertyServices;
  civilEngineeringVerified: boolean;
  engineeringStatus?: EngineeringStatus;
  civilEngineerName?: string;
  engineeringVerificationDate?: string;
  engineerNotes?: string;
  legalStatus: string;
  soilStudySummary?: string;
  potZoning?: string;
  images: string[];
  hasVideoHD?: boolean;
  hasDroneView?: boolean;
  hasVirtualTour?: boolean;
  featured?: boolean;
  status?: PropertyStatus;
  coordinates: {
    lat: number;
    lng: number;
  };
  description: string;
  highlights: string[];
  climateDetails?: string;
}

export interface ConstructionService {
  id: string;
  title: string;
  shortDesc: string;
  iconName: string;
  badge: string;
  features: string[];
  deliverables: string[];
  timeline: string;
  startingPrice: string;
  detailedScope: string;
  image: string;
}

export interface QuoteRequest {
  serviceType: string;
  city: 'Yopal' | 'Villavicencio' | 'Restrepo' | 'Aguazul' | 'Otro';
  sector: string;
  areaM2: number;
  finishQuality: 'Económico Funcional' | 'Bioclimático Llanero' | 'Premium Arquitectónico';
  topography: 'Terreno Plano' | 'Terreno Inclinado / Ondulado' | 'Requiere Relleno / Nivelación';
  fullName: string;
  phone: string;
  email: string;
  preferredDate?: string;
  notes?: string;
  estimatedTotalCop: number;
}

export interface QuoteRecord extends QuoteRequest {
  id: string;
  quote_code: string;
  created_at?: string;
  status?: 'Pendiente' | 'Contactado' | 'Visita Agendada' | 'Cerrado';
}

export interface ConsignmentRequest {
  id: string;
  consign_code: string;
  ownerName: string;
  phone: string;
  email?: string;
  operationType: 'Venta' | 'Alquiler';
  propertyType: PropertyType;
  city: 'Yopal' | 'Villavicencio' | 'Restrepo' | 'Aguazul' | 'Acacías' | 'Otro';
  sector: string;
  expectedPrice: number;
  areaM2: number;
  builtAreaM2?: number;
  bedrooms?: number;
  bathrooms?: number;
  hasDeed: boolean;
  engineeringStatus: EngineeringStatus;
  description?: string;
  images?: string[];
  status?: 'Pendiente' | 'Revisado' | 'Publicado' | 'Rechazado';
  created_at?: string;
}
