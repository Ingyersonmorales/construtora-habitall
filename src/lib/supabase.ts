import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { Property, QuoteRequest, QuoteRecord, ConsignmentRequest } from '../types';
import { PROPERTIES_DATA } from '../data/properties';

const meta = import.meta as any;
const supabaseUrl = meta?.env?.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = meta?.env?.VITE_SUPABASE_ANON_KEY as string | undefined;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    '[HABITALL] VITE_SUPABASE_URL o VITE_SUPABASE_ANON_KEY no están configuradas en .env. Las funciones en la nube permanecerán deshabilitadas.'
  );
}

export const supabase: SupabaseClient | null =
  supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null;

const LOCAL_STORAGE_PROPERTIES_KEY = 'habitall_custom_properties';

function mapRowToProperty(row: any): Property {
  return {
    id: row.id,
    code: row.code || `REF-LL-${row.id?.slice(0, 4) || '100'}`,
    title: row.title,
    city: row.city,
    department: row.department || (row.city === 'Yopal' ? 'Casanare' : 'Meta'),
    sector: row.sector,
    type: row.type,
    transaction: row.transaction || 'Venta',
    price: Number(row.price),
    priceFormatted: row.price_formatted || `$ ${Number(row.price).toLocaleString('es-CO')} COP`,
    area: Number(row.area),
    builtArea: row.built_area ? Number(row.built_area) : undefined,
    bedrooms: row.bedrooms ? Number(row.bedrooms) : undefined,
    bathrooms: row.bathrooms ? Number(row.bathrooms) : undefined,
    garages: row.garages ? Number(row.garages) : undefined,
    topography: row.topography || 'Plano 100%',
    services: row.services || {
      water: 'Pozo profundo certificado / Acueducto',
      power: 'Red eléctrica disponible',
      gas: 'Red de Gas Cusiana / Pipeta',
      access: 'Vía en buen estado',
      internet: 'Fibra Óptica disponible'
    },
    civilEngineeringVerified: row.civil_engineering_verified !== false,
    engineeringStatus: row.engineering_status || (row.type?.includes('Lote') ? 'Lote sin Construir' : 'Construcción Tradicional'),
    civilEngineerName: row.civil_engineer_name || 'Ing. HABITALL Llanos',
    engineeringVerificationDate: row.engineering_verification_date || '2026',
    engineerNotes: row.engineer_notes || 'Predio registrado en HABITALL con inspección técnica disponible.',
    legalStatus: row.legal_status || 'Escritura Pública y Tradición Libre',
    soilStudySummary: row.soil_study_summary || 'Topografía favorable para desarrollo y edificación.',
    potZoning: row.pot_zoning || 'Suelo apto según POT municipal vigente.',
    images: Array.isArray(row.images) && row.images.length > 0 
      ? row.images 
      : ['https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80'],
    hasVideoHD: Boolean(row.has_video_hd),
    hasDroneView: Boolean(row.has_drone_view),
    hasVirtualTour: Boolean(row.has_virtual_tour),
    featured: Boolean(row.featured),
    status: row.status || 'Disponible',
    coordinates: row.coordinates || {
      lat: row.city === 'Yopal' ? 5.3377 : 4.1420,
      lng: row.city === 'Yopal' ? -72.3958 : -73.6266
    },
    description: row.description || '',
    highlights: Array.isArray(row.highlights) ? row.highlights : ['Excelente ubicación en los Llanos', 'Acceso directo a vías', 'Trámites transparentes'],
    climateDetails: row.climate_details || 'Clima cálido llanero con brisa fresca del llano.'
  };
}

function mapPropertyToRow(prop: Property): any {
  return {
    code: prop.code,
    title: prop.title,
    city: prop.city,
    department: prop.department,
    sector: prop.sector,
    type: prop.type,
    transaction: prop.transaction,
    price: prop.price,
    price_formatted: prop.priceFormatted || `$ ${Number(prop.price).toLocaleString('es-CO')} COP`,
    area: prop.area,
    built_area: prop.builtArea || 0,
    bedrooms: prop.bedrooms || 0,
    bathrooms: prop.bathrooms || 0,
    garages: prop.garages || 0,
    topography: prop.topography,
    engineering_status: prop.engineeringStatus || 'Construcción Tradicional',
    legal_status: prop.legalStatus,
    soil_study_summary: prop.soilStudySummary,
    pot_zoning: prop.potZoning,
    images: prop.images,
    featured: prop.featured || false,
    status: prop.status || 'Disponible',
    description: prop.description,
    highlights: prop.highlights
  };
}

export async function fetchProperties(): Promise<Property[]> {
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('habitall_properties')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && data && data.length > 0) {
        const cloudProps = data.map(mapRowToProperty);
        const localCustom = getLocalProperties();
        const merged = [...cloudProps, ...localCustom];
        PROPERTIES_DATA.forEach(p => {
          if (!merged.some(cp => cp.code === p.code || cp.title === p.title)) {
            merged.push(p);
          }
        });
        return merged;
      }
    } catch (err) {
      console.warn('Error connecting to Supabase properties:', err);
    }
  }

  const localProps = getLocalProperties();
  const merged = [...localProps];
  PROPERTIES_DATA.forEach(p => {
    if (!merged.some(cp => cp.code === p.code || cp.title === p.title)) {
      merged.push(p);
    }
  });
  return merged;
}

function isUnauthorizedRlsError(err: { code?: string; status?: number; message?: string } | null | undefined): boolean {
  if (!err) return false;
  const msg = (err.message || '').toLowerCase();
  return (
    err.code === '42501' ||
    err.status === 401 ||
    err.status === 403 ||
    msg.includes('row-level security') ||
    msg.includes('permission denied') ||
    msg.includes('jwt')
  );
}

export async function saveProperty(
  property: Property
): Promise<{ success: boolean; data?: Property; unauthorized?: boolean; error?: string }> {
  if (!supabase) {
    return {
      success: false,
      error: 'El servicio de base de datos no está configurado.'
    };
  }

  try {
    const row = mapPropertyToRow(property);
    const payload: any = property.id && !property.id.startsWith('local-') ? { id: property.id, ...row } : row;

    const { data, error } = await (supabase.from('habitall_properties') as any)
      .upsert(payload)
      .select()
      .single();

    if (error || !data) {
      const unauthorized = isUnauthorizedRlsError(error);
      return {
        success: false,
        unauthorized,
        error: unauthorized
          ? 'Sesión expirada o sin permisos de administrador.'
          : 'No fue posible guardar la propiedad en el servidor.'
      };
    }

    const saved = mapRowToProperty(data);
    saveLocalProperty(saved);
    return { success: true, data: saved };
  } catch (err: any) {
    const unauthorized = isUnauthorizedRlsError(err);
    return {
      success: false,
      unauthorized,
      error: unauthorized
        ? 'Sesión expirada o sin permisos de administrador.'
        : 'Error de conexión al guardar la propiedad.'
    };
  }
}

export async function deleteProperty(
  propertyId: string
): Promise<{ success: boolean; unauthorized?: boolean; error?: string }> {
  if (!supabase) {
    return {
      success: false,
      error: 'El servicio de base de datos no está configurado.'
    };
  }

  try {
    const { error } = await supabase.from('habitall_properties').delete().eq('id', propertyId);
    if (error) {
      const unauthorized = isUnauthorizedRlsError(error);
      return {
        success: false,
        unauthorized,
        error: unauthorized
          ? 'Sesión expirada o sin permisos de administrador.'
          : 'No fue posible eliminar la propiedad en el servidor.'
      };
    }
    deleteLocalProperty(propertyId);
    return { success: true };
  } catch (e: any) {
    const unauthorized = isUnauthorizedRlsError(e);
    return {
      success: false,
      unauthorized,
      error: unauthorized
        ? 'Sesión expirada o sin permisos de administrador.'
        : 'Error de conexión al eliminar la propiedad.'
    };
  }
}

// Quotes
export async function saveQuote(quote: QuoteRequest): Promise<{ success: boolean; quoteCode: string; error?: string }> {
  if (!supabase) {
    return {
      success: false,
      quoteCode: '',
      error: 'El servicio de cotizaciones no está disponible en este momento.'
    };
  }

  const quoteCode = `COT-HAB-${Date.now().toString().slice(-6)}`;
  const quoteData: any = {
    quote_code: quoteCode,
    full_name: quote.fullName,
    phone: quote.phone,
    email: quote.email,
    city: quote.city,
    sector: quote.sector,
    service_type: quote.serviceType,
    area_m2: quote.areaM2,
    finish_quality: quote.finishQuality,
    estimated_total_cop: quote.estimatedTotalCop,
    preferred_date: quote.preferredDate,
    notes: quote.notes,
    status: 'Pendiente'
  };

  try {
    const { error } = await (supabase.from('habitall_quotes') as any).insert([quoteData]);

    if (error) {
      return {
        success: false,
        quoteCode: '',
        error: 'No fue posible registrar la cotización en el servidor. Intenta nuevamente.'
      };
    }

    return { success: true, quoteCode };
  } catch {
    return {
      success: false,
      quoteCode: '',
      error: 'Error de conexión al enviar la cotización. Intenta nuevamente.'
    };
  }
}

export async function fetchQuotes(): Promise<QuoteRecord[]> {
  if (!supabase) return [];

  try {
    const { data } = await supabase
      .from('habitall_quotes')
      .select('*')
      .order('created_at', { ascending: false });

    if (data && data.length > 0) {
      return data.map((r: any) => ({
        id: r.id,
        quote_code: r.quote_code,
        fullName: r.full_name,
        phone: r.phone,
        email: r.email,
        city: r.city,
        sector: r.sector,
        serviceType: r.service_type,
        areaM2: r.area_m2,
        finishQuality: r.finish_quality,
        topography: 'Terreno Plano',
        estimatedTotalCop: r.estimated_total_cop,
        preferredDate: r.preferred_date,
        notes: r.notes,
        status: r.status,
        created_at: r.created_at
      }));
    }
  } catch (e) {
    console.warn('Error fetching quotes from Supabase:', e);
  }

  return [];
}

// Consignments (Quiero Vender / Alquilar mi Casa, Finca o Lote)
export async function saveConsignment(
  data: Omit<ConsignmentRequest, 'id' | 'consign_code' | 'created_at'>
): Promise<{ success: boolean; consignCode: string; error?: string }> {
  if (!supabase) {
    return {
      success: false,
      consignCode: '',
      error: 'El servicio de consignación no está disponible en este momento.'
    };
  }

  const consignCode = `CNS-HAB-${Date.now().toString().slice(-6)}`;

  try {
    const rowPayload: any = {
      consign_code: consignCode,
      owner_name: data.ownerName,
      phone: data.phone,
      email: data.email,
      operation_type: data.operationType,
      property_type: data.propertyType,
      city: data.city,
      sector: data.sector,
      expected_price: data.expectedPrice,
      area_m2: data.areaM2,
      built_area_m2: data.builtAreaM2,
      bedrooms: data.bedrooms,
      bathrooms: data.bathrooms,
      has_deed: data.hasDeed,
      engineering_status: data.engineeringStatus,
      description: data.description,
      images: data.images,
      status: 'Pendiente'
    };

    const { error } = await (supabase.from('habitall_consignments') as any).insert([rowPayload]);

    if (error) {
      return {
        success: false,
        consignCode: '',
        error: 'No fue posible registrar la solicitud en el servidor. Intenta nuevamente.'
      };
    }

    return { success: true, consignCode };
  } catch {
    return {
      success: false,
      consignCode: '',
      error: 'Error de conexión al enviar la solicitud. Intenta nuevamente.'
    };
  }
}

export async function fetchConsignments(): Promise<ConsignmentRequest[]> {
  if (!supabase) return [];

  try {
    const { data } = await supabase
      .from('habitall_consignments')
      .select('*')
      .order('created_at', { ascending: false });

    if (data && data.length > 0) {
      return data.map((r: any) => ({
        id: r.id,
        consign_code: r.consign_code,
        ownerName: r.owner_name || r.ownerName,
        phone: r.phone,
        email: r.email,
        operationType: r.operation_type || r.operationType || 'Venta',
        propertyType: r.property_type || r.propertyType || 'Casa Urbana',
        city: r.city,
        sector: r.sector,
        expectedPrice: Number(r.expected_price || r.expectedPrice || 0),
        areaM2: Number(r.area_m2 || r.areaM2 || 0),
        builtAreaM2: Number(r.built_area_m2 || r.builtAreaM2 || 0),
        bedrooms: r.bedrooms,
        bathrooms: r.bathrooms,
        hasDeed: Boolean(r.has_deed !== undefined ? r.has_deed : r.hasDeed),
        engineeringStatus: r.engineering_status || r.engineeringStatus || 'Construcción Tradicional',
        description: r.description,
        images: Array.isArray(r.images) ? r.images : [],
        status: r.status || 'Pendiente',
        created_at: r.created_at
      }));
    }
  } catch (e) {
    console.warn('Error fetching consignments:', e);
  }

  return [];
}

export async function deleteConsignment(id: string): Promise<boolean> {
  if (!supabase) return false;

  try {
    const { error } = await supabase.from('habitall_consignments').delete().eq('id', id);
    return !error;
  } catch (e) {
    console.warn('Error deleting consignment:', e);
    return false;
  }
}

// Local Storage Helpers
function getLocalProperties(): Property[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_PROPERTIES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveLocalProperty(prop: Property) {
  try {
    const list = getLocalProperties().filter(p => p.id !== prop.id && p.code !== prop.code);
    list.unshift(prop);
    localStorage.setItem(LOCAL_STORAGE_PROPERTIES_KEY, JSON.stringify(list));
  } catch (e) {
    console.error('Error saving local property:', e);
  }
}

function deleteLocalProperty(id: string) {
  try {
    const list = getLocalProperties().filter(p => p.id !== id);
    localStorage.setItem(LOCAL_STORAGE_PROPERTIES_KEY, JSON.stringify(list));
  } catch (e) {
    console.error('Error deleting local property:', e);
  }
}
