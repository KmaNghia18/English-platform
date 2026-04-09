const { PrismaClient } = require("@prisma/client");
const vocabA1 = require("./vocab-a1");
const vocabA2 = require("./vocab-a2");
const vocabB1 = require("./vocab-b1");
const vocabB2 = require("./vocab-b2");
const { C1: vocabC1, C2: vocabC2 } = require("./vocab-c1c2");

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting vocabulary expansion seed...");

  // Get existing levels
  const levels = await prisma.level.findMany();
  if (levels.length === 0) {
    console.error("No levels found! Run seed-big.js first.");
    process.exit(1);
  }
  const levelMap = Object.fromEntries(levels.map(l => [l.code, l.id]));
  console.log("Levels found:", Object.keys(levelMap).join(", "));

  const allVocab = [
    ...vocabA1.map(v => ({ ...v, level: "A1" })),
    ...vocabA2.map(v => ({ ...v, level: "A2" })),
    ...vocabB1.map(v => ({ ...v, level: "B1" })),
    ...vocabB2.map(v => ({ ...v, level: "B2" })),
    ...vocabC1.map(v => ({ ...v, level: "C1" })),
    ...vocabC2.map(v => ({ ...v, level: "C2" })),
  ];

  console.log(`Total vocab to insert: ${allVocab.length}`);

  let inserted = 0;
  let skipped = 0;

  for (const v of allVocab) {
    const levelId = levelMap[v.level];
    if (!levelId) { skipped++; continue; }

    const existing = await prisma.vocabulary.findFirst({ where: { word: v.w } });
    if (existing) { skipped++; continue; }

    await prisma.vocabulary.create({
      data: {
        word: v.w,
        phonetic: v.ph,
        partOfSpeech: v.pos,
        definitionEn: v.en,
        definitionVi: v.vi,
        exampleEn: v.ex_en,
        exampleVi: v.ex_vi,
        levelId,
        isPublished: true,
        tags: JSON.stringify([v.level.toLowerCase(), v.pos]),
      },
    });
    inserted++;
    if (inserted % 50 === 0) console.log(`  ✓ ${inserted} inserted...`);
  }

  console.log(`\n✅ Done! Inserted: ${inserted}, Skipped (already exists): ${skipped}`);

  // Show stats
  const counts = await prisma.vocabulary.groupBy({ by: ["levelId"], _count: { id: true } });
  const total = await prisma.vocabulary.count();
  console.log(`\n📊 Vocabulary Stats:`);
  for (const row of counts) {
    const lv = levels.find(l => l.id === row.levelId);
    console.log(`  ${lv?.code}: ${row._count.id} words`);
  }
  console.log(`  TOTAL: ${total} words`);
}

main()
  .catch(e => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
