# INSTRUCCIÓN PARA ANTIGRAVITY — Integrar Edge Function `submit-lead` + alinear Cotizador a la paleta

> Pegar tal cual en Antigravity. Ejecutar en este orden (el paso 3 va al final a propósito):
> primero conectar, probar, y solo después cerrar el INSERT anónimo.

---

## Contexto (no reescribir desde cero)

Ya existe `supabase/functions/submit-lead/index.ts` con verificación Turnstile (fail-closed), rate limiting por IP, honeypot en servidor, consentimiento Ley 1581 obligatorio, validación/sanitización completa y `service_role` solo por variable de entorno. **El problema:** el frontend nunca la llama (cero referencias en `src/`); `src/lib/supabase.ts` sigue insertando directo con la anon key (líneas ~256 quotes y ~348 consignments) y RLS permite INSERT anónimo con `WITH CHECK (true)`. Hay que integrar la función y cerrar el camino directo.

## 1. Frontend: widget Turnstile + llamada a la Edge Function

1. Agregar el widget de Cloudflare Turnstile en `src/components/CostCalculator.tsx` y en `src/components/ConsignmentModal.tsx`:
   - Site key pública desde `import.meta.env.VITE_TURNSTILE_SITE_KEY` (nunca el secreto en frontend).
   - Capturar el token en estado; el botón de envío se bloquea sin token válido.
   - El token es de un solo uso: pedir uno nuevo en cada intento y reiniciar el widget tras cada envío (éxito o error) y al expirar.
   - Documentar `VITE_TURNSTILE_SITE_KEY` en `.env.example` (sin valor real).
2. En `src/lib/supabase.ts`, reemplazar los inserts directos de `saveQuote` y `saveConsignment` por `supabase.functions.invoke('submit-lead', { body: {...} })`:
   - Cotización (`leadType: 'quote'`): `fullName, phone, email, city, sector, serviceType, areaM2, finishQuality, estimatedTotalCop, preferredDate, notes` + `turnstileToken`, `acceptedDataPolicy: true`, `honeypot`.
   - Consignación (`leadType: 'consignment'`): `ownerName, phone, email, operationType, propertyType, city, sector, expectedPrice, areaM2, builtAreaM2, bedrooms, bathrooms, hasDeed, engineeringStatus, description, images` + `turnstileToken`, `acceptedDataPolicy: true`, `honeypot`.
   - Mapear la respuesta (`quoteCode` / `consignCode`) a los estados de éxito existentes y mostrar los mensajes de error de la función (400/403/429) en la UI, sin detalles técnicos internos.
   - Mantener las validaciones actuales del cliente solo como ayuda de UX; la autoridad es el servidor.
3. NO dejar ningún `.from('habitall_quotes').insert(...)` ni `.from('habitall_consignments').insert(...)` en `src/`.

## 2. Despliegue de la función y secretos (Supabase)

1. Desplegar: `supabase functions deploy submit-lead`.
2. Secretos en Supabase (Edge Functions): `TURNSTILE_SECRET_KEY` (obligatorio), `ALLOWED_ORIGIN=https://<dominio-de-produccion>` (evitar el fallback CORS `*`), `SUPABASE_URL` y `SUPABASE_SERVICE_ROLE_KEY` según corresponda al entorno. El secreto de Turnstile y la `service_role` NUNCA en el frontend, ni en el repo, ni en `VITE_`.
3. En el hosting (Vercel) configurar `VITE_TURNSTILE_SITE_KEY`. La site key de Turnstile debe permitir el dominio de producción (y `localhost` solo para pruebas).

## 3. CSP: permitir Turnstile

Agregar `https://challenges.cloudflare.com` a los headers de producción en `vercel.json` **y** `public/_headers` (hoy `script-src 'self'` bloquearía el widget):
- `script-src`: agregar `https://challenges.cloudflare.com`
- `frame-src https://challenges.cloudflare.com`
- `connect-src`: agregar `https://challenges.cloudflare.com`

## 4. Probar ANTES de cerrar el INSERT anónimo

1. En local (con site key/secret de prueba de Turnstile): enviar 1 cotización y 1 consignación reales de prueba → deben llegar a la BD con código `COT-HAB-…` / `CNS-HAB-…`.
2. Enviar sin token → la función responde 403 y la UI muestra el mensaje.
3. Enviar 6 veces seguidas → la función responde 429 con `Retry-After`.

## 5. Cerrar el camino directo en RLS (después de probar el paso 4)

En `supabase/rls_policies.sql`:
1. Eliminar las políticas `habitall_quotes_public_insert` y `habitall_consignments_public_insert` (que hoy hacen `WITH CHECK (true)` para `anon`). Dejar `DROP POLICY IF EXISTS` para limpiarlas en bases existentes y una nota: "INSERT solo vía Edge Function `submit-lead` con `service_role` (bypassa RLS solo en servidor)".
2. NO tocar: RLS habilitado, `properties` (SELECT público + escritura solo admin) ni las políticas admin de SELECT/UPDATE/DELETE en quotes/consignments.
3. Ejecutar el SQL completo en el SQL Editor de Supabase.
4. Verificar post-cambio: (a) un INSERT directo con la anon key vía REST a `habitall_quotes`/`habitall_consignments` debe ser rechazado (403); (b) un SELECT anónimo de esas tablas debe seguir negado; (c) los formularios web siguen funcionando (vía función).
5. Guardar la evidencia en `supabase/RLS-EVIDENCIA.md`: salida de la consulta a `pg_policies` (schemaname, tablename, policyname, roles, cmd) y el resultado de las pruebas (a)–(c) con fecha.

## 6. Alinear el Cotizador a la paleta editorial

1. En `src/components/CostCalculator.tsx` (sección `#cotizador`): reemplazar `bg-slate-900 ... bg-blueprint` por `bg-[#141715]` y quitar la clase `bg-blueprint`. Verificar contraste de inputs/botones sobre ese fondo y títulos en serif editorial con acentos bronce `#9C794D`/`#E5C9A3`, consistente con el resto de la web.
2. Si tras el cambio `.bg-blueprint` y `.bg-blueprint-light` en `src/index.css` quedan sin uso en todo `src/` (buscar antes), eliminar esas definiciones.
3. No tocar el checkbox de Ley 1581 ya implementado ni ningún otro diseño.

## 7. Verificación final (reportar resultados exactos)

1. `npm.cmd audit` → 0 vulnerabilidades.
2. `npm.cmd run lint` (`tsc --noEmit`) → 0 errores.
3. `npm.cmd run build` → OK; `dist/` sin sourcemaps y con `_headers`.
4. Grep en `src/`: cero `.insert(` directos a quotes/consignments; cero `service_role`; cero `dangerouslySetInnerHTML`.
5. Recargar `http://localhost:3000`: photografías de Cotizador (fondo nuevo) y de un envío de prueba exitoso.
6. Entregar: lista de archivos modificados, comandos con su salida, evidencia RLS guardada y cualquier secreto/variable que falte configurar manualmente.

## Restricciones

- No exponer secretos en frontend ni commitear `.env` reales.
- No cambiar el diseño fuera del Cotizador (paso 6) ni los textos legales existentes.
- Si Turnstile o el despliegue de la función no pueden completarse en este entorno, dejar el código integrado y reportar EXPLÍCITAMENTE qué falta (secretos/dominio), sin afirmar que el canal directo quedó cerrado.
