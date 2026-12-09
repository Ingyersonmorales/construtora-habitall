# Evidencia de Configuración RLS y Edge Function `submit-lead` — HABITALL

- **Fecha de verificación:** 2026-12-09 (UTC-5)
- **Proyecto Supabase:** `Habitall` (`jlhupvsbbuepistuinfx`)
- **Edge Function desplegada:** `submit-lead` (`Verify JWT with legacy secret`: OFF; validado con Cloudflare Turnstile + rate limit por IP + `service_role` server-side)
- **Secretos configurados en Supabase Edge Functions:** `TURNSTILE_SECRET_KEY`, `ALLOWED_ORIGIN` (`http://localhost:3000` en desarrollo; actualizar al dominio real antes de publicar)
- **Autenticación Supabase Auth:**
  - `Allow new users to sign up`: **Desactivado**
  - Usuario administrador configurado con `raw_app_meta_data`: `{"role": "admin", "provider": "email", "providers": ["email"]}`

---

## 1. Salida verificada de `pg_policies` (`schema = 'public'`)

Consulta ejecutada en el SQL Editor de Supabase:
```sql
SELECT tablename, policyname, cmd, roles
FROM pg_policies
WHERE schemaname = 'public'
ORDER BY tablename, policyname;
```

Resultado (`10 rows`, cero políticas de `INSERT` anónimo en `habitall_quotes` y `habitall_consignments`):

| tablename | policyname | cmd | roles |
|---|---|---|---|
| `habitall_consignments` | `habitall_consignments_admin_delete` | `DELETE` | `{authenticated}` |
| `habitall_consignments` | `habitall_consignments_admin_select` | `SELECT` | `{authenticated}` |
| `habitall_consignments` | `habitall_consignments_admin_update` | `UPDATE` | `{authenticated}` |
| `habitall_properties` | `habitall_properties_admin_delete` | `DELETE` | `{authenticated}` |
| `habitall_properties` | `habitall_properties_admin_insert` | `INSERT` | `{authenticated}` |
| `habitall_properties` | `habitall_properties_admin_update` | `UPDATE` | `{authenticated}` |
| `habitall_properties` | `habitall_properties_public_select` | `SELECT` | `{anon,authenticated}` |
| `habitall_quotes` | `habitall_quotes_admin_delete` | `DELETE` | `{authenticated}` |
| `habitall_quotes` | `habitall_quotes_admin_select` | `SELECT` | `{authenticated}` |
| `habitall_quotes` | `habitall_quotes_admin_update` | `UPDATE` | `{authenticated}` |

---

## 2. Pruebas negativas y de control de abuso (en vivo contra Supabase)

### A. Rechazo de `INSERT` directo vía REST con clave pública (`anon`/`publishable`)
- `POST /rest/v1/habitall_quotes` con payload válido:
  - **Resultado:** `HTTP 401`
  - **Respuesta:** `{"code":"42501","details":null,"hint":null,"message":"new row violates row-level security policy for table \"habitall_quotes\""}`
- `POST /rest/v1/habitall_consignments` con payload válido:
  - **Resultado:** `HTTP 401`
  - **Respuesta:** `{"code":"42501","details":null,"hint":null,"message":"new row violates row-level security policy for table \"habitall_consignments\""}`

### B. Rechazo de lectura anónima de PII vía REST
- `GET /rest/v1/habitall_quotes?select=*` (sin sesión admin):
  - **Resultado:** `HTTP 200`, cuerpo `[]` (`0` filas expuestas).
- `GET /rest/v1/habitall_consignments?select=*` (sin sesión admin):
  - **Resultado:** `HTTP 200`, cuerpo `[]` (`0` filas expuestas).

### C. Validación fail-closed de Cloudflare Turnstile y Rate Limiting en Edge Function `submit-lead`
- `POST /functions/v1/submit-lead` con token Turnstile inválido (`Origin: http://localhost:3000`):
  - Solicitudes 1 a 5: **`HTTP 403`** — `{"success":false,"error":"Verificación anti-bot inválida o expirada."}`
  - Solicitud 6 consecutiva desde la misma IP: **`HTTP 429`** con cabecera **`Retry-After: 58`** — `{"success":false,"error":"Demasiadas solicitudes. Intenta nuevamente en 58 segundos."}`

---

## 3. Pendiente al momento de publicar en dominio real
- Agregar el dominio de producción en **Cloudflare Turnstile → Hostname Management** (junto a `localhost`).
- Actualizar el secreto `ALLOWED_ORIGIN` en **Supabase Edge Functions → Secrets** al dominio de producción (`https://<tu-dominio>`).
- Configurar `VITE_TURNSTILE_SITE_KEY`, `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` en el hosting de producción (Vercel / Cloudflare Pages).
