/**
 * Direct PostgreSQL seed using pg driver (bypasses Prisma engine issues on Windows)
 */
import { Client } from "pg";

const DB_URL = process.env.DATABASE_URL || "postgresql://postgres:postgres123@127.0.0.1:5432/english_platform";

const LEVELS = [
  { code: "A1", nameEn: "Beginner", nameVi: "Sơ cấp", order: 1, minXP: 0, color: "#22c55e", descEn: "Can understand and use very basic expressions.", descVi: "Có thể hiểu và sử dụng các cụm từ rất cơ bản." },
  { code: "A2", nameEn: "Elementary", nameVi: "Tiền trung cấp", order: 2, minXP: 500, color: "#10b981", descEn: "Can communicate in simple and routine tasks.", descVi: "Có thể giao tiếp trong các tình huống đơn giản." },
  { code: "B1", nameEn: "Intermediate", nameVi: "Trung cấp", order: 3, minXP: 1500, color: "#eab308", descEn: "Can understand the main points of standard input.", descVi: "Có thể hiểu các điểm chính của các tình huống phổ biến." },
  { code: "B2", nameEn: "Upper-Intermediate", nameVi: "Trung cao cấp", order: 4, minXP: 3000, color: "#f97316", descEn: "Can understand complex texts and interact fluently.", descVi: "Có thể hiểu văn bản phức tạp và giao tiếp lưu loát." },
  { code: "C1", nameEn: "Advanced", nameVi: "Cao cấp", order: 5, minXP: 6000, color: "#ef4444", descEn: "Can express ideas fluently and spontaneously.", descVi: "Có thể diễn đạt ý tưởng một cách trôi chảy và tự nhiên." },
  { code: "C2", nameEn: "Proficient", nameVi: "Thành thạo", order: 6, minXP: 10000, color: "#8b5cf6", descEn: "Can understand virtually everything heard or read.", descVi: "Có thể hiểu hầu hết mọi thứ nghe hoặc đọc được." },
];

const VOCAB_A1 = [
  ["hello", "/həˈloʊ/", "exclamation", "Used as a greeting", "Xin chào", "Hello! How are you?", "Xin chào! Bạn có khỏe không?"],
  ["goodbye", "/ˌɡʊdˈbaɪ/", "exclamation", "Used when leaving", "Tạm biệt", "Goodbye, see you tomorrow!", "Tạm biệt, hẹn gặp lại ngày mai!"],
  ["please", "/pliːz/", "adverb", "Used to make a request polite", "Làm ơn, xin vui lòng", "Can I have some water, please?", "Cho tôi xin ít nước được không?"],
  ["thank you", "/ˈθæŋk juː/", "phrase", "Expression of gratitude", "Cảm ơn bạn", "Thank you for your help!", "Cảm ơn bạn đã giúp đỡ!"],
  ["sorry", "/ˈsɒri/", "adjective", "Expressing apology", "Xin lỗi", "I'm sorry I'm late.", "Tôi xin lỗi vì đến muộn."],
  ["name", "/neɪm/", "noun", "A word by which someone is known", "Tên", "My name is John.", "Tên tôi là John."],
  ["family", "/ˈfæmɪli/", "noun", "Parents and children living together", "Gia đình", "I love my family.", "Tôi yêu gia đình mình."],
  ["house", "/haʊs/", "noun", "A building for people to live in", "Nhà", "We live in a big house.", "Chúng tôi sống trong một ngôi nhà lớn."],
  ["water", "/ˈwɔːtər/", "noun", "A clear liquid essential for life", "Nước", "I drink water every day.", "Tôi uống nước mỗi ngày."],
  ["food", "/fuːd/", "noun", "Things people eat to live", "Thức ăn", "This food is delicious!", "Thức ăn này thật ngon!"],
  ["school", "/skuːl/", "noun", "A place where children learn", "Trường học", "I go to school every day.", "Tôi đi học mỗi ngày."],
  ["book", "/bʊk/", "noun", "A set of printed pages bound together", "Sách", "I read this book yesterday.", "Tôi đọc cuốn sách này hôm qua."],
  ["friend", "/frend/", "noun", "A person you like and trust", "Bạn bè", "She is my best friend.", "Cô ấy là người bạn thân nhất của tôi."],
  ["work", "/wɜːrk/", "verb", "To do a job or task", "Làm việc", "I work at a hospital.", "Tôi làm việc ở bệnh viện."],
  ["eat", "/iːt/", "verb", "To put food in your mouth", "Ăn", "We eat dinner at 7pm.", "Chúng tôi ăn tối lúc 7 giờ."],
  ["drink", "/drɪŋk/", "verb", "To take liquid into your mouth", "Uống", "She drinks coffee in the morning.", "Cô ấy uống cà phê vào buổi sáng."],
  ["sleep", "/sliːp/", "verb", "To rest with your eyes closed", "Ngủ", "I sleep 8 hours a night.", "Tôi ngủ 8 tiếng mỗi đêm."],
  ["walk", "/wɔːk/", "verb", "To move on foot at a normal pace", "Đi bộ", "Let's walk to the park.", "Hãy đi bộ đến công viên."],
  ["big", "/bɪɡ/", "adjective", "Of large size or extent", "To lớn", "This is a big city.", "Đây là một thành phố lớn."],
  ["small", "/smɔːl/", "adjective", "Of limited size", "Nhỏ", "I have a small car.", "Tôi có một chiếc xe nhỏ."],
  ["good", "/ɡʊd/", "adjective", "Of high quality or value", "Tốt", "You did a good job!", "Bạn đã làm tốt lắm!"],
  ["happy", "/ˈhæpi/", "adjective", "Feeling pleasure and contentment", "Vui vẻ, hạnh phúc", "I am happy today.", "Hôm nay tôi rất vui."],
  ["hot", "/hɒt/", "adjective", "Having a high temperature", "Nóng", "The soup is very hot.", "Súp này rất nóng."],
  ["cold", "/koʊld/", "adjective", "Having a low temperature", "Lạnh", "It is cold outside today.", "Hôm nay trời lạnh bên ngoài."],
];

const VOCAB_B1 = [
  ["accomplish", "/əˈkɒmplɪʃ/", "verb", "To succeed in doing something difficult", "Hoàn thành, đạt được", "She accomplished all her goals.", "Cô ấy đã đạt được tất cả mục tiêu."],
  ["commute", "/kəˈmjuːt/", "verb", "To travel regularly between home and work", "Đi lại (nhà-nơi làm)", "He commutes two hours daily.", "Anh ấy đi lại 2 tiếng mỗi ngày."],
  ["diligent", "/ˈdɪlɪdʒənt/", "adjective", "Showing care and effort in work", "Chăm chỉ, cần cù", "A diligent student always reviews notes.", "Học sinh chăm chỉ luôn ôn bài."],
  ["hesitate", "/ˈhezɪteɪt/", "verb", "To pause before doing something", "Do dự, ngập ngừng", "Don't hesitate to ask for help.", "Đừng ngần ngại xin giúp đỡ."],
  ["grateful", "/ˈɡreɪtfʊl/", "adjective", "Feeling thankful for benefits received", "Biết ơn", "I'm grateful for your support.", "Tôi biết ơn sự hỗ trợ của bạn."],
  ["challenge", "/ˈtʃælɪndʒ/", "noun", "Something difficult that requires effort", "Thách thức", "Learning a language is a challenge.", "Học ngôn ngữ là một thách thức."],
  ["significant", "/sɪɡˈnɪfɪkənt/", "adjective", "Important or large enough to be noticed", "Đáng kể, quan trọng", "There was a significant improvement.", "Có sự cải thiện đáng kể."],
  ["perspective", "/pərˈspektɪv/", "noun", "A particular way of viewing things", "Quan điểm, góc nhìn", "Try to see it from my perspective.", "Hãy thử nhìn theo quan điểm của tôi."],
  ["encourage", "/ɪnˈkɜːrɪdʒ/", "verb", "To give support or hope to someone", "Khích lệ, động viên", "Her teacher encouraged her to try.", "Giáo viên khích lệ cô ấy thử thêm."],
  ["schedule", "/ˈskedʒuːl/", "noun", "A plan that lists when things will happen", "Lịch trình", "I have a busy schedule this week.", "Tôi có lịch bận cả tuần này."],
  ["responsibility", "/rɪˌspɒnsɪˈbɪlɪti/", "noun", "A duty to deal with something", "Trách nhiệm", "It is your responsibility.", "Đó là trách nhiệm của bạn."],
  ["efficient", "/ɪˈfɪʃənt/", "adjective", "Achieving results without wasting resources", "Hiệu quả", "She is a very efficient worker.", "Cô ấy là người làm việc rất hiệu quả."],
  ["convenient", "/kənˈviːniənt/", "adjective", "Fitting in well with needs or plans", "Tiện lợi", "Is 3pm convenient for you?", "3 giờ chiều có tiện cho bạn không?"],
  ["achieve", "/əˈtʃiːv/", "verb", "To successfully reach a goal", "Đạt được", "You can achieve anything you want.", "Bạn có thể đạt được bất kỳ điều gì."],
  ["opportunity", "/ˌɒpəˈtjuːnɪti/", "noun", "A set of circumstances making it possible", "Cơ hội", "This is a great opportunity.", "Đây là một cơ hội tuyệt vời."],
];

const VOCAB_B2 = [
  ["ambiguous", "/æmˈbɪɡjuəs/", "adjective", "Open to more than one interpretation", "Mơ hồ, không rõ ràng", "The contract wording was ambiguous.", "Từ ngữ trong hợp đồng rất mơ hồ."],
  ["eloquent", "/ˈeləkwənt/", "adjective", "Fluent and persuasive in speech", "Hùng hồn, lưu loát", "She gave an eloquent speech.", "Cô ấy có bài phát biểu hùng hồn."],
  ["pragmatic", "/præɡˈmætɪk/", "adjective", "Dealing with things practically", "Thực dụng, thực tiễn", "We need a pragmatic approach.", "Chúng ta cần một cách tiếp cận thực tiễn."],
  ["momentum", "/məˈmentəm/", "noun", "Force or speed of movement", "Đà, động lực", "The project gained momentum.", "Dự án đã có đà phát triển."],
  ["controversial", "/ˌkɒntrəˈvɜːʃəl/", "adjective", "Causing public disagreement", "Gây tranh cãi", "It was a controversial decision.", "Đó là một quyết định gây tranh cãi."],
  ["dedicate", "/ˈdedɪkeɪt/", "verb", "To devote time or effort to something", "Cống hiến, dành tặng", "She dedicated her life to teaching.", "Cô ấy cống hiến cả đời cho việc dạy học."],
  ["anticipate", "/ænˈtɪsɪpeɪt/", "verb", "To expect or predict something", "Dự đoán, tiên liệu", "We anticipate strong growth.", "Chúng tôi dự đoán sự tăng trưởng mạnh."],
  ["inevitable", "/ɪnˈevɪtəbl/", "adjective", "Impossible to avoid or prevent", "Không thể tránh khỏi", "Change is inevitable.", "Sự thay đổi là không thể tránh khỏi."],
  ["mutual", "/ˈmjuːtʃuəl/", "adjective", "Shared by two or more people", "Lẫn nhau, tương hỗ", "Mutual respect is important.", "Sự tôn trọng lẫn nhau rất quan trọng."],
  ["coherent", "/kəʊˈhɪərənt/", "adjective", "Logical and well-structured", "Mạch lạc, nhất quán", "Please give a coherent explanation.", "Hãy đưa ra giải thích mạch lạc."],
];

async function seed() {
  const client = new Client({ connectionString: DB_URL });
  await client.connect();
  console.log("✅ Connected to PostgreSQL");

  // -- Helpers --
  const cuid = () => Math.random().toString(36).slice(2) + Date.now().toString(36);
  const now = new Date().toISOString();

  // -- Levels --
  for (const lvl of LEVELS) {
    await client.query(`
      INSERT INTO levels (id, code, "nameEn", "nameVi", "descriptionEn", "descriptionVi", "order", "minXP", color)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
      ON CONFLICT (code) DO UPDATE SET "nameEn"=$3, "nameVi"=$4, color=$9
    `, [cuid(), lvl.code, lvl.nameEn, lvl.nameVi, lvl.descEn, lvl.descVi, lvl.order, lvl.minXP, lvl.color]);
  }
  console.log("✅ Seeded 6 CEFR levels");

  // -- Fetch level IDs --
  const { rows: levelRows } = await client.query(`SELECT id, code FROM levels`);
  const getLevelId = (code: string) => levelRows.find((r: any) => r.code === code)?.id;

  // -- Vocabulary --
  const seedVocab = async (words: string[][], levelCode: string) => {
    const levelId = getLevelId(levelCode);
    if (!levelId) return;
    for (const [word, phonetic, pos, defEn, defVi, exEn, exVi] of words) {
      await client.query(`
        INSERT INTO vocabularies (id, "levelId", word, phonetic, "partOfSpeech", "definitionEn", "definitionVi", "exampleEn", "exampleVi", tags, "isPublished", "createdAt", "updatedAt")
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, '{}', true, $10, $10)
        ON CONFLICT (word, "levelId") DO NOTHING
      `, [cuid(), levelId, word, phonetic, pos, defEn, defVi, exEn, exVi, now]);
    }
    console.log(`✅ Seeded ${words.length} ${levelCode} vocabulary words`);
  };

  await seedVocab(VOCAB_A1, "A1");
  await seedVocab(VOCAB_B1, "B1");
  await seedVocab(VOCAB_B2, "B2");

  // -- Lessons --
  const seedLesson = async (titleEn: string, titleVi: string, type: string, levelCode: string, order: number, durationMin: number, xpReward: number, content: object) => {
    const levelId = getLevelId(levelCode);
    if (!levelId) return;
    await client.query(`
      INSERT INTO lessons (id, "levelId", type, "titleEn", "titleVi", "descriptionEn", "descriptionVi", "order", "durationMin", "xpReward", content, "isPublished", "createdAt", "updatedAt")
      SELECT $1,$2,$3::\"LessonType\",$4,$5,$6,$7,$8,$9,$10,$11::jsonb,true,$12,$12
      WHERE NOT EXISTS (SELECT 1 FROM lessons WHERE "titleEn"=$4 AND "levelId"=$2)
    `, [cuid(), levelId, type, titleEn, titleVi, titleVi, titleVi, order, durationMin, xpReward, JSON.stringify(content), now]);
  };

  const lessons = [
    ["Greetings & Introductions", "Chào hỏi & Giới thiệu bản thân", "VOCABULARY", "A1", 1, 10, 10, { intro: "Learn how to greet people.", keyPoints: ["Hello / Hi", "My name is...", "Nice to meet you!"] }],
    ["Present Simple Tense", "Thì hiện tại đơn", "GRAMMAR", "A1", 2, 15, 15, { intro: "Used for habits and facts.", keyPoints: ["I/You/We/They + base verb", "He/She/It + s/es", "do/does for questions"] }],
    ["Numbers 1-100", "Số đếm từ 1 đến 100", "VOCABULARY", "A1", 3, 10, 10, { intro: "Learn to count and use numbers.", keyPoints: ["1-10: one to ten", "Teens: -teen suffix", "Tens: twenty, thirty..."] }],
    ["Colors & Descriptions", "Màu sắc & Mô tả", "VOCABULARY", "A1", 4, 8, 10, { intro: "Basic colors and adjectives.", keyPoints: ["red, blue, green, yellow", "Adjectives before nouns"] }],
    ["Family Members", "Các thành viên gia đình", "VOCABULARY", "A1", 5, 10, 10, { intro: "Family relationship vocabulary.", keyPoints: ["mother, father, brother, sister", "grandfather, grandmother"] }],
    ["Daily Routines", "Hoạt động thường ngày", "LISTENING", "A1", 6, 12, 12, { intro: "Listening to simple daily life conversations.", keyPoints: ["Morning routines", "Work and school", "Free time"] }],
    ["Present Perfect Tense", "Thì hiện tại hoàn thành", "GRAMMAR", "B1", 1, 20, 20, { intro: "Connects past and present.", keyPoints: ["have/has + past participle", "Experience: I have been to...", "With just/already/yet"] }],
    ["Work & Career Vocabulary", "Từ vựng công việc & sự nghiệp", "VOCABULARY", "B1", 2, 15, 15, { intro: "Essential workplace vocabulary.", keyPoints: ["Job roles: manager, colleague", "Work actions: collaborate, delegate"] }],
    ["Describing Trends", "Mô tả xu hướng và thay đổi", "WRITING", "B1", 3, 25, 25, { intro: "Language for graphs and changes.", keyPoints: ["Rise: go up, increase", "Fall: go down, decrease", "Modifiers: significantly, slightly"] }],
    ["B1 Reading: News Articles", "Đọc hiểu B1: Bài báo", "READING", "B1", 4, 20, 20, { intro: "Practice reading news articles.", keyPoints: ["Scanning for key info", "Understanding headlines"] }],
  ];

  for (const [titleEn, titleVi, type, level, order, duration, xp, content] of lessons) {
    await seedLesson(titleEn as string, titleVi as string, type as string, level as string, order as number, duration as number, xp as number, content as object);
  }
  console.log(`✅ Seeded ${lessons.length} lessons`);

  // -- Achievements --
  const achievements = [
    ["STREAK", "7-Day Warrior", "Chiến binh 7 ngày", "Maintain a 7-day streak", "Duy trì 7 ngày học liên tiếp", 50],
    ["STREAK", "30-Day Champion", "Quán quân 30 ngày", "Maintain a 30-day streak", "Duy trì 30 ngày học liên tiếp", 200],
    ["VOCABULARY", "Word Collector", "Nhà sưu tập từ", "Learn 100 vocabulary words", "Học 100 từ vựng", 100],
    ["LESSON_COMPLETE", "Quick Learner", "Học nhanh", "Complete 10 lessons", "Hoàn thành 10 bài học", 50],
    ["QUIZ_PERFECT", "Perfect Score", "Điểm tuyệt đối", "Get 100% on any quiz", "Đạt 100% trong bất kỳ quiz nào", 75],
    ["LEVEL_UP", "Level Up!", "Lên cấp!", "Advance to a new CEFR level", "Tiến lên cấp độ CEFR mới", 150],
  ];

  for (const [type, nameEn, nameVi, descEn, descVi, xp] of achievements) {
    await client.query(`
      INSERT INTO achievements (id, type, "nameEn", "nameVi", "descEn", "descVi", "xpReward", condition)
      SELECT $1,$2::\"AchievementType\",$3,$4,$5,$6,$7,'{"type":"auto"}'::jsonb
      WHERE NOT EXISTS (SELECT 1 FROM achievements WHERE "nameEn"=$3)
    `, [cuid(), type, nameEn, nameVi, descEn, descVi, xp]);
  }
  console.log(`✅ Seeded ${achievements.length} achievements`);

  await client.end();
  console.log("\n🎉 Seed complete!");
  console.log(`   📖 ${VOCAB_A1.length + VOCAB_B1.length + VOCAB_B2.length} vocabulary words`);
  console.log(`   📚 ${lessons.length} lessons across A1 & B1`);
  console.log(`   🏆 ${achievements.length} achievements`);
  console.log(`   🌍 6 CEFR levels`);
}

seed().catch((e) => { console.error("❌ Seed failed:", e.message); process.exit(1); });
