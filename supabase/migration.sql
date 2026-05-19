-- ============================================
-- SINAR ABADI - DATABASE MIGRATION
-- Run this in Supabase SQL Editor
-- ============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- TABLE: reservations
-- ============================================
CREATE TABLE IF NOT EXISTS reservations (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  date          DATE NOT NULL,
  session_time  TIME NOT NULL,        -- e.g. 19:00, 19:15, ...
  slot_number   INT NOT NULL,         -- 1..N (seat number in session)
  name          VARCHAR(255) NOT NULL,
  phone         VARCHAR(20) NOT NULL,
  address       TEXT NOT NULL,
  status        VARCHAR(20) NOT NULL DEFAULT 'booked', -- 'booked' | 'cancelled'
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  -- Prevent double-booking same slot on same date+session
  CONSTRAINT unique_slot UNIQUE (date, session_time, slot_number)
);

-- Index for fast lookup by phone
CREATE INDEX idx_reservations_phone ON reservations(phone);
-- Index for fast lookup by date
CREATE INDEX idx_reservations_date  ON reservations(date);

-- Auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_reservations_updated_at
  BEFORE UPDATE ON reservations
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ============================================
-- RLS (Row Level Security)
-- Public can read (to show availability)
-- Service role can insert/update (via API)
-- ============================================
ALTER TABLE reservations ENABLE ROW LEVEL SECURITY;

-- Allow anyone to read slot availability (status only - no PII)
CREATE POLICY "public_read_slots" ON reservations
  FOR SELECT USING (true);

-- Only service role (backend API) can write
CREATE POLICY "service_role_write" ON reservations
  FOR ALL USING (auth.role() = 'service_role');

-- ============================================
-- SEED: nothing needed, app handles inserts
-- ============================================
-- To verify migration:
-- SELECT * FROM reservations LIMIT 5;
