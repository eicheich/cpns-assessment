-- LolosASN Database Schema, Seed Data, and Row Level Security Policies
-- Run this SQL in your Supabase SQL Editor (Project -> SQL Editor -> New Query)

-- Enable UUID generation extension if not already enabled
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================================
-- 1. TABLES
-- ============================================================================

-- Packages table: commercial tryout packages
CREATE TABLE IF NOT EXISTS public.packages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  price INTEGER NOT NULL CHECK (price >= 0),
  tryout_count INTEGER NOT NULL CHECK (tryout_count > 0),
  access_days INTEGER NOT NULL CHECK (access_days > 0),
  features JSONB NOT NULL DEFAULT '{}'::jsonb,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Assessments table: anonymous AI study planner submissions & outputs
CREATE TABLE IF NOT EXISTS public.assessments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  experience TEXT NOT NULL,
  learning_priority TEXT NOT NULL,
  daily_study_minutes INTEGER NOT NULL CHECK (daily_study_minutes > 0),
  preparation_period TEXT NOT NULL,
  budget INTEGER NOT NULL CHECK (budget >= 0),
  diagnostic_scores JSONB NULL,
  recommended_package_id UUID NULL REFERENCES public.packages(id) ON DELETE SET NULL,
  ai_result JSONB NOT NULL,
  generation_method TEXT NOT NULL CHECK (generation_method IN ('ai', 'fallback')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Orders table: purchase-intent records (no real payment processed)
CREATE TABLE IF NOT EXISTS public.orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  package_id UUID NOT NULL REFERENCES public.packages(id) ON DELETE RESTRICT,
  assessment_id UUID NULL REFERENCES public.assessments(id) ON DELETE SET NULL,
  email TEXT NOT NULL,
  amount INTEGER NOT NULL CHECK (amount >= 0),
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Indexes for common queries
CREATE INDEX IF NOT EXISTS idx_packages_active_price ON public.packages (is_active, price);
CREATE INDEX IF NOT EXISTS idx_assessments_created_at ON public.assessments (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_orders_package_id ON public.orders (package_id);

-- ============================================================================
-- 2. ROW LEVEL SECURITY (RLS)
-- ============================================================================

ALTER TABLE public.packages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assessments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

-- Packages: Public users can read ONLY active packages
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
GRANT SELECT ON public.packages TO anon, authenticated;
GRANT ALL ON public.packages TO service_role;
GRANT ALL ON public.assessments TO service_role;
GRANT ALL ON public.orders TO service_role;

DROP POLICY IF EXISTS "Public can read active packages" ON public.packages;
CREATE POLICY "Public can read active packages"
  ON public.packages
  FOR SELECT
  TO anon, authenticated
  USING (is_active = true);

-- Assessments: No public SELECT, INSERT, UPDATE, or DELETE.
-- All assessment persistence goes through validated Next.js server endpoints using service_role.
DROP POLICY IF EXISTS "No public access to assessments" ON public.assessments;

-- Orders: No public SELECT, INSERT, UPDATE, or DELETE.
-- All order creation goes through validated Next.js server endpoints using service_role.
DROP POLICY IF EXISTS "No public access to orders" ON public.orders;

-- ============================================================================
-- 3. SEED DATA
-- ============================================================================

INSERT INTO public.packages (slug, name, description, price, tryout_count, access_days, features, is_active)
VALUES
  (
    'basic',
    'Basic',
    'Paket awal yang terjangkau untuk mengenal pola soal CAT dan memulai evaluasi mandiri.',
    29000,
    3,
    14,
    '{
      "answer_explanations": true,
      "performance_analysis": "Basic",
      "targeted_practice": false,
      "highlights": [
        "3 paket tryout simulasi CAT",
        "Pembahasan jawaban lengkap",
        "Analisis performa dasar",
        "Masa akses 14 hari"
      ]
    }'::jsonb,
    true
  ),
  (
    'intensive',
    'Intensive',
    'Latihan terstruktur dengan analisis detail dan latihan terarah untuk persiapan lebih matang.',
    59000,
    8,
    30,
    '{
      "answer_explanations": true,
      "performance_analysis": "Detailed",
      "targeted_practice": true,
      "highlights": [
        "8 paket tryout simulasi CAT",
        "Pembahasan jawaban lengkap",
        "Analisis performa detail per subtes",
        "Latihan terarah TWK, TIU, TKP",
        "Masa akses 30 hari"
      ]
    }'::jsonb,
    true
  ),
  (
    'premium',
    'Premium',
    'Pendampingan latihan komprehensif dengan bank simulasi terbanyak dan durasi akses terpanjang.',
    99000,
    15,
    60,
    '{
      "answer_explanations": true,
      "performance_analysis": "Detailed",
      "targeted_practice": true,
      "highlights": [
        "15 paket tryout simulasi CAT",
        "Pembahasan jawaban lengkap",
        "Analisis performa detail per subtes",
        "Latihan terarah TWK, TIU, TKP",
        "Masa akses 60 hari"
      ]
    }'::jsonb,
    true
  )
ON CONFLICT (slug) DO UPDATE SET
  name = EXCLUDED.name,
  description = EXCLUDED.description,
  price = EXCLUDED.price,
  tryout_count = EXCLUDED.tryout_count,
  access_days = EXCLUDED.access_days,
  features = EXCLUDED.features,
  is_active = EXCLUDED.is_active;
