/**
 * Postgres Reset script: Clears all data and generates 150 fresh audience codes.
 * Run with: node --env-file=.env.local scripts/reset-db.mjs
 */
import { Pool } from "@neondatabase/serverless";

if (!process.env.DATABASE_URL) {
  console.error("❌ DATABASE_URL is not set in environment.");
  process.exit(1);
}

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

async function main() {
  console.log("🗑️  Resetting database...");

  const client = await pool.connect();

  try {
    // Drop and recreate all tables
    await client.query(`
      DROP TABLE IF EXISTS votes CASCADE;
      DROP TABLE IF EXISTS rounds CASCADE;
      DROP TABLE IF EXISTS audience_codes CASCADE;
      DROP TABLE IF EXISTS founders CASCADE;

      CREATE TABLE founders (
        id            SERIAL PRIMARY KEY,
        name          VARCHAR(255) NOT NULL,
        photo_url     TEXT         NOT NULL DEFAULT '',
        bio           TEXT         NOT NULL DEFAULT '',
        is_impostor   INTEGER      NOT NULL DEFAULT 0,
        status        VARCHAR(50)  NOT NULL DEFAULT 'active'
                        CHECK (status IN ('active', 'ejected')),
        ejected_round INTEGER
      );

      CREATE TABLE audience_codes (
        code        VARCHAR(50) PRIMARY KEY,
        used        INTEGER     NOT NULL DEFAULT 0,
        created_at  TIMESTAMP   NOT NULL DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE rounds (
        id            SERIAL PRIMARY KEY,
        round_number  INTEGER     NOT NULL UNIQUE,
        status        VARCHAR(50) NOT NULL DEFAULT 'pending'
                        CHECK (status IN ('pending', 'voting_open', 'voting_closed', 'revealed')),
        started_at    TIMESTAMP,
        ended_at      TIMESTAMP
      );

      ALTER TABLE founders
        ADD CONSTRAINT fk_founders_rounds
        FOREIGN KEY (ejected_round) REFERENCES rounds(id);

      CREATE TABLE votes (
        id            SERIAL PRIMARY KEY,
        round_id      INTEGER     NOT NULL,
        audience_code VARCHAR(50) NOT NULL,
        founder_id    INTEGER     NOT NULL,
        created_at    TIMESTAMP   NOT NULL DEFAULT CURRENT_TIMESTAMP,
        UNIQUE (round_id, audience_code),
        FOREIGN KEY (round_id)      REFERENCES rounds(id),
        FOREIGN KEY (audience_code) REFERENCES audience_codes(code),
        FOREIGN KEY (founder_id)    REFERENCES founders(id)
      );

      CREATE INDEX idx_votes_round    ON votes(round_id);
      CREATE INDEX idx_votes_founder  ON votes(founder_id);
      CREATE INDEX idx_founders_status ON founders(status);
    `);

    console.log("✅ Schema recreated.");

    // Generate 150 codes (FA-0001 to FA-0150)
    for (let i = 1; i <= 150; i++) {
      const code = `FA-${String(i).padStart(4, "0")}`;
      await client.query("INSERT INTO audience_codes (code) VALUES ($1)", [code]);
    }

    console.log("✅ Generated 150 audience codes (FA-0001 → FA-0150).");

    // Verify
    const { rows } = await client.query("SELECT COUNT(*) as count FROM audience_codes");
    console.log(`   Verified: ${rows[0].count} codes in database.`);

  } catch (err) {
    console.error("❌ Error resetting db:", err);
  } finally {
    client.release();
    await pool.end();
  }
}

main();
