-- =============================================
-- Migration: Add Student Active Flag
-- =============================================

ALTER TABLE public.user_profiles
ADD COLUMN IF NOT EXISTS is_active BOOLEAN NOT NULL DEFAULT true;

UPDATE public.user_profiles
SET is_active = true
WHERE is_active IS NULL;

CREATE INDEX IF NOT EXISTS idx_user_profiles_is_active
ON public.user_profiles USING btree (is_active) TABLESPACE pg_default;
