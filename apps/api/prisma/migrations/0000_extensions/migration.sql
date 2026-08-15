-- AgriHerd extensions bootstrap.
-- Enables PostGIS (GIS = Phase 7) and TimescaleDB (telemetry = Phase 9) WHEN THEY ARE
-- AVAILABLE on the server, and skips them gracefully otherwise. This lets the same
-- migration run on the full docker image (timescale/timescaledb-ha:pg16, which ships
-- both) and on a vanilla dev Postgres (e.g. the embedded-postgres binary) which ships
-- neither. citext + pg_trgm ship with standard Postgres contrib.

DO $$
BEGIN
  BEGIN
    CREATE EXTENSION IF NOT EXISTS "postgis";
  EXCEPTION WHEN OTHERS THEN
    RAISE NOTICE 'postgis not available on this server — skipping (GIS features require it).';
  END;

  BEGIN
    CREATE EXTENSION IF NOT EXISTS "timescaledb";
  EXCEPTION WHEN OTHERS THEN
    RAISE NOTICE 'timescaledb not available on this server — skipping (time-series features require it).';
  END;

  BEGIN
    CREATE EXTENSION IF NOT EXISTS "citext";
  EXCEPTION WHEN OTHERS THEN
    RAISE NOTICE 'citext not available on this server — skipping.';
  END;

  BEGIN
    CREATE EXTENSION IF NOT EXISTS "pg_trgm";
  EXCEPTION WHEN OTHERS THEN
    RAISE NOTICE 'pg_trgm not available on this server — skipping.';
  END;
END
$$;
