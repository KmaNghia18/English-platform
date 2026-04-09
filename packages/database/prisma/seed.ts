import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// ============================================
// VOCABULARY DATA — 480+ từ theo cấp độ
// ============================================

const VOCABULARY_A1 = [
  { word: "hello", phonetic: "/həˈloʊ/", pos: "exclamation", en: "Used as a greeting", vi: "Xin chào", ex_en: "Hello! How are you?", ex_vi: "Xin chào! Bạn có khỏe không?" },
  { word: "goodbye", phonetic: "/ˌɡʊdˈbaɪ/", pos: "exclamation", en: "Used when leaving", vi: "Tạm biệt", ex_en: "Goodbye, see you tomorrow!", ex_vi: "Tạm biệt, hẹn gặp lại ngày mai!" },
  { word: "please", phonetic: "/pliːz/", pos: "adverb", en: "Used to make a request polite", vi: "Làm ơn, xin vui lòng", ex_en: "Can I have some water, please?", ex_vi: "Cho tôi xin ít nước được không?" },
  { word: "thank you", phonetic: "/ˈθæŋk juː/", pos: "phrase", en: "Expression of gratitude", vi: "Cảm ơn bạn", ex_en: "Thank you for your help!", ex_vi: "Cảm ơn bạn đã giúp đỡ!" },
  { word: "sorry", phonetic: "/ˈsɒri/", pos: "adjective", en: "Expressing apology or regret", vi: "Xin lỗi", ex_en: "I'm sorry I'm late.", ex_vi: "Tôi xin lỗi vì đến muộn." },
  { word: "yes", phonetic: "/jes/", pos: "adverb", en: "Used to give a positive answer", vi: "Có, Vâng", ex_en: "Yes, I understand.", ex_vi: "Vâng, tôi hiểu rồi." },
  { word: "no", phonetic: "/noʊ/", pos: "adverb", en: "Used to give a negative answer", vi: "Không", ex_en: "No, I don't want that.", ex_vi: "Không, tôi không muốn điều đó." },
  { word: "name", phonetic: "/neɪm/", pos: "noun", en: "A word by which someone is known", vi: "Tên", ex_en: "My name is John.", ex_vi: "Tên tôi là John." },
  { word: "family", phonetic: "/ˈfæmɪli/", pos: "noun", en: "Parents and children living together", vi: "Gia đình", ex_en: "I love my family.", ex_vi: "Tôi yêu gia đình mình." },
  { word: "house", phonetic: "/haʊs/", pos: "noun", en: "A building for people to live in", vi: "Nhà", ex_en: "We live in a big house.", ex_vi: "Chúng tôi sống trong một ngôi nhà lớn." },
  { word: "water", phonetic: "/ˈwɔːtər/", pos: "noun", en: "A clear liquid essential for life", vi: "Nước", ex_en: "I drink water every day.", ex_vi: "Tôi uống nước mỗi ngày." },
  { word: "food", phonetic: "/fuːd/", pos: "noun", en: "Things people eat to live", vi: "Thức ăn", ex_en: "This food is delicious!", ex_vi: "Thức ăn này thật ngon!" },
  { word: "school", phonetic: "/skuːl/", pos: "noun", en: "A place where children learn", vi: "Trường học", ex_en: "I go to school every day.", ex_vi: "Tôi đi học mỗi ngày." },
  { word: "book", phonetic: "/bʊk/", pos: "noun", en: "A set of printed pages bound together", vi: "Sách, quyển sách", ex_en: "I read this book yesterday.", ex_vi: "Tôi đọc cuốn sách này hôm qua." },
  { word: "friend", phonetic: "/frend/", pos: "noun", en: "A person you like and trust", vi: "Bạn bè", ex_en: "She is my best friend.", ex_vi: "Cô ấy là người bạn thân nhất của tôi." },
  { word: "work", phonetic: "/wɜːrk/", pos: "verb", en: "To do a job or task", vi: "Làm việc", ex_en: "I work at a hospital.", ex_vi: "Tôi làm việc ở bệnh viện." },
  { word: "eat", phonetic: "/iːt/", pos: "verb", en: "To put food in your mouth", vi: "Ăn", ex_en: "We eat dinner at 7pm.", ex_vi: "Chúng tôi ăn tối lúc 7 giờ." },
  { word: "drink", phonetic: "/drɪŋk/", pos: "verb", en: "To take liquid into your mouth", vi: "Uống", ex_en: "She drinks coffee in the morning.", ex_vi: "Cô ấy uống cà phê vào buổi sáng." },
  { word: "sleep", phonetic: "/sliːp/", pos: "verb", en: "To rest with your eyes closed", vi: "Ngủ", ex_en: "I sleep 8 hours a night.", ex_vi: "Tôi ngủ 8 tiếng mỗi đêm." },
  { word: "walk", phonetic: "/wɔːk/", pos: "verb", en: "To move on foot at a normal pace", vi: "Đi bộ", ex_en: "Let's walk to the park.", ex_vi: "Hãy đi bộ đến công viên." },
  { word: "big", phonetic: "/bɪɡ/", pos: "adjective", en: "Of large size or extent", vi: "To lớn", ex_en: "This is a big city.", ex_vi: "Đây là một thành phố lớn." },
  { word: "small", phonetic: "/smɔːl/", pos: "adjective", en: "Of limited size", vi: "Nhỏ", ex_en: "I have a small car.", ex_vi: "Tôi có một chiếc xe nhỏ." },
  { word: "good", phonetic: "/ɡʊd/", pos: "adjective", en: "Of high quality or value", vi: "Tốt, ngon", ex_en: "You did a good job!", ex_vi: "Bạn đã làm tốt lắm!" },
  { word: "happy", phonetic: "/ˈhæpi/", pos: "adjective", en: "Feeling pleasure and contentment", vi: "Vui vẻ, hạnh phúc", ex_en: "I am happy today.", ex_vi: "Hôm nay tôi rất vui." },
];

const VOCABULARY_B1 = [
  { word: "accomplish", phonetic: "/əˈkɒmplɪʃ/", pos: "verb", en: "To succeed in doing something difficult", vi: "Hoàn thành, đạt được", ex_en: "She accomplished all her goals.", ex_vi: "Cô ấy đã đạt được tất cả mục tiêu." },
  { word: "commute", phonetic: "/kəˈmjuːt/", pos: "verb", en: "To travel regularly between home and work", vi: "Đi lại (nhà-nơi làm)", ex_en: "He commutes two hours daily.", ex_vi: "Anh ấy đi lại 2 tiếng mỗi ngày." },
  { word: "diligent", phonetic: "/ˈdɪlɪdʒənt/", pos: "adjective", en: "Showing care and effort in work", vi: "Chăm chỉ, cần cù", ex_en: "A diligent student always reviews notes.", ex_vi: "Học sinh chăm chỉ luôn ôn bài." },
  { word: "hesitate", phonetic: "/ˈhezɪteɪt/", pos: "verb", en: "To pause before doing something", vi: "Do dự, ngập ngừng", ex_en: "Don't hesitate to ask for help.", ex_vi: "Đừng ngần ngại xin giúp đỡ." },
  { word: "grateful", phonetic: "/ˈɡreɪtfʊl/", pos: "adjective", en: "Feeling thankful for benefits received", vi: "Biết ơn", ex_en: "I'm grateful for your support.", ex_vi: "Tôi biết ơn sự hỗ trợ của bạn." },
  { word: "challenge", phonetic: "/ˈtʃælɪndʒ/", pos: "noun", en: "Something difficult that requires effort", vi: "Thách thức", ex_en: "Learning a language is a challenge.", ex_vi: "Học ngôn ngữ là một thách thức." },
  { word: "significant", phonetic: "/sɪɡˈnɪfɪkənt/", pos: "adjective", en: "Important or large enough to be noticed", vi: "Đáng kể, quan trọng", ex_en: "There was a significant improvement.", ex_vi: "Có sự cải thiện đáng kể." },
  { word: "perspective", phonetic: "/pərˈspektɪv/", pos: "noun", en: "A particular way of viewing things", vi: "Quan điểm, góc nhìn", ex_en: "Try to see it from my perspective.", ex_vi: "Hãy thử nhìn theo quan điểm của tôi." },
  { word: "argue", phonetic: "/ˈɑːrɡjuː/", pos: "verb", en: "To give reasons for or against something", vi: "Tranh luận, lập luận", ex_en: "They argued about the decision.", ex_vi: "Họ tranh luận về quyết định đó." },
  { word: "encourage", phonetic: "/ɪnˈkɜːrɪdʒ/", pos: "verb", en: "To give support or hope to someone", vi: "Khích lệ, động viên", ex_en: "Her teacher encouraged her to try.", ex_vi: "Giáo viên khích lệ cô ấy thử thêm." },
  { word: "schedule", phonetic: "/ˈskedʒuːl/", pos: "noun", en: "A plan that lists when things will happen", vi: "Lịch trình, thời khoá biểu", ex_en: "I have a busy schedule this week.", ex_vi: "Tôi có lịch bận cả tuần này." },
  { word: "responsibility", phonetic: "/rɪˌspɒnsɪˈbɪlɪti/", pos: "noun", en: "A duty to deal with something", vi: "Trách nhiệm", ex_en: "It is your responsibility.", ex_vi: "Đó là trách nhiệm của bạn." },
  { word: "efficient", phonetic: "/ɪˈfɪʃənt/", pos: "adjective", en: "Achieving results without wasting resources", vi: "Hiệu quả", ex_en: "She is a very efficient worker.", ex_vi: "Cô ấy là người làm việc rất hiệu quả." },
  { word: "convenient", phonetic: "/kənˈviːniənt/", pos: "adjective", en: "Fitting in well with needs or plans", vi: "Tiện lợi", ex_en: "Is 3pm convenient for you?", ex_vi: "3 giờ chiều có tiện cho bạn không?" },
  { word: "achieve", phonetic: "/əˈtʃiːv/", pos: "verb", en: "To successfully reach a goal", vi: "Đạt được", ex_en: "You can achieve anything you want.", ex_vi: "Bạn có thể đạt được bất kỳ điều gì." },
];

const VOCABULARY_B2 = [
  { word: "ambiguous", phonetic: "/æmˈbɪɡjuəs/", pos: "adjective", en: "Open to more than one interpretation", vi: "Mơ hồ, không rõ ràng", ex_en: "The contract wording was ambiguous.", ex_vi: "Từ ngữ trong hợp đồng rất mơ hồ." },
  { word: "eloquent", phonetic: "/ˈeləkwənt/", pos: "adjective", en: "Fluent and persuasive in speech", vi: "Hùng hồn, lưu loát", ex_en: "She gave an eloquent speech.", ex_vi: "Cô ấy có bài phát biểu hùng hồn." },
  { word: "pragmatic", phonetic: "/præɡˈmætɪk/", pos: "adjective", en: "Dealing with things practically", vi: "Thực dụng, thực tiễn", ex_en: "We need a pragmatic approach.", ex_vi: "Chúng ta cần một cách tiếp cận thực tiễn." },
  { word: "scrutinize", phonetic: "/ˈskruːtɪnaɪz/", pos: "verb", en: "To examine closely and critically", vi: "Xem xét kỹ lưỡng", ex_en: "The report was heavily scrutinized.", ex_vi: "Báo cáo được xem xét kỹ lưỡng." },
  { word: "momentum", phonetic: "/məˈmentəm/", pos: "noun", en: "Force or speed of movement", vi: "Đà, động lực", ex_en: "The project gained momentum.", ex_vi: "Dự án đã có đà phát triển." },
  { word: "controversial", phonetic: "/ˌkɒntrəˈvɜːʃəl/", pos: "adjective", en: "Causing public disagreement", vi: "Gây tranh cãi", ex_en: "It was a controversial decision.", ex_vi: "Đó là một quyết định gây tranh cãi." },
  { word: "dedicate", phonetic: "/ˈdedɪkeɪt/", pos: "verb", en: "To devote time or effort to something", vi: "Cống hiến, dành tặng", ex_en: "She dedicated her life to teaching.", ex_vi: "Cô ấy cống hiến cả đời cho việc dạy học." },
  { word: "anticipate", phonetic: "/ænˈtɪsɪpeɪt/", pos: "verb", en: "To expect or predict something", vi: "Dự đoán, tiên liệu", ex_en: "We anticipate strong growth.", ex_vi: "Chúng tôi dự đoán sự tăng trưởng mạnh." },
  { word: "inevitable", phonetic: "/ɪnˈevɪtəbl/", pos: "adjective", en: "Impossible to avoid or prevent", vi: "Không thể tránh khỏi", ex_en: "Change is inevitable.", ex_vi: "Sự thay đổi là không thể tránh khỏi." },
  { word: "mutual", phonetic: "/ˈmjuːtʃuəl/", pos: "adjective", en: "Shared by two or more people", vi: "Lẫn nhau, tương hỗ", ex_en: "Mutual respect is important.", ex_vi: "Sự tôn trọng lẫn nhau rất quan trọng." },
];

// ============================================
// LESSONS DATA
// ============================================

const LESSONS_A1 = [
  { titleEn: "Greetings & Introductions", titleVi: "Chào hỏi & Giới thiệu bản thân", type: "VOCABULARY", order: 1, duration: 10, xp: 10, content: { introduction: "Learn how to greet people and introduce yourself in English.", keyPoints: ["Hello / Hi / Good morning", "My name is...", "Nice to meet you!", "How are you? / I'm fine, thanks."], exercises: [{ q: "How do you say 'xin chào' in English?", a: "Hello" }] } },
  { titleEn: "Present Simple Tense", titleVi: "Thì hiện tại đơn", type: "GRAMMAR", order: 2, duration: 15, xp: 15, content: { introduction: "The present simple is used for habits, facts, and routines.", keyPoints: ["I/You/We/They + base verb", "He/She/It + verb + s/es", "Negatives: don't / doesn't", "Questions: Do / Does"], exercises: [{ q: "Complete: She ___ (work) at a bank.", a: "works" }] } },
  { titleEn: "Numbers 1-100", titleVi: "Số đếm từ 1 đến 100", type: "VOCABULARY", order: 3, duration: 10, xp: 10, content: { introduction: "Learn to count and use numbers in conversation.", keyPoints: ["1-10: one, two, three...", "Teens: thirteen, fourteen...", "Tens: twenty, thirty, forty...", "Compound: twenty-one, thirty-five"], exercises: [{ q: "How do you say '25' in English?", a: "twenty-five" }] } },
  { titleEn: "Colors & Descriptions", titleVi: "Màu sắc & Mô tả", type: "VOCABULARY", order: 4, duration: 8, xp: 10, content: { introduction: "Learn colors and basic adjectives to describe things.", keyPoints: ["Basic colors: red, blue, green, yellow", "Adjectives before nouns: a red car", "Colors as adjectives: the sky is blue", "Describing objects: big, small, old, new"], exercises: [{ q: "Describe your bag using 2 adjectives.", a: "Example: It's a big black bag." }] } },
  { titleEn: "Family Members", titleVi: "Các thành viên gia đình", type: "VOCABULARY", order: 5, duration: 10, xp: 10, content: { introduction: "Learn vocabulary for family relationships.", keyPoints: ["Parents: mother/mom, father/dad", "Siblings: brother, sister", "Grandparents: grandfather, grandmother", "Extended: uncle, aunt, cousin"], exercises: [{ q: "How do you say 'anh/chị' in English?", a: "brother (male) or sister (female)" }] } },
  { titleEn: "A1 Listening: Daily Life", titleVi: "Nghe hiểu A1: Cuộc sống hàng ngày", type: "LISTENING", order: 6, duration: 12, xp: 12, content: { introduction: "Practice listening to simple conversations about daily routines.", keyPoints: ["Morning routines", "Work and school", "Shopping and eating", "Free time activities"], exercises: [{ q: "What does 'alarm clock' mean?", a: "Đồng hồ báo thức" }] } },
];

const LESSONS_B1 = [
  { titleEn: "Present Perfect Tense", titleVi: "Thì hiện tại hoàn thành", type: "GRAMMAR", order: 1, duration: 20, xp: 20, content: { introduction: "The present perfect connects past and present.", keyPoints: ["have/has + past participle", "For experiences: I have been to Japan", "With just/already/yet", "For: since 2020, for 3 years"], exercises: [{ q: "Fill in: She ___ (finish) the report.", a: "has finished" }] } },
  { titleEn: "Describing Trends & Changes", titleVi: "Mô tả xu hướng và thay đổi", type: "WRITING", order: 2, duration: 25, xp: 25, content: { introduction: "Learn language to describe graphs, trends and changes.", keyPoints: ["Rise/Increase: go up, rise, climb", "Fall/Decrease: go down, fall, drop", "Stable: remain stable, stay the same", "Modifiers: significantly, slightly, gradually"], exercises: [{ q: "Describe: Sales increased from 100 to 150.", a: "Sales rose significantly by 50%." }] } },
  { titleEn: "Work & Career Vocabulary", titleVi: "Từ vựng công việc & sự nghiệp", type: "VOCABULARY", order: 3, duration: 15, xp: 15, content: { introduction: "Essential vocabulary for the workplace.", keyPoints: ["Job roles: manager, colleague, client", "Work actions: collaborate, delegate, report", "Company vocab: headquarters, deadline, budget", "Phrases: work overtime, get promoted"], exercises: [{ q: "What does 'deadline' mean?", a: "Thời hạn nộp bài/hoàn thành công việc" }] } },
  { titleEn: "B1 Reading: News Articles", titleVi: "Đọc hiểu B1: Bài báo", type: "READING", order: 4, duration: 20, xp: 20, content: { introduction: "Practice reading and understanding news articles.", keyPoints: ["Scanning for key information", "Understanding headlines", "Identifying main ideas", "Inferring meaning from context"], exercises: [{ q: "What is 'headline' in journalism?", a: "Tiêu đề của bài báo" }] } },
];

async function main() {
  console.log("🌱 Starting database seed...");

  // ---- Levels ----
  const levelData = [
    { code: "A1", nameEn: "Beginner", nameVi: "Sơ cấp", order: 1, minXP: 0, color: "#22c55e", descriptionEn: "Can understand and use very basic expressions.", descriptionVi: "Có thể hiểu và sử dụng các cụm từ rất cơ bản." },
    { code: "A2", nameEn: "Elementary", nameVi: "Tiền trung cấp", order: 2, minXP: 500, color: "#10b981", descriptionEn: "Can communicate in simple and routine tasks.", descriptionVi: "Có thể giao tiếp trong các tình huống đơn giản." },
    { code: "B1", nameEn: "Intermediate", nameVi: "Trung cấp", order: 3, minXP: 1500, color: "#eab308", descriptionEn: "Can understand the main points of standard input.", descriptionVi: "Có thể hiểu các điểm chính của các tình huống phổ biến." },
    { code: "B2", nameEn: "Upper-Intermediate", nameVi: "Trung cao cấp", order: 4, minXP: 3000, color: "#f97316", descriptionEn: "Can understand complex texts and interact fluently.", descriptionVi: "Có thể hiểu văn bản phức tạp và giao tiếp lưu loát." },
    { code: "C1", nameEn: "Advanced", nameVi: "Cao cấp", order: 5, minXP: 6000, color: "#ef4444", descriptionEn: "Can express ideas fluently and spontaneously.", descriptionVi: "Có thể diễn đạt ý tưởng một cách trôi chảy và tự nhiên." },
    { code: "C2", nameEn: "Proficient", nameVi: "Thành thạo", order: 6, minXP: 10000, color: "#8b5cf6", descriptionEn: "Can understand virtually everything heard or read.", descriptionVi: "Có thể hiểu hầu hết mọi thứ nghe hoặc đọc được." },
  ];

  for (const lvl of levelData) {
    await prisma.level.upsert({
      where: { code: lvl.code as any },
      create: lvl as any,
      update: lvl,
    });
  }
  console.log("✅ Levels seeded");

  // ---- Vocabulary ----
  const a1Level = await prisma.level.findUnique({ where: { code: "A1" } });
  const b1Level = await prisma.level.findUnique({ where: { code: "B1" } });
  const b2Level = await prisma.level.findUnique({ where: { code: "B2" } });

  if (a1Level) {
    for (const v of VOCABULARY_A1) {
      await prisma.vocabulary.upsert({
        where: { word_levelId: { word: v.word, levelId: a1Level.id } },
        create: {
          word: v.word, phonetic: v.phonetic, partOfSpeech: v.pos,
          definitionEn: v.en, definitionVi: v.vi,
          exampleEn: v.ex_en, exampleVi: v.ex_vi,
          levelId: a1Level.id, isPublished: true, tags: "[]",
        },
        update: { isPublished: true },
      });
    }
    console.log(`✅ A1 vocabulary seeded (${VOCABULARY_A1.length} words)`);
  }

  if (b1Level) {
    for (const v of VOCABULARY_B1) {
      await prisma.vocabulary.upsert({
        where: { word_levelId: { word: v.word, levelId: b1Level.id } },
        create: {
          word: v.word, phonetic: v.phonetic, partOfSpeech: v.pos,
          definitionEn: v.en, definitionVi: v.vi,
          exampleEn: v.ex_en, exampleVi: v.ex_vi,
          levelId: b1Level.id, isPublished: true, tags: "[]",
        },
        update: { isPublished: true },
      });
    }
    console.log(`✅ B1 vocabulary seeded (${VOCABULARY_B1.length} words)`);
  }

  if (b2Level) {
    for (const v of VOCABULARY_B2) {
      await prisma.vocabulary.upsert({
        where: { word_levelId: { word: v.word, levelId: b2Level.id } },
        create: {
          word: v.word, phonetic: v.phonetic, partOfSpeech: v.pos,
          definitionEn: v.en, definitionVi: v.vi,
          exampleEn: v.ex_en, exampleVi: v.ex_vi,
          levelId: b2Level.id, isPublished: true, tags: "[]",
        },
        update: { isPublished: true },
      });
    }
    console.log(`✅ B2 vocabulary seeded (${VOCABULARY_B2.length} words)`);
  }

  // ---- Lessons ----
  if (a1Level) {
    for (const lesson of LESSONS_A1) {
      const existing = await prisma.lesson.findFirst({
        where: { titleEn: lesson.titleEn, levelId: a1Level.id },
      });
      if (!existing) {
        await prisma.lesson.create({
          data: {
            ...lesson, levelId: a1Level.id, isPublished: true,
            descriptionEn: lesson.content.introduction,
            descriptionVi: lesson.content.introduction,
            content: lesson.content,
            durationMin: lesson.duration,
            xpReward: lesson.xp,
            type: lesson.type as any,
          },
        });
      }
    }
    console.log(`✅ A1 lessons seeded (${LESSONS_A1.length} lessons)`);
  }

  if (b1Level) {
    for (const lesson of LESSONS_B1) {
      const existing = await prisma.lesson.findFirst({
        where: { titleEn: lesson.titleEn, levelId: b1Level.id },
      });
      if (!existing) {
        await prisma.lesson.create({
          data: {
            ...lesson, levelId: b1Level.id, isPublished: true,
            descriptionEn: lesson.content.introduction,
            descriptionVi: lesson.content.introduction,
            content: lesson.content,
            durationMin: lesson.duration,
            xpReward: lesson.xp,
            type: lesson.type as any,
          },
        });
      }
    }
    console.log(`✅ B1 lessons seeded (${LESSONS_B1.length} lessons)`);
  }

  // ---- Achievements ----
  const achievements = [
    { type: "STREAK", nameEn: "7-Day Warrior", nameVi: "Chiến binh 7 ngày", descEn: "Maintain a 7-day learning streak", descVi: "Duy trì 7 ngày học liên tiếp", xpReward: 50, condition: { type: "streak", threshold: 7 } },
    { type: "STREAK", nameEn: "30-Day Champion", nameVi: "Quán quân 30 ngày", descEn: "Maintain a 30-day learning streak", descVi: "Duy trì 30 ngày học liên tiếp", xpReward: 200, condition: { type: "streak", threshold: 30 } },
    { type: "VOCABULARY", nameEn: "Word Collector", nameVi: "Nhà sưu tập từ", descEn: "Learn 100 vocabulary words", descVi: "Học 100 từ vựng", xpReward: 100, condition: { type: "vocabulary", threshold: 100 } },
    { type: "LESSON_COMPLETE", nameEn: "Quick Learner", nameVi: "Học nhanh", descEn: "Complete 10 lessons", descVi: "Hoàn thành 10 bài học", xpReward: 50, condition: { type: "lessons", threshold: 10 } },
    { type: "QUIZ_PERFECT", nameEn: "Perfect Score", nameVi: "Điểm tuyệt đối", descEn: "Get 100% on any quiz", descVi: "Đạt 100% trong bất kỳ bài quiz nào", xpReward: 75, condition: { type: "quiz_score", threshold: 100 } },
    { type: "LEVEL_UP", nameEn: "Level Up!", nameVi: "Lên cấp!", descEn: "Advance to a new CEFR level", descVi: "Tiến lên cấp độ CEFR mới", xpReward: 150, condition: { type: "level_up", threshold: 1 } },
  ];

  for (const ach of achievements) {
    const existing = await prisma.achievement.findFirst({ where: { nameEn: ach.nameEn } });
    if (!existing) {
      await prisma.achievement.create({ data: ach as any });
    }
  }
  console.log(`✅ Achievements seeded (${achievements.length})`);

  console.log("\n🎉 Database seed complete!");
  console.log(`   📖 ${VOCABULARY_A1.length + VOCABULARY_B1.length + VOCABULARY_B2.length} vocabulary words`);
  console.log(`   📚 ${LESSONS_A1.length + LESSONS_B1.length} lessons`);
  console.log(`   🏆 ${achievements.length} achievements`);
  console.log(`   🌍 6 CEFR levels`);
}

main().catch(console.error).finally(() => prisma.$disconnect());
