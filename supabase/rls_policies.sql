-- HABITALL - Políticas Row Level Security (RLS) idempotentes para Supabase
-- Ejecutar en el SQL Editor de Supabase Dashboard.

-- 0. Crear tabla habitall_consignments si aún no existe
CREATE TABLE IF NOT EXISTS public.habitall_consignments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  consign_code text NOT NULL,
  owner_name text NOT NULL,
  phone text NOT NULL,
  email text,
  operation_type text NOT NULL,
  property_type text NOT NULL,
  city text NOT NULL,
  sector text NOT NULL,
  expected_price numeric NOT NULL DEFAULT 0,
  area_m2 numeric NOT NULL DEFAULT 0,
  built_area_m2 numeric,
  bedrooms integer,
  bathrooms integer,
  has_deed boolean NOT NULL DEFAULT false,
  engineering_status text,
  description text,
  images text[] DEFAULT '{}',
  status text NOT NULL DEFAULT 'Pendiente',
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 1. Habilitar RLS en todas las tablas públicas
ALTER TABLE IF EXISTS public.habitall_properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.habitall_quotes ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.habitall_consignments ENABLE ROW LEVEL SECURITY;

-- 1.1 Eliminar políticas antiguas permisivas si existen
DROP POLICY IF EXISTS "Gestion habitall_properties" ON public.habitall_properties;
DROP POLICY IF EXISTS "Lectura publica habitall_properties" ON public.habitall_properties;
DROP POLICY IF EXISTS "Insertar habitall_quotes" ON public.habitall_quotes;
DROP POLICY IF EXISTS "Lectura habitall_quotes" ON public.habitall_quotes;

-- ============================================================================
-- 2. Políticas para public.habitall_properties
--    - SELECT público (anon, authenticated)
--    - INSERT / UPDATE / DELETE solo para administradores (app_metadata.role = 'admin')
-- ============================================================================

DROP POLICY IF EXISTS "habitall_properties_public_select" ON public.habitall_properties;
CREATE POLICY "habitall_properties_public_select"
  ON public.habitall_properties
  FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "habitall_properties_admin_insert" ON public.habitall_properties;
CREATE POLICY "habitall_properties_admin_insert"
  ON public.habitall_properties
  FOR INSERT
  TO authenticated
  WITH CHECK ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

DROP POLICY IF EXISTS "habitall_properties_admin_update" ON public.habitall_properties;
CREATE POLICY "habitall_properties_admin_update"
  ON public.habitall_properties
  FOR UPDATE
  TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  WITH CHECK ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

DROP POLICY IF EXISTS "habitall_properties_admin_delete" ON public.habitall_properties;
CREATE POLICY "habitall_properties_admin_delete"
  ON public.habitall_properties
  FOR DELETE
  TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

-- ============================================================================
-- 3. Políticas para public.habitall_quotes
--    - INSERT permitido para formularios públicos (anon, authenticated)
--    - SELECT / UPDATE / DELETE solo para administradores (app_metadata.role = 'admin')
-- ============================================================================

DROP POLICY IF EXISTS "habitall_quotes_public_insert" ON public.habitall_quotes;
CREATE POLICY "habitall_quotes_public_insert"
  ON public.habitall_quotes
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "habitall_quotes_admin_select" ON public.habitall_quotes;
CREATE POLICY "habitall_quotes_admin_select"
  ON public.habitall_quotes
  FOR SELECT
  TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

DROP POLICY IF EXISTS "habitall_quotes_admin_update" ON public.habitall_quotes;
CREATE POLICY "habitall_quotes_admin_update"
  ON public.habitall_quotes
  FOR UPDATE
  TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  WITH CHECK ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

DROP POLICY IF EXISTS "habitall_quotes_admin_delete" ON public.habitall_quotes;
CREATE POLICY "habitall_quotes_admin_delete"
  ON public.habitall_quotes
  FOR DELETE
  TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

-- ============================================================================
-- 4. Políticas para public.habitall_consignments
--    - INSERT permitido para formularios públicos (anon, authenticated)
--    - SELECT / UPDATE / DELETE solo para administradores (app_metadata.role = 'admin')
-- ============================================================================

DROP POLICY IF EXISTS "habitall_consignments_public_insert" ON public.habitall_consignments;
CREATE POLICY "habitall_consignments_public_insert"
  ON public.habitall_consignments
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "habitall_consignments_admin_select" ON public.habitall_consignments;
CREATE POLICY "habitall_consignments_admin_select"
  ON public.habitall_consignments
  FOR SELECT
  TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

DROP POLICY IF EXISTS "habitall_consignments_admin_update" ON public.habitall_consignments;
CREATE POLICY "habitall_consignments_admin_update"
  ON public.habitall_consignments
  FOR UPDATE
  TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  WITH CHECK ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

DROP POLICY IF EXISTS "habitall_consignments_admin_delete" ON public.habitall_consignments;
CREATE POLICY "habitall_consignments_admin_delete"
  ON public.habitall_consignments
  FOR DELETE
  TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

-- ============================================================================
-- 5. Validación en servidor (CHECK constraints) para formularios públicos
-- ============================================================================

DO $$
BEGIN
  IF to_regclass('public.habitall_quotes') IS NOT NULL THEN
    BEGIN
      ALTER TABLE public.habitall_quotes
        ADD CONSTRAINT chk_habitall_quotes_lengths
        CHECK (
          char_length(full_name) BETWEEN 2 AND 120
          AND char_length(phone) BETWEEN 7 AND 25
          AND char_length(email) <= 160
          AND char_length(sector) <= 120
          AND coalesce(char_length(notes), 0) <= 1000
          AND area_m2 > 0
          AND estimated_total_cop >= 0
          AND full_name !~* '<script'
          AND coalesce(notes, '') !~* '<script'
        );
    EXCEPTION WHEN duplicate_object THEN NULL;
    END;
  END IF;

  IF to_regclass('public.habitall_consignments') IS NOT NULL THEN
    BEGIN
      ALTER TABLE public.habitall_consignments
        ADD CONSTRAINT chk_habitall_consignments_lengths
        CHECK (
          char_length(owner_name) BETWEEN 2 AND 120
          AND char_length(phone) BETWEEN 7 AND 25
          AND coalesce(char_length(email), 0) <= 160
          AND char_length(sector) BETWEEN 2 AND 120
          AND coalesce(char_length(description), 0) <= 2000
          AND area_m2 > 0
          AND expected_price >= 0
          AND owner_name !~* '<script'
          AND coalesce(description, '') !~* '<script'
        );
    EXCEPTION WHEN duplicate_object THEN NULL;
    END;
  END IF;
END $$;
