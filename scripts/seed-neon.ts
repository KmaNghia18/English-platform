/**
 * Seed script for Neon/production PostgreSQL
 * Run: DATABASE_URL="..." npx tsx scripts/seed-neon.ts
 */
import { createHash, randomBytes } from "crypto";

const DATABASE_URL = process.env.DATABASE_URL;
if (!DATABASE_URL) {
  console.error("❌ DATABASE_URL không được set");
  process.exit(1);
}

async function main() {
  // Dynamic pg import to avoid bundling issues
  const { Client } = await import("pg");
  const client = new Client({ connectionString: DATABASE_URL, ssl: { rejectUnauthorized: false } });
  await client.connect();
  console.log("✅ Connected to Neon DB");

  // --- Seed levels ---
  const levels = [
    { id: "lv_a1", code: "A1", name: "Beginner", description: "Cơ bản nhất", color: "#10b981", xpRequired: 0 },
    { id: "lv_a2", code: "A2", name: "Elementary", description: "Sơ cấp", color: "#3b82f6", xpRequired: 500 },
    { id: "lv_b1", code: "B1", name: "Intermediate", description: "Trung cấp", color: "#8b5cf6", xpRequired: 1500 },
    { id: "lv_b2", code: "B2", name: "Upper Intermediate", description: "Trên trung cấp", color: "#f59e0b", xpRequired: 3000 },
    { id: "lv_c1", code: "C1", name: "Advanced", description: "Nâng cao", color: "#ef4444", xpRequired: 6000 },
    { id: "lv_c2", code: "C2", name: "Mastery", description: "Thành thạo", color: "#ec4899", xpRequired: 12000 },
  ];

  for (const lv of levels) {
    await client.query(`
      INSERT INTO levels (id, code, name, description, color, "xpRequired", "createdAt", "updatedAt")
      VALUES ($1, $2, $3, $4, $5, $6, NOW(), NOW())
      ON CONFLICT (id) DO NOTHING
    `, [lv.id, lv.code, lv.name, lv.description, lv.color, lv.xpRequired]);
  }
  console.log("✅ Seeded levels");

  // --- Seed sample lessons ---
  const lessons = [
    { id: "ls_01", title: "Greetings & Introductions", description: "Learn to say hello and introduce yourself", type: "VOCABULARY", levelId: "lv_a1", order: 1, xpReward: 15, duration: 15 },
    { id: "ls_02", title: "Numbers & Colors", description: "Essential numbers 1-100 and basic colors", type: "VOCABULARY", levelId: "lv_a1", order: 2, xpReward: 10, duration: 10 },
    { id: "ls_03", title: "Present Simple Tense", description: "How to describe daily routines", type: "GRAMMAR", levelId: "lv_a2", order: 1, xpReward: 20, duration: 20 },
    { id: "ls_04", title: "Business Vocabulary", description: "Essential words for the workplace", type: "VOCABULARY", levelId: "lv_b1", order: 1, xpReward: 25, duration: 20 },
    { id: "ls_05", title: "IELTS Reading Strategies", description: "Skimming, scanning and detail reading", type: "READING", levelId: "lv_b2", order: 1, xpReward: 30, duration: 30 },
  ];

  for (const ls of lessons) {
    await client.query(`
      INSERT INTO lessons (id, title, description, type, "levelId", "orderIndex", "xpReward", duration, "isPublished", "createdAt", "updatedAt")
      VALUES ($1, $2, $3, $4::\"LessonType\", $5, $6, $7, $8, true, NOW(), NOW())
      ON CONFLICT (id) DO NOTHING
    `, [ls.id, ls.title, ls.description, ls.type, ls.levelId, ls.order, ls.xpReward, ls.duration]);
  }
  console.log("✅ Seeded lessons");

  await client.end();
  console.log("🎉 Seed hoàn thành!");
}

main().catch((err) => {
  console.error("❌ Seed failed:", err.message);
  process.exit(1);
});
