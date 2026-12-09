// Supabase Edge Function: submit-lead
// Anti-bot (Cloudflare Turnstile), rate limiting y validación server-side
// para envíos a habitall_quotes y habitall_consignments.
//
// Variables de entorno requeridas en Supabase Edge Functions:
// - SUPABASE_URL
// - SUPABASE_SERVICE_ROLE_KEY
// - TURNSTILE_SECRET_KEY
// - ALLOWED_ORIGIN (opcional, ej. https://habitall.co)

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

type LeadType = 'quote' | 'consignment';

interface RateEntry {
  timestamps: number[];
}

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const rateStore = new Map<string, RateEntry>();

function buildCorsHeaders(origin: string | null, allowedOrigin?: string): Record<string, string> {
  const allowOrigin =
    allowedOrigin && origin === allowedOrigin
      ? allowedOrigin
      : allowedOrigin || '*';

  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Content-Type': 'application/json; charset=utf-8',
  };
}

function jsonResponse(body: unknown, status: number, headers: Record<string, string>): Response {
  return new Response(JSON.stringify(body), { status, headers });
}

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<[^>]*>?/gm, '')
    .replace(/javascript:/gi, '')
    .replace(/data:/gi, '')
    .replace(/vbscript:/gi, '')
    .replace(/on\w+\s*=/gi, '')
    .trim()
    .slice(0, maxLen);
}

function normalizeColombianPhone(phone: unknown): string | null {
  if (typeof phone !== 'string') return null;
  let digits = phone.replace(/\D/g, '');
  if (digits.startsWith('57') && digits.length === 12) {
    digits = digits.slice(2);
  }
  if (digits.length !== 10 || !digits.startsWith('3')) {
    return null;
  }
  return digits;
}

function isValidEmail(email: string): boolean {
  if (!email) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 120;
}

function isValidImageUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed || trimmed.length > 500) return false;
  if (trimmed.startsWith('/projects/')) {
    return !trimmed.includes('..') && !trimmed.startsWith('//');
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function checkIpRateLimit(ip: string): { allowed: boolean; retryAfterSeconds: number } {
  const now = Date.now();
  const entry = rateStore.get(ip) ?? { timestamps: [] };
  entry.timestamps = entry.timestamps.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);

  if (entry.timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = entry.timestamps[0];
    const retryAfterSeconds = Math.max(1, Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000));
    rateStore.set(ip, entry);
    return { allowed: false, retryAfterSeconds };
  }

  entry.timestamps.push(now);
  rateStore.set(ip, entry);

  // Evita crecimiento ilimitado en memoria
  if (rateStore.size > 2000) {
    for (const [key, val] of rateStore.entries()) {
      if (val.timestamps.every((ts) => now - ts >= RATE_LIMIT_WINDOW_MS)) {
        rateStore.delete(key);
      }
    }
  }

  return { allowed: true, retryAfterSeconds: 0 };
}

async function verifyTurnstile(token: string, remoteIp: string, secretKey: string): Promise<boolean> {
  const formData = new FormData();
  formData.append('secret', secretKey);
  formData.append('response', token);
  if (remoteIp && remoteIp !== 'unknown') {
    formData.append('remoteip', remoteIp);
  }

  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body: formData,
  });

  if (!res.ok) return false;
  const result = (await res.json()) as { success?: boolean };
  return Boolean(result?.success);
}

Deno.serve(async (req: Request) => {
  const origin = req.headers.get('origin');
  const allowedOrigin = Deno.env.get('ALLOWED_ORIGIN') ?? undefined;
  const corsHeaders = buildCorsHeaders(origin, allowedOrigin);

  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: corsHeaders });
  }

  if (req.method !== 'POST') {
    return jsonResponse({ success: false, error: 'Método no permitido.' }, 405, corsHeaders);
  }

  const clientIp =
    req.headers.get('cf-connecting-ip') ||
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    'unknown';

  const rate = checkIpRateLimit(clientIp);
  if (!rate.allowed) {
    return jsonResponse(
      {
        success: false,
        error: `Demasiadas solicitudes. Intenta nuevamente en ${rate.retryAfterSeconds} segundos.`,
      },
      429,
      { ...corsHeaders, 'Retry-After': String(rate.retryAfterSeconds) }
    );
  }

  let payload: Record<string, unknown>;
  try {
    payload = (await req.json()) as Record<string, unknown>;
  } catch {
    return jsonResponse({ success: false, error: 'Cuerpo JSON inválido.' }, 400, corsHeaders);
  }

  // Honeypot check
  if (typeof payload.honeypot === 'string' && payload.honeypot.trim().length > 0) {
    return jsonResponse({ success: false, error: 'Solicitud rechazada.' }, 400, corsHeaders);
  }

  // Turnstile verification
  const turnstileSecret = Deno.env.get('TURNSTILE_SECRET_KEY');
  const turnstileToken = typeof payload.turnstileToken === 'string' ? payload.turnstileToken.trim() : '';

  if (!turnstileSecret) {
    return jsonResponse(
      { success: false, error: 'Configuración anti-bot incompleta en el servidor.' },
      500,
      corsHeaders
    );
  }

  if (!turnstileToken) {
    return jsonResponse(
      { success: false, error: 'Verificación anti-bot requerida.' },
      400,
      corsHeaders
    );
  }

  const isHuman = await verifyTurnstile(turnstileToken, clientIp, turnstileSecret);
  if (!isHuman) {
    return jsonResponse(
      { success: false, error: 'Verificación anti-bot inválida o expirada.' },
      403,
      corsHeaders
    );
  }

  // Consentimiento Ley 1581 de 2012 obligatorio
  if (payload.acceptedDataPolicy !== true) {
    return jsonResponse(
      { success: false, error: 'Se requiere autorización de tratamiento de datos personales (Ley 1581 de 2012).' },
      400,
      corsHeaders
    );
  }

  const leadType = payload.leadType as LeadType;
  if (leadType !== 'quote' && leadType !== 'consignment') {
    return jsonResponse({ success: false, error: 'Tipo de solicitud no válido.' }, 400, corsHeaders);
  }

  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (!supabaseUrl || !serviceRoleKey) {
    return jsonResponse(
      { success: false, error: 'Configuración de base de datos incompleta en el servidor.' },
      500,
      corsHeaders
    );
  }

  const supabaseAdmin = createClient(supabaseUrl, serviceRoleKey);

  if (leadType === 'quote') {
    const fullName = sanitizeText(payload.fullName, 120);
    const phone = normalizeColombianPhone(payload.phone);
    const email = sanitizeText(payload.email, 120);
    const city = sanitizeText(payload.city, 60);
    const sector = sanitizeText(payload.sector, 120) || 'Sector Llanos';
    const serviceType = sanitizeText(payload.serviceType, 60);
    const finishQuality = sanitizeText(payload.finishQuality, 80);
    const preferredDate = sanitizeText(payload.preferredDate, 30);
    const notes = sanitizeText(payload.notes, 500);
    const areaM2 = Number(payload.areaM2);
    const estimatedTotalCop = Number(payload.estimatedTotalCop);

    if (!fullName || !phone || !city || !serviceType || !isValidEmail(email)) {
      return jsonResponse({ success: false, error: 'Datos de cotización inválidos o incompletos.' }, 400, corsHeaders);
    }
    if (!Number.isFinite(areaM2) || areaM2 <= 0 || areaM2 > 1_000_000) {
      return jsonResponse({ success: false, error: 'Área en m² fuera de rango.' }, 400, corsHeaders);
    }
    if (!Number.isFinite(estimatedTotalCop) || estimatedTotalCop < 0) {
      return jsonResponse({ success: false, error: 'Valor estimado inválido.' }, 400, corsHeaders);
    }

    const quoteCode = `COT-HAB-${Date.now().toString().slice(-6)}`;
    const { error } = await supabaseAdmin.from('habitall_quotes').insert([
      {
        quote_code: quoteCode,
        full_name: fullName,
        phone,
        email: email || null,
        city,
        sector,
        service_type: serviceType,
        area_m2: areaM2,
        finish_quality: finishQuality || 'Estándar',
        estimated_total_cop: estimatedTotalCop,
        preferred_date: preferredDate || null,
        notes: notes || null,
        status: 'Pendiente',
      },
    ]);

    if (error) {
      return jsonResponse({ success: false, error: 'No fue posible registrar la cotización.' }, 500, corsHeaders);
    }

    return jsonResponse({ success: true, quoteCode }, 201, corsHeaders);
  }

  // leadType === 'consignment'
  const ownerName = sanitizeText(payload.ownerName, 120);
  const phone = normalizeColombianPhone(payload.phone);
  const email = sanitizeText(payload.email, 120);
  const operationType = payload.operationType === 'Alquiler' ? 'Alquiler' : 'Venta';
  const propertyType = sanitizeText(payload.propertyType, 60);
  const city = sanitizeText(payload.city, 60);
  const sector = sanitizeText(payload.sector, 120) || 'Sector Llanos';
  const engineeringStatus = sanitizeText(payload.engineeringStatus, 80) || 'Construcción Tradicional';
  const description = sanitizeText(payload.description, 1500);
  const expectedPrice = Number(payload.expectedPrice);
  const areaM2 = Number(payload.areaM2);
  const builtAreaM2 = payload.builtAreaM2 !== undefined ? Number(payload.builtAreaM2) : null;
  const bedrooms = payload.bedrooms !== undefined ? Number(payload.bedrooms) : null;
  const bathrooms = payload.bathrooms !== undefined ? Number(payload.bathrooms) : null;
  const hasDeed = Boolean(payload.hasDeed);

  const rawImages = Array.isArray(payload.images) ? payload.images.slice(0, 10) : [];
  const images = rawImages
    .filter((img): img is string => typeof img === 'string')
    .map((img) => img.trim())
    .filter(isValidImageUrl);

  if (!ownerName || !phone || !propertyType || !city || !isValidEmail(email)) {
    return jsonResponse({ success: false, error: 'Datos de consignación inválidos o incompletos.' }, 400, corsHeaders);
  }
  if (!Number.isFinite(expectedPrice) || expectedPrice <= 0 || !Number.isFinite(areaM2) || areaM2 <= 0) {
    return jsonResponse({ success: false, error: 'Precio o área fuera de rango.' }, 400, corsHeaders);
  }

  const consignCode = `CNS-HAB-${Date.now().toString().slice(-6)}`;
  const { error } = await supabaseAdmin.from('habitall_consignments').insert([
    {
      consign_code: consignCode,
      owner_name: ownerName,
      phone,
      email: email || null,
      operation_type: operationType,
      property_type: propertyType,
      city,
      sector,
      expected_price: expectedPrice,
      area_m2: areaM2,
      built_area_m2: builtAreaM2 && Number.isFinite(builtAreaM2) ? builtAreaM2 : null,
      bedrooms: bedrooms && Number.isFinite(bedrooms) ? bedrooms : null,
      bathrooms: bathrooms && Number.isFinite(bathrooms) ? bathrooms : null,
      has_deed: hasDeed,
      engineering_status: engineeringStatus,
      description: description || null,
      images,
      status: 'Pendiente',
    },
  ]);

  if (error) {
    return jsonResponse({ success: false, error: 'No fue posible registrar la consignación.' }, 500, corsHeaders);
  }

  return jsonResponse({ success: true, consignCode }, 201, corsHeaders);
});
