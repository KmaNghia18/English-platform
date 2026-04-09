const { PrismaClient } = require("@prisma/client");
const p = new PrismaClient();

p.lesson.findMany({ include: { level: true }, orderBy: [{ level: { code: "asc" } }, { order: "asc" }] })
  .then(ls => {
    ls.forEach(l => {
      let c = {};
      try { c = JSON.parse(l.content || "{}"); } catch {}
      const hasVocab = !!(c.vocabulary && c.vocabulary.length > 0);
      const hasGrammar = !!(c.grammar && c.grammar.length > 0);
      const status = (hasVocab || hasGrammar) ? "OK" : "MISSING";
      console.log(status + " [" + (l.level ? l.level.code : "?") + "] " + l.titleEn);
    });
    p.$disconnect();
  });
