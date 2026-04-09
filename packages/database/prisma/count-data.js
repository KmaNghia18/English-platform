const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
async function main() {
  const [lessons, vocab, flashcards, quizzes] = await Promise.all([
    prisma.lesson.groupBy({ by: ['levelId'], _count: true, where: { isPublished: true } }),
    prisma.vocabulary.groupBy({ by: ['levelId'], _count: true, where: { isPublished: true } }),
    prisma.flashcard.count(),
    prisma.quiz.count({ where: { isPublished: true } }),
  ]);
  const levels = await prisma.level.findMany({ orderBy: { order: 'asc' } });
  const lmap = Object.fromEntries(levels.map(l => [l.id, l.code]));
  console.log('=== LESSONS per level ===');
  lessons.forEach(l => console.log(lmap[l.levelId], ':', l._count));
  const totalLessons = lessons.reduce((s, l) => s + l._count, 0);
  console.log('Total published lessons:', totalLessons);
  console.log('\n=== VOCAB per level ===');
  vocab.forEach(v => console.log(lmap[v.levelId], ':', v._count));
  const totalVocab = vocab.reduce((s, v) => s + v._count, 0);
  console.log('Total published vocab:', totalVocab);
  console.log('\nFlashcards:', flashcards, '| Published Quizzes:', quizzes);
}
main().catch(console.error).finally(() => prisma.$disconnect());
