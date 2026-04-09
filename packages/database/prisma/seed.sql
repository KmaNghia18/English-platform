-- English Platform Seed Data
-- Run: docker exec -i english_platform_db psql -U postgres -d english_platform < seed.sql

-- ============================================
-- LEVELS
-- ============================================
INSERT INTO levels (id, code, "nameEn", "nameVi", "descriptionEn", "descriptionVi", "order", "minXP", color)
VALUES
  ('lv_a1', 'A1', 'Beginner', 'Sơ cấp', 'Can understand and use very basic expressions.', 'Có thể hiểu và sử dụng các cụm từ rất cơ bản.', 1, 0, '#22c55e'),
  ('lv_a2', 'A2', 'Elementary', 'Tiền trung cấp', 'Can communicate in simple and routine tasks.', 'Có thể giao tiếp trong các tình huống đơn giản.', 2, 500, '#10b981'),
  ('lv_b1', 'B1', 'Intermediate', 'Trung cấp', 'Can understand the main points of standard input.', 'Có thể hiểu các điểm chính của các tình huống phổ biến.', 3, 1500, '#eab308'),
  ('lv_b2', 'B2', 'Upper-Intermediate', 'Trung cao cấp', 'Can understand complex texts and interact fluently.', 'Có thể hiểu văn bản phức tạp và giao tiếp lưu loát.', 4, 3000, '#f97316'),
  ('lv_c1', 'C1', 'Advanced', 'Cao cấp', 'Can express ideas fluently and spontaneously.', 'Có thể diễn đạt ý tưởng một cách trôi chảy và tự nhiên.', 5, 6000, '#ef4444'),
  ('lv_c2', 'C2', 'Proficient', 'Thành thạo', 'Can understand virtually everything heard or read.', 'Có thể hiểu hầu hết mọi thứ nghe hoặc đọc được.', 6, 10000, '#8b5cf6')
ON CONFLICT (code) DO UPDATE SET "nameEn"=EXCLUDED."nameEn", color=EXCLUDED.color;

-- ============================================
-- VOCABULARY A1 (24 words)
-- ============================================
INSERT INTO vocabularies (id, "levelId", word, phonetic, "partOfSpeech", "definitionEn", "definitionVi", "exampleEn", "exampleVi", tags, "isPublished", "createdAt", "updatedAt")
VALUES
  ('va1_01','lv_a1','hello','/həˈloʊ/','exclamation','Used as a greeting','Xin chào','Hello! How are you?','Xin chào! Bạn có khỏe không?','{}',true,NOW(),NOW()),
  ('va1_02','lv_a1','goodbye','/ˌɡʊdˈbaɪ/','exclamation','Used when leaving','Tạm biệt','Goodbye, see you tomorrow!','Tạm biệt, hẹn gặp lại ngày mai!','{}',true,NOW(),NOW()),
  ('va1_03','lv_a1','please','/pliːz/','adverb','Used to make requests polite','Làm ơn, xin vui lòng','Can I have some water, please?','Cho tôi xin ít nước được không?','{}',true,NOW(),NOW()),
  ('va1_04','lv_a1','thank you','/ˈθæŋk juː/','phrase','Expression of gratitude','Cảm ơn bạn','Thank you for your help!','Cảm ơn bạn đã giúp đỡ!','{}',true,NOW(),NOW()),
  ('va1_05','lv_a1','sorry','/ˈsɒri/','adjective','Expressing apology or regret','Xin lỗi','I am sorry I am late.','Tôi xin lỗi vì đến muộn.','{}',true,NOW(),NOW()),
  ('va1_06','lv_a1','name','/neɪm/','noun','A word by which someone is known','Tên','My name is John.','Tên tôi là John.','{}',true,NOW(),NOW()),
  ('va1_07','lv_a1','family','/ˈfæmɪli/','noun','Parents and children living together','Gia đình','I love my family.','Tôi yêu gia đình mình.','{}',true,NOW(),NOW()),
  ('va1_08','lv_a1','house','/haʊs/','noun','A building for people to live in','Nhà','We live in a big house.','Chúng tôi sống trong một ngôi nhà lớn.','{}',true,NOW(),NOW()),
  ('va1_09','lv_a1','water','/ˈwɔːtər/','noun','A clear liquid essential for life','Nước','I drink water every day.','Tôi uống nước mỗi ngày.','{}',true,NOW(),NOW()),
  ('va1_10','lv_a1','food','/fuːd/','noun','Things people eat to live','Thức ăn','This food is delicious!','Thức ăn này thật ngon!','{}',true,NOW(),NOW()),
  ('va1_11','lv_a1','school','/skuːl/','noun','A place where children learn','Trường học','I go to school every day.','Tôi đi học mỗi ngày.','{}',true,NOW(),NOW()),
  ('va1_12','lv_a1','book','/bʊk/','noun','A set of printed pages bound together','Sách','I read this book yesterday.','Tôi đọc cuốn sách này hôm qua.','{}',true,NOW(),NOW()),
  ('va1_13','lv_a1','friend','/frend/','noun','A person you like and trust','Bạn bè','She is my best friend.','Cô ấy là người bạn thân nhất của tôi.','{}',true,NOW(),NOW()),
  ('va1_14','lv_a1','work','/wɜːrk/','verb','To do a job or task','Làm việc','I work at a hospital.','Tôi làm việc ở bệnh viện.','{}',true,NOW(),NOW()),
  ('va1_15','lv_a1','eat','/iːt/','verb','To put food in your mouth','Ăn','We eat dinner at 7pm.','Chúng tôi ăn tối lúc 7 giờ.','{}',true,NOW(),NOW()),
  ('va1_16','lv_a1','drink','/drɪŋk/','verb','To take liquid into your mouth','Uống','She drinks coffee in the morning.','Cô ấy uống cà phê vào buổi sáng.','{}',true,NOW(),NOW()),
  ('va1_17','lv_a1','sleep','/sliːp/','verb','To rest with your eyes closed','Ngủ','I sleep 8 hours a night.','Tôi ngủ 8 tiếng mỗi đêm.','{}',true,NOW(),NOW()),
  ('va1_18','lv_a1','walk','/wɔːk/','verb','To move on foot at a normal pace','Đi bộ','Let us walk to the park.','Hãy đi bộ đến công viên.','{}',true,NOW(),NOW()),
  ('va1_19','lv_a1','big','/bɪɡ/','adjective','Of large size or extent','To lớn','This is a big city.','Đây là một thành phố lớn.','{}',true,NOW(),NOW()),
  ('va1_20','lv_a1','small','/smɔːl/','adjective','Of limited size','Nhỏ','I have a small car.','Tôi có một chiếc xe nhỏ.','{}',true,NOW(),NOW()),
  ('va1_21','lv_a1','good','/ɡʊd/','adjective','Of high quality or value','Tốt','You did a good job!','Bạn đã làm tốt lắm!','{}',true,NOW(),NOW()),
  ('va1_22','lv_a1','happy','/ˈhæpi/','adjective','Feeling pleasure and contentment','Vui vẻ, hạnh phúc','I am happy today.','Hôm nay tôi rất vui.','{}',true,NOW(),NOW()),
  ('va1_23','lv_a1','hot','/hɒt/','adjective','Having a high temperature','Nóng','The soup is very hot.','Súp này rất nóng.','{}',true,NOW(),NOW()),
  ('va1_24','lv_a1','cold','/koʊld/','adjective','Having a low temperature','Lạnh','It is cold outside today.','Hôm nay trời lạnh bên ngoài.','{}',true,NOW(),NOW())
ON CONFLICT (word, "levelId") DO NOTHING;

-- ============================================
-- VOCABULARY B1 (15 words)
-- ============================================
INSERT INTO vocabularies (id, "levelId", word, phonetic, "partOfSpeech", "definitionEn", "definitionVi", "exampleEn", "exampleVi", tags, "isPublished", "createdAt", "updatedAt")
VALUES
  ('vb1_01','lv_b1','accomplish','/əˈkɒmplɪʃ/','verb','To succeed in doing something difficult','Hoàn thành, đạt được','She accomplished all her goals.','Cô ấy đã đạt được tất cả mục tiêu.','{}',true,NOW(),NOW()),
  ('vb1_02','lv_b1','commute','/kəˈmjuːt/','verb','To travel regularly between home and work','Đi lại (nhà-nơi làm)','He commutes two hours daily.','Anh ấy đi lại 2 tiếng mỗi ngày.','{}',true,NOW(),NOW()),
  ('vb1_03','lv_b1','diligent','/ˈdɪlɪdʒənt/','adjective','Showing care and effort in work','Chăm chỉ, cần cù','A diligent student always reviews notes.','Học sinh chăm chỉ luôn ôn bài.','{}',true,NOW(),NOW()),
  ('vb1_04','lv_b1','hesitate','/ˈhezɪteɪt/','verb','To pause before doing something','Do dự, ngập ngừng','Do not hesitate to ask for help.','Đừng ngần ngại xin giúp đỡ.','{}',true,NOW(),NOW()),
  ('vb1_05','lv_b1','grateful','/ˈɡreɪtfʊl/','adjective','Feeling thankful for benefits received','Biết ơn','I am grateful for your support.','Tôi biết ơn sự hỗ trợ của bạn.','{}',true,NOW(),NOW()),
  ('vb1_06','lv_b1','challenge','/ˈtʃælɪndʒ/','noun','Something difficult that requires effort','Thách thức','Learning a language is a challenge.','Học ngôn ngữ là một thách thức.','{}',true,NOW(),NOW()),
  ('vb1_07','lv_b1','significant','/sɪɡˈnɪfɪkənt/','adjective','Important or large enough to be noticed','Đáng kể, quan trọng','There was a significant improvement.','Có sự cải thiện đáng kể.','{}',true,NOW(),NOW()),
  ('vb1_08','lv_b1','perspective','/pərˈspektɪv/','noun','A particular way of viewing things','Quan điểm, góc nhìn','Try to see it from my perspective.','Hãy thử nhìn theo quan điểm của tôi.','{}',true,NOW(),NOW()),
  ('vb1_09','lv_b1','encourage','/ɪnˈkɜːrɪdʒ/','verb','To give support or hope to someone','Khích lệ, động viên','Her teacher encouraged her to try.','Giáo viên khích lệ cô ấy thử thêm.','{}',true,NOW(),NOW()),
  ('vb1_10','lv_b1','schedule','/ˈskedʒuːl/','noun','A plan that lists when things happen','Lịch trình','I have a busy schedule this week.','Tôi có lịch bận cả tuần này.','{}',true,NOW(),NOW()),
  ('vb1_11','lv_b1','responsibility','/rɪˌspɒnsɪˈbɪlɪti/','noun','A duty to deal with something','Trách nhiệm','It is your responsibility.','Đó là trách nhiệm của bạn.','{}',true,NOW(),NOW()),
  ('vb1_12','lv_b1','efficient','/ɪˈfɪʃənt/','adjective','Achieving results without wasting resources','Hiệu quả','She is a very efficient worker.','Cô ấy là người làm việc rất hiệu quả.','{}',true,NOW(),NOW()),
  ('vb1_13','lv_b1','convenient','/kənˈviːniənt/','adjective','Fitting in well with needs or plans','Tiện lợi','Is 3pm convenient for you?','3 giờ chiều có tiện cho bạn không?','{}',true,NOW(),NOW()),
  ('vb1_14','lv_b1','achieve','/əˈtʃiːv/','verb','To successfully reach a goal','Đạt được','You can achieve anything you want.','Bạn có thể đạt được bất kỳ điều gì.','{}',true,NOW(),NOW()),
  ('vb1_15','lv_b1','opportunity','/ˌɒpəˈtjuːnɪti/','noun','A set of circumstances making something possible','Cơ hội','This is a great opportunity.','Đây là một cơ hội tuyệt vời.','{}',true,NOW(),NOW())
ON CONFLICT (word, "levelId") DO NOTHING;

-- ============================================
-- VOCABULARY B2 (10 words)
-- ============================================
INSERT INTO vocabularies (id, "levelId", word, phonetic, "partOfSpeech", "definitionEn", "definitionVi", "exampleEn", "exampleVi", tags, "isPublished", "createdAt", "updatedAt")
VALUES
  ('vb2_01','lv_b2','ambiguous','/æmˈbɪɡjuəs/','adjective','Open to more than one interpretation','Mơ hồ, không rõ ràng','The contract wording was ambiguous.','Từ ngữ trong hợp đồng rất mơ hồ.','{}',true,NOW(),NOW()),
  ('vb2_02','lv_b2','eloquent','/ˈeləkwənt/','adjective','Fluent and persuasive in speech','Hùng hồn, lưu loát','She gave an eloquent speech.','Cô ấy có bài phát biểu hùng hồn.','{}',true,NOW(),NOW()),
  ('vb2_03','lv_b2','pragmatic','/præɡˈmætɪk/','adjective','Dealing with things practically','Thực dụng, thực tiễn','We need a pragmatic approach.','Chúng ta cần một cách tiếp cận thực tiễn.','{}',true,NOW(),NOW()),
  ('vb2_04','lv_b2','momentum','/məˈmentəm/','noun','Force or speed of movement','Đà, động lực','The project gained momentum.','Dự án đã có đà phát triển.','{}',true,NOW(),NOW()),
  ('vb2_05','lv_b2','controversial','/ˌkɒntrəˈvɜːʃəl/','adjective','Causing public disagreement','Gây tranh cãi','It was a controversial decision.','Đó là một quyết định gây tranh cãi.','{}',true,NOW(),NOW()),
  ('vb2_06','lv_b2','dedicate','/ˈdedɪkeɪt/','verb','To devote time or effort to something','Cống hiến, dành tặng','She dedicated her life to teaching.','Cô ấy cống hiến cả đời cho việc dạy học.','{}',true,NOW(),NOW()),
  ('vb2_07','lv_b2','anticipate','/ænˈtɪsɪpeɪt/','verb','To expect or predict something','Dự đoán, tiên liệu','We anticipate strong growth.','Chúng tôi dự đoán sự tăng trưởng mạnh.','{}',true,NOW(),NOW()),
  ('vb2_08','lv_b2','inevitable','/ɪnˈevɪtəbl/','adjective','Impossible to avoid or prevent','Không thể tránh khỏi','Change is inevitable.','Sự thay đổi là không thể tránh khỏi.','{}',true,NOW(),NOW()),
  ('vb2_09','lv_b2','mutual','/ˈmjuːtʃuəl/','adjective','Shared by two or more people','Lẫn nhau, tương hỗ','Mutual respect is important.','Sự tôn trọng lẫn nhau rất quan trọng.','{}',true,NOW(),NOW()),
  ('vb2_10','lv_b2','coherent','/kəʊˈhɪərənt/','adjective','Logical and well-structured','Mạch lạc, nhất quán','Please give a coherent explanation.','Hãy đưa ra giải thích mạch lạc.','{}',true,NOW(),NOW())
ON CONFLICT (word, "levelId") DO NOTHING;

-- ============================================
-- LESSONS A1
-- ============================================
INSERT INTO lessons (id, "levelId", type, "titleEn", "titleVi", "descriptionEn", "descriptionVi", "order", "durationMin", "xpReward", content, "isPublished", "createdAt", "updatedAt")
SELECT 'ls_a1_01','lv_a1','VOCABULARY','Greetings & Introductions','Chào hỏi & Giới thiệu bản thân','Learn how to greet people and introduce yourself.','Học cách chào hỏi và giới thiệu bản thân.',1,10,10,'{"intro":"Learn how to greet people.","keyPoints":["Hello / Hi","My name is...","Nice to meet you!"]}'::jsonb,true,NOW(),NOW()
WHERE NOT EXISTS (SELECT 1 FROM lessons WHERE "titleEn"='Greetings & Introductions' AND "levelId"='lv_a1');

INSERT INTO lessons (id, "levelId", type, "titleEn", "titleVi", "descriptionEn", "descriptionVi", "order", "durationMin", "xpReward", content, "isPublished", "createdAt", "updatedAt")
SELECT 'ls_a1_02','lv_a1','GRAMMAR','Present Simple Tense','Thì hiện tại đơn','Used for habits, facts, and routines.','Dùng cho thói quen, sự thật và lịch trình.',2,15,15,'{"intro":"Used for habits and facts.","keyPoints":["I/You/We/They + base verb","He/She/It + verb-s","do/does for questions","Negatives: do not / does not"]}'::jsonb,true,NOW(),NOW()
WHERE NOT EXISTS (SELECT 1 FROM lessons WHERE "titleEn"='Present Simple Tense' AND "levelId"='lv_a1');

INSERT INTO lessons (id, "levelId", type, "titleEn", "titleVi", "descriptionEn", "descriptionVi", "order", "durationMin", "xpReward", content, "isPublished", "createdAt", "updatedAt")
SELECT 'ls_a1_03','lv_a1','VOCABULARY','Numbers 1-100','Số đếm từ 1 đến 100','Learn to count and use numbers in conversation.','Học đếm số và dùng số trong hội thoại.',3,10,10,'{"intro":"Learn to count and use numbers.","keyPoints":["1-10: one to ten","Teens: thirteen, fourteen...","Tens: twenty, thirty, forty...","Compound: twenty-one, thirty-five"]}'::jsonb,true,NOW(),NOW()
WHERE NOT EXISTS (SELECT 1 FROM lessons WHERE "titleEn"='Numbers 1-100' AND "levelId"='lv_a1');

INSERT INTO lessons (id, "levelId", type, "titleEn", "titleVi", "descriptionEn", "descriptionVi", "order", "durationMin", "xpReward", content, "isPublished", "createdAt", "updatedAt")
SELECT 'ls_a1_04','lv_a1','VOCABULARY','Colors & Descriptions','Màu sắc & Mô tả','Basic colors and adjectives to describe things.','Màu sắc cơ bản và tính từ để mô tả sự vật.',4,8,10,'{"intro":"Learn colors and basic adjectives.","keyPoints":["red, blue, green, yellow, white, black","Adjectives before nouns: a red car","Colors as adjectives: the sky is blue"]}'::jsonb,true,NOW(),NOW()
WHERE NOT EXISTS (SELECT 1 FROM lessons WHERE "titleEn"='Colors & Descriptions' AND "levelId"='lv_a1');

INSERT INTO lessons (id, "levelId", type, "titleEn", "titleVi", "descriptionEn", "descriptionVi", "order", "durationMin", "xpReward", content, "isPublished", "createdAt", "updatedAt")
SELECT 'ls_a1_05','lv_a1','VOCABULARY','Family Members','Các thành viên gia đình','Learn vocabulary for family relationships.','Học từ vựng về các quan hệ trong gia đình.',5,10,10,'{"intro":"Family relationship vocabulary.","keyPoints":["Parents: mother/mom, father/dad","Siblings: brother, sister","Grandparents: grandfather, grandmother","Extended: uncle, aunt, cousin"]}'::jsonb,true,NOW(),NOW()
WHERE NOT EXISTS (SELECT 1 FROM lessons WHERE "titleEn"='Family Members' AND "levelId"='lv_a1');

INSERT INTO lessons (id, "levelId", type, "titleEn", "titleVi", "descriptionEn", "descriptionVi", "order", "durationMin", "xpReward", content, "isPublished", "createdAt", "updatedAt")
SELECT 'ls_a1_06','lv_a1','LISTENING','Daily Routines','Hoạt động thường ngày','Practice listening to simple daily life conversations.','Luyện nghe các hội thoại đơn giản về cuộc sống.',6,12,12,'{"intro":"Listening to simple daily life conversations.","keyPoints":["Morning routines","Work and school","Shopping and eating","Free time activities"]}'::jsonb,true,NOW(),NOW()
WHERE NOT EXISTS (SELECT 1 FROM lessons WHERE "titleEn"='Daily Routines' AND "levelId"='lv_a1');

-- ============================================
-- LESSONS B1
-- ============================================
INSERT INTO lessons (id, "levelId", type, "titleEn", "titleVi", "descriptionEn", "descriptionVi", "order", "durationMin", "xpReward", content, "isPublished", "createdAt", "updatedAt")
SELECT 'ls_b1_01','lv_b1','GRAMMAR','Present Perfect Tense','Thì hiện tại hoàn thành','The present perfect connects past and present.','Thì HTHT kết nối quá khứ và hiện tại.',1,20,20,'{"intro":"Connects past and present.","keyPoints":["have/has + past participle","Experience: I have been to Japan","With just/already/yet","For/since: for 3 years, since 2020"]}'::jsonb,true,NOW(),NOW()
WHERE NOT EXISTS (SELECT 1 FROM lessons WHERE "titleEn"='Present Perfect Tense' AND "levelId"='lv_b1');

INSERT INTO lessons (id, "levelId", type, "titleEn", "titleVi", "descriptionEn", "descriptionVi", "order", "durationMin", "xpReward", content, "isPublished", "createdAt", "updatedAt")
SELECT 'ls_b1_02','lv_b1','VOCABULARY','Work & Career Vocabulary','Từ vựng công việc & sự nghiệp','Essential vocabulary for the workplace.','Từ vựng thiết yếu cho môi trường làm việc.',2,15,15,'{"intro":"Essential workplace vocabulary.","keyPoints":["Job roles: manager, colleague, client","Work actions: collaborate, delegate, report","Company vocab: headquarters, deadline, budget","Phrases: work overtime, get promoted"]}'::jsonb,true,NOW(),NOW()
WHERE NOT EXISTS (SELECT 1 FROM lessons WHERE "titleEn"='Work & Career Vocabulary' AND "levelId"='lv_b1');

INSERT INTO lessons (id, "levelId", type, "titleEn", "titleVi", "descriptionEn", "descriptionVi", "order", "durationMin", "xpReward", content, "isPublished", "createdAt", "updatedAt")
SELECT 'ls_b1_03','lv_b1','WRITING','Describing Trends & Changes','Mô tả xu hướng và thay đổi','Language to describe graphs, trends and changes.','Ngôn ngữ để mô tả biểu đồ, xu hướng và thay đổi.',3,25,25,'{"intro":"Language for graphs and changes.","keyPoints":["Rise: go up, rise, climb, increase","Fall: go down, fall, drop, decrease","Stable: remain stable, stay the same","Modifiers: significantly, slightly, gradually"]}'::jsonb,true,NOW(),NOW()
WHERE NOT EXISTS (SELECT 1 FROM lessons WHERE "titleEn"='Describing Trends & Changes' AND "levelId"='lv_b1');

INSERT INTO lessons (id, "levelId", type, "titleEn", "titleVi", "descriptionEn", "descriptionVi", "order", "durationMin", "xpReward", content, "isPublished", "createdAt", "updatedAt")
SELECT 'ls_b1_04','lv_b1','READING','B1 Reading: News Articles','Đọc hiểu B1: Bài báo','Practice reading and understanding news articles.','Luyện đọc và hiểu các bài báo tiếng Anh.',4,20,20,'{"intro":"Practice reading news articles.","keyPoints":["Scanning for key information","Understanding headlines","Identifying main ideas","Inferring meaning from context"]}'::jsonb,true,NOW(),NOW()
WHERE NOT EXISTS (SELECT 1 FROM lessons WHERE "titleEn"='B1 Reading: News Articles' AND "levelId"='lv_b1');

-- ============================================
-- ACHIEVEMENTS
-- ============================================
INSERT INTO achievements (id, type, "nameEn", "nameVi", "descEn", "descVi", "xpReward", condition)
SELECT 'ach_01','STREAK','7-Day Warrior','Chiến binh 7 ngày','Maintain a 7-day learning streak','Duy trì 7 ngày học liên tiếp',50,'{"type":"streak","threshold":7}'::jsonb
WHERE NOT EXISTS (SELECT 1 FROM achievements WHERE "nameEn"='7-Day Warrior');

INSERT INTO achievements (id, type, "nameEn", "nameVi", "descEn", "descVi", "xpReward", condition)
SELECT 'ach_02','STREAK','30-Day Champion','Quán quân 30 ngày','Maintain a 30-day learning streak','Duy trì 30 ngày học liên tiếp',200,'{"type":"streak","threshold":30}'::jsonb
WHERE NOT EXISTS (SELECT 1 FROM achievements WHERE "nameEn"='30-Day Champion');

INSERT INTO achievements (id, type, "nameEn", "nameVi", "descEn", "descVi", "xpReward", condition)
SELECT 'ach_03','VOCABULARY','Word Collector','Nhà sưu tập từ','Learn 100 vocabulary words','Học 100 từ vựng',100,'{"type":"vocabulary","threshold":100}'::jsonb
WHERE NOT EXISTS (SELECT 1 FROM achievements WHERE "nameEn"='Word Collector');

INSERT INTO achievements (id, type, "nameEn", "nameVi", "descEn", "descVi", "xpReward", condition)
SELECT 'ach_04','LESSON_COMPLETE','Quick Learner','Học nhanh','Complete 10 lessons','Hoàn thành 10 bài học',50,'{"type":"lessons","threshold":10}'::jsonb
WHERE NOT EXISTS (SELECT 1 FROM achievements WHERE "nameEn"='Quick Learner');

INSERT INTO achievements (id, type, "nameEn", "nameVi", "descEn", "descVi", "xpReward", condition)
SELECT 'ach_05','QUIZ_PERFECT','Perfect Score','Điểm tuyệt đối','Get 100% on any quiz','Đạt 100% trong bất kỳ quiz nào',75,'{"type":"quiz_score","threshold":100}'::jsonb
WHERE NOT EXISTS (SELECT 1 FROM achievements WHERE "nameEn"='Perfect Score');

INSERT INTO achievements (id, type, "nameEn", "nameVi", "descEn", "descVi", "xpReward", condition)
SELECT 'ach_06','LEVEL_UP','Level Up!','Lên cấp!','Advance to a new CEFR level','Tiến lên cấp độ CEFR mới',150,'{"type":"level_up","threshold":1}'::jsonb
WHERE NOT EXISTS (SELECT 1 FROM achievements WHERE "nameEn"='Level Up!');

-- ============================================
-- VERIFY
-- ============================================
SELECT 'levels' AS tbl, COUNT(*) FROM levels
UNION ALL SELECT 'vocabularies', COUNT(*) FROM vocabularies
UNION ALL SELECT 'lessons', COUNT(*) FROM lessons
UNION ALL SELECT 'achievements', COUNT(*) FROM achievements;
