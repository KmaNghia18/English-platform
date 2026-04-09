const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const CONTENT = {
  "Conditionals": {
    objectives: [
      { en: "Form Type 0, 1, and 2 conditional sentences", vi: "Tạo câu điều kiện loại 0, 1 và 2" },
      { en: "Distinguish real vs. unreal conditions", vi: "Phân biệt điều kiện có thể xảy ra và không có thực" },
      { en: "Use conditionals in everyday conversation", vi: "Dùng câu điều kiện trong hội thoại hàng ngày" },
    ],
    grammar: [
      { en: "Type 0 (always true): If + present, present → If water reaches 100°C, it boils.", vi: "Loại 0 (luôn đúng): If + hiện tại → If water reaches 100°C, it boils. (Nếu nước đạt 100°C, nó sôi.)" },
      { en: "Type 1 (real future): If + present, will → If it rains, I will stay home.", vi: "Loại 1 (tương lai có thể): If + HT, will → If it rains, I will stay home. (Nếu trời mưa, tôi sẽ ở nhà.)" },
      { en: "Type 2 (unreal present): If + past, would → If I had money, I would travel the world.", vi: "Loại 2 (không có thực ở HT): If + QK, would → If I had money, I would travel. (Nếu tôi có tiền, tôi sẽ đi du lịch.)" },
      { en: "The IF clause can come first OR second: I will go if it stops raining.", vi: "Mệnh đề IF có thể đứng trước hoặc sau: I will go if it stops raining." },
    ],
    uses: [
      { en: "Warning: If you don't study, you will fail the exam.", vi: "Cảnh báo: If you don't study, you will fail the exam. (Nếu không học, bạn sẽ trượt kỳ thi.)" },
      { en: "Advice: If I were you, I would apologize.", vi: "Lời khuyên: If I were you, I would apologize. (Nếu tôi là bạn, tôi sẽ xin lỗi.)" },
      { en: "Dreams: If I won the lottery, I would buy a house.", vi: "Ước mơ: If I won the lottery, I would buy a house. (Nếu tôi trúng xổ số, tôi sẽ mua nhà.)" },
    ],
    common_mistakes: [
      { en: "❌ If it will rain, I stay home → ✅ If it rains, I will stay home", vi: "❌ If it will rain → ✅ If it rains (không dùng 'will' trong mệnh đề IF)" },
      { en: "❌ If I would have money → ✅ If I had money (Type 2: dùng quá khứ, không dùng would)", vi: "❌ If I would have money → ✅ If I had money" },
    ],
    mini_dialogues: [
      {
        title: "Hội thoại: Kế hoạch nếu... (Making plans with 'if')",
        turns: [
          { speaker: "Tuan", en: "What will you do if it rains (nếu trời mưa) tomorrow?", vi: "Bạn sẽ làm gì nếu trời mưa vào ngày mai?" },
          { speaker: "Mai", en: "If it rains, I will stay home (ở nhà) and watch movies.", vi: "Nếu trời mưa, tôi sẽ ở nhà xem phim." },
          { speaker: "Tuan", en: "And if it is sunny (nếu trời nắng)?", vi: "Còn nếu trời nắng thì sao?" },
          { speaker: "Mai", en: "Then we will go to the beach (bãi biển)! Bring your sunscreen (kem chống nắng)!", vi: "Thì chúng ta sẽ đi biển! Mang kem chống nắng đi!" },
        ]
      },
    ],
    reading_passage: {
      title_en: "If I Could Change One Thing", title_vi: "Nếu tôi có thể thay đổi một điều",
      lines: [
        { en: "If I could (nếu tôi có thể) change one thing in the world, what would it be?", vi: "Nếu tôi có thể thay đổi một điều trong thế giới, điều đó sẽ là gì?" },
        { en: "If there were no pollution (nếu không có ô nhiễm), people would live healthier lives.", vi: "Nếu không có ô nhiễm, người ta sẽ sống lành mạnh hơn." },
        { en: "If everyone had clean water (nước sạch), fewer people would get sick.", vi: "Nếu mọi người có nước sạch, ít người bị bệnh hơn." },
        { en: "If I had the power (quyền năng), I would make education (giáo dục) free for everyone.", vi: "Nếu tôi có quyền năng, tôi sẽ làm giáo dục miễn phí cho tất cả." },
        { en: "What would YOU change if you had the chance? (cơ hội)", vi: "Bạn sẽ thay đổi gì nếu bạn có cơ hội?" },
      ]
    }
  },

  "Passive": {
    objectives: [
      { en: "Form passive voice in all major tenses", vi: "Tạo câu bị động ở các thì chính" },
      { en: "Know WHEN to use passive vs active", vi: "Biết KHI NÀO dùng bị động vs chủ động" },
      { en: "Use passive naturally in writing and speaking", vi: "Dùng câu bị động tự nhiên khi viết và nói" },
    ],
    grammar: [
      { en: "Formula: BE (is/was/will be) + past participle (V3)", vi: "Công thức: BE (is/was/will be) + quá khứ phân từ (V3)" },
      { en: "Present: The letter IS WRITTEN. (Bức thư được viết.)", vi: "Hiện tại: The letter IS WRITTEN. (Bức thư được viết.)" },
      { en: "Past: The cake WAS EATEN. (Cái bánh đã bị ăn.)", vi: "Quá khứ: The cake WAS EATEN. (Cái bánh đã bị ăn mất.)" },
      { en: "Future: The bridge WILL BE BUILT. (Cây cầu sẽ được xây.)", vi: "Tương lai: The bridge WILL BE BUILT. (Cây cầu sẽ được xây.)" },
      { en: "By + agent: The novel was written BY Nguyen Du.", vi: "By + tác nhân: The novel was written BY Nguyen Du. (Tiểu thuyết được viết BỞI Nguyễn Du.)" },
    ],
    uses: [
      { en: "Unknown doer: My phone was stolen. (Don't know who)", vi: "Không biết ai làm: My phone was stolen. (Điện thoại tôi bị mất cắp — không biết ai.)" },
      { en: "Unimportant doer: Rice is grown in Vietnam. (Focus on rice, not farmers)", vi: "Người làm không quan trọng: Rice is grown in Vietnam. (Lúa được trồng ở VN.)" },
      { en: "Formal/news: A new law has been passed. / The CEO was fired.", vi: "Tin tức/trang trọng: A new law has been passed. (Một luật mới đã được thông qua.)" },
    ],
    common_mistakes: [
      { en: "❌ The letter was wrote → ✅ The letter was written (use V3)", vi: "❌ was wrote → ✅ was written (phải dùng V3, không phải V2)" },
      { en: "❌ It is builded → ✅ It is built (build is irregular: build-built-built)", vi: "❌ is builded → ✅ is built (build bất quy tắc)" },
    ],
    mini_dialogues: [
      {
        title: "Hội thoại: Tin tức (News report)",
        turns: [
          { speaker: "Reporter", en: "A new hospital (bệnh viện mới) will be built (sẽ được xây) in this area.", vi: "Một bệnh viện mới sẽ được xây dựng ở khu vực này." },
          { speaker: "Resident", en: "When will it be completed (hoàn thành)?", vi: "Khi nào nó sẽ được hoàn thành?" },
          { speaker: "Reporter", en: "It is expected to be finished (dự kiến hoàn thành) by 2026.", vi: "Dự kiến hoàn thành vào năm 2026." },
          { speaker: "Resident", en: "Will local workers be hired (tuyển dụng)?", vi: "Họ có tuyển dụng lao động địa phương không?" },
          { speaker: "Reporter", en: "Yes, 500 jobs will be created (sẽ được tạo ra)!", vi: "Có, 500 việc làm sẽ được tạo ra!" },
        ]
      },
    ],
    reading_passage: {
      title_en: "How Rice is Grown in Vietnam", title_vi: "Lúa được trồng như thế nào ở Việt Nam",
      lines: [
        { en: "Rice (lúa gạo) is grown (được trồng) in many parts of Vietnam.", vi: "Lúa gạo được trồng ở nhiều vùng của Việt Nam." },
        { en: "First, the fields are plowed (được cày) and flooded (được ngập nước).", vi: "Đầu tiên, đồng ruộng được cày và ngập nước." },
        { en: "Then, rice seeds are planted (được gieo) by farmers.", vi: "Sau đó, hạt lúa được gieo bởi nông dân." },
        { en: "After 3-4 months, the rice is harvested (được thu hoạch).", vi: "Sau 3-4 tháng, lúa được thu hoạch." },
        { en: "The rice is then cleaned, packaged (đóng gói) and sold (bán) across Vietnam and the world.", vi: "Lúa được làm sạch, đóng gói và bán khắp Việt Nam và thế giới." },
      ]
    }
  },

  "Reported Speech": {
    objectives: [
      { en: "Convert direct speech to reported speech", vi: "Chuyển lời nói trực tiếp sang gián tiếp" },
      { en: "Apply tense backshift correctly", vi: "Áp dụng lùi thì đúng cách" },
      { en: "Report questions and commands", vi: "Thuật lại câu hỏi và mệnh lệnh" },
    ],
    grammar: [
      { en: "Statement: She said, 'I am tired.' → She said (that) she WAS tired.", vi: "Câu trần thuật: She said, 'I am tired.' → She said that she WAS tired. (Cô ấy nói cô ấy mệt.)" },
      { en: "Tense backshift: am/is → was | will → would | can → could | have → had", vi: "Lùi thì: am/is→was | will→would | can→could | have→had" },
      { en: "Question: He asked, 'Where do you live?' → He asked where I LIVED.", vi: "Câu hỏi: He asked, 'Where do you live?' → He asked where I LIVED." },
      { en: "Command: She said, 'Close the door!' → She told me TO CLOSE the door.", vi: "Mệnh lệnh: 'Close the door!' → She told me TO CLOSE the door." },
      { en: "Time expressions: today→that day | tomorrow→the next day | yesterday→the day before", vi: "Thay đổi thời gian: today→that day | tomorrow→the next day | yesterday→the day before" },
    ],
    mini_dialogues: [
      {
        title: "Hội thoại: Truyền tin nhắn (Passing a message)",
        turns: [
          { speaker: "Lan", en: "What did Tom say? (Tom đã nói gì?)", vi: "Tom đã nói gì?" },
          { speaker: "Nam", en: "He said he would be late (anh ấy sẽ trễ). He said the traffic was bad (giao thông tệ).", vi: "Anh ấy nói anh sẽ trễ. Anh ấy nói giao thông tệ lắm." },
          { speaker: "Lan", en: "Did he say when he would arrive? (Anh ấy có nói khi nào đến không?)", vi: "Anh ấy có nói khi nào đến không?" },
          { speaker: "Nam", en: "He said he would arrive (sẽ đến) at 7 pm.", vi: "Anh ấy nói sẽ đến lúc 7 giờ tối." },
        ]
      },
    ],
    reading_passage: {
      title_en: "A Job Interview Report", title_vi: "Báo cáo buổi phỏng vấn xin việc",
      lines: [
        { en: "After the interview, Mai told her friend about it.", vi: "Sau buổi phỏng vấn, Mai kể cho bạn nghe." },
        { en: "She said the interviewer had asked (đã hỏi) about her experience.", vi: "Cô nói người phỏng vấn đã hỏi về kinh nghiệm của cô." },
        { en: "She said she had told (đã nói) him she had 3 years of experience.", vi: "Cô nói cô đã nói với ông rằng cô có 3 năm kinh nghiệm." },
        { en: "The interviewer told her they would contact (sẽ liên hệ) her within a week.", vi: "Người phỏng vấn nói với cô họ sẽ liên hệ trong vòng một tuần." },
        { en: "Mai said she felt confident (tự tin) but nervous (hồi hộp) at the same time.", vi: "Mai nói cô cảm thấy tự tin nhưng hồi hộp cùng một lúc." },
      ]
    }
  },

  "Phrasal Verbs": {
    objectives: [
      { en: "Learn 20+ common phrasal verbs", vi: "Học 20+ phrasal verb (cụm động từ) thông dụng" },
      { en: "Understand separable vs inseparable phrasal verbs", vi: "Hiểu phrasal verb tách được và không tách được" },
      { en: "Use phrasal verbs naturally in conversation", vi: "Dùng phrasal verb tự nhiên trong hội thoại" },
    ],
    vocabulary: [
      { en: "wake up (thức dậy) — I wake up at 6 every day.", vi: "wake up = thức dậy — I wake up at 6. (Tôi thức dậy lúc 6.)" },
      { en: "get up (ra khỏi giường) — He gets up slowly in the morning.", vi: "get up = ra khỏi giường — He gets up slowly. (Anh ấy dậy từ từ.)" },
      { en: "turn on (bật lên) — Turn on the TV, please.", vi: "turn on = bật lên — Turn on the TV. (Bật TV lên.)" },
      { en: "turn off (tắt đi) — Turn off the lights when you leave.", vi: "turn off = tắt đi — Turn off the lights. (Tắt đèn đi.)" },
      { en: "give up (từ bỏ) — Never give up your dreams!", vi: "give up = từ bỏ — Never give up! (Đừng bao giờ từ bỏ!)" },
      { en: "look up (tra cứu) — Look up the word in a dictionary.", vi: "look up = tra cứu — Look it up in a dictionary. (Tra nó trong từ điển.)" },
      { en: "run out of (hết) — We ran out of milk.", vi: "run out of = hết — We ran out of milk. (Chúng tôi hết sữa rồi.)" },
      { en: "put off (trì hoãn) — Don't put off your homework!", vi: "put off = trì hoãn — Don't put it off! (Đừng trì hoãn nữa!)" },
      { en: "find out (phát hiện) — I found out the truth.", vi: "find out = phát hiện ra — I found out the truth. (Tôi phát hiện ra sự thật.)" },
      { en: "look after (chăm sóc) — She looks after her grandmother.", vi: "look after = chăm sóc — She looks after her grandmother. (Cô ấy chăm sóc bà.)" },
      { en: "get on with (hòa thuận) — I get on well with my colleagues.", vi: "get on with = hòa thuận — I get on well with colleagues. (Tôi hòa thuận với đồng nghiệp.)" },
      { en: "call off (hủy bỏ) — They called off the meeting.", vi: "call off = hủy bỏ — They called off the meeting. (Họ hủy cuộc họp.)" },
    ],
    grammar: [
      { en: "Separable: Turn it ON / Turn ON the TV (both OK)", vi: "Tách được: Turn it ON ✅ / Turn ON the TV ✅ (đều đúng)" },
      { en: "Inseparable: Look AFTER her ✅ / Look her AFTER ❌", vi: "Không tách được: Look AFTER her ✅ / Look her AFTER ❌" },
      { en: "With pronoun: always use pronoun in the middle: Turn it off ✅ / Turn off it ❌", vi: "Với đại từ: luôn đặt đại từ ở giữa: Turn it off ✅ / Turn off it ❌" },
    ],
    mini_dialogues: [
      {
        title: "Hội thoại: Dùng phrasal verbs hàng ngày",
        turns: [
          { speaker: "Mom", en: "Wake up (thức dậy)! You're going to be late!", vi: "Dậy đi! Con sắp trễ học rồi!" },
          { speaker: "Son", en: "OK, I'm getting up (đang dậy)! Can you turn on (bật) the light?", vi: "Được rồi, con đang dậy đây! Mẹ bật đèn lên được không?" },
          { speaker: "Mom", en: "It's already on! And don't forget to turn off (tắt) the fan.", vi: "Bật rồi! Và đừng quên tắt quạt đi." },
          { speaker: "Son", en: "Sure! Mom, we ran out of (hết) toothpaste!", vi: "Được! Mẹ ơi, kem đánh răng hết rồi!" },
        ]
      },
    ],
    reading_passage: {
      title_en: "Don't Give Up!", title_vi: "Đừng bỏ cuộc!",
      lines: [
        { en: "Learning English is not easy, but don't give up (đừng từ bỏ)!", vi: "Học tiếng Anh không dễ, nhưng đừng bỏ cuộc!" },
        { en: "When you come across (gặp phải) a new word, look it up (tra cứu) in a dictionary.", vi: "Khi gặp từ mới, hãy tra nó trong từ điển." },
        { en: "Put aside (để dành) 30 minutes every day to study.", vi: "Dành ra 30 phút mỗi ngày để học." },
        { en: "Don't put off (đừng trì hoãn) your practice. Do it now!", vi: "Đừng trì hoãn việc luyện tập. Làm ngay bây giờ!" },
        { en: "If you carry on (tiếp tục), you will find out (sẽ phát hiện ra) that English gets easier every day.", vi: "Nếu bạn tiếp tục, bạn sẽ thấy tiếng Anh ngày càng dễ hơn." },
      ]
    }
  },

  "Idioms": {
    objectives: [
      { en: "Learn 15+ common English idioms", vi: "Học 15+ thành ngữ tiếng Anh thông dụng" },
      { en: "Understand that idioms cannot be translated literally", vi: "Hiểu rằng thành ngữ không thể dịch từng từ một" },
      { en: "Use idioms naturally in conversation", vi: "Dùng thành ngữ tự nhiên trong hội thoại" },
    ],
    vocabulary: [
      { en: "break a leg (chúc may mắn) — Break a leg at your exam!", vi: "break a leg = chúc may mắn (KHÔNG phải 'gãy chân') — Break a leg! (Chúc may mắn!)" },
      { en: "hit the nail on the head (nói đúng trọng tâm) — You hit the nail on the head!", vi: "hit the nail on the head = nói đúng trọng tâm — You hit the nail on the head!" },
      { en: "under the weather (cảm thấy không khỏe) — I'm feeling under the weather today.", vi: "under the weather = không khỏe — I'm feeling under the weather. (Tôi cảm thấy không khỏe.)" },
      { en: "bite off more than you can chew (cắn nhiều hơn có thể nhai = nhận quá nhiều việc)", vi: "bite off more than you can chew = nhận quá nhiều việc không làm nổi" },
      { en: "the ball is in your court (quyết định thuộc về bạn) — I've done my part. The ball is in your court.", vi: "the ball is in your court = bạn là người quyết định — Quyết định thuộc về bạn." },
      { en: "costs an arm and a leg (rất đắt) — That car costs an arm and a leg!", vi: "costs an arm and a leg = rất đắt — Cái xe đó đắt kinh khủng!" },
      { en: "beat around the bush (nói vòng vo) — Stop beating around the bush — just say it!", vi: "beat around the bush = nói vòng vo — Đừng nói vòng vo nữa — nói thẳng đi!" },
      { en: "once in a blue moon (rất hiếm khi) — I eat fast food once in a blue moon.", vi: "once in a blue moon = rất hiếm khi — Tôi ăn fast food rất hiếm khi." },
      { en: "hit the books (bắt đầu học) — I need to hit the books — exams are next week.", vi: "hit the books = bắt đầu học chăm chỉ — Tôi cần học thôi — thi tuần sau rồi." },
      { en: "spill the beans (tiết lộ bí mật) — Don't spill the beans — it's a surprise!", vi: "spill the beans = tiết lộ bí mật — Đừng nói ra — đó là bất ngờ!" },
    ],
    grammar: [
      { en: "Idioms are fixed expressions — DO NOT change the words!", vi: "Thành ngữ là cụm từ cố định — KHÔNG thay đổi từ ngữ!" },
      { en: "❌ 'break a leg' ≠ 'break legs' — must use exactly as learned", vi: "❌ Không nói 'break a leg' thành 'break legs' — phải dùng đúng cụm từ" },
      { en: "Context matters: 'I'm buying time' = delaying, NOT shopping for time", vi: "Ngữ cảnh quan trọng: 'I'm buying time' = đang câu giờ, KHÔNG phải mua thời gian" },
    ],
    mini_dialogues: [
      {
        title: "Hội thoại: Dùng thành ngữ trong hội thoại",
        turns: [
          { speaker: "A", en: "I'm trying to learn 100 words a day. (Tôi đang cố học 100 từ mỗi ngày.)", vi: "Tôi đang cố học 100 từ mỗi ngày." },
          { speaker: "B", en: "Isn't that biting off more than you can chew? (Bạn không nhận quá nhiều làm không nổi sao?)", vi: "Bạn không nhận quá nhiều làm không nổi sao?" },
          { speaker: "A", en: "Maybe... I'm feeling a bit under the weather (không khỏe) too.", vi: "Có thể... Tôi cũng cảm thấy không khỏe lắm." },
          { speaker: "B", en: "Rest first! The ball is in your court. (Quyết định là của bạn.) Don't overdo it!", vi: "Nghỉ ngơi trước đã! Quyết định là của bạn. Đừng cố quá sức!" },
        ]
      },
    ],
    reading_passage: {
      title_en: "English Idioms in Real Life", title_vi: "Thành ngữ tiếng Anh trong cuộc sống",
      lines: [
        { en: "Idioms (thành ngữ) make English colorful and natural. Native speakers use them all the time.", vi: "Thành ngữ làm tiếng Anh phong phú và tự nhiên. Người bản ngữ dùng chúng mọi lúc." },
        { en: "For example: 'It's raining cats and dogs' (mưa như trút nước) means it's raining very hard.", vi: "Ví dụ: 'It's raining cats and dogs' nghĩa là mưa rất to." },
        { en: "'Get cold feet' (chùn bước) means to suddenly feel nervous and change your mind.", vi: "'Get cold feet' nghĩa là đột nhiên cảm thấy lo lắng và đổi ý." },
        { en: "'Every cloud has a silver lining' (trong cái khó ló cái khôn) means something good comes from every bad situation.", vi: "'Every cloud has a silver lining' = trong cái khó ló cái khôn." },
        { en: "Learning idioms one by one (từng cái một) helps you sound more fluent (thành thạo).", vi: "Học thành ngữ từng cái một giúp bạn nói lưu loát hơn." },
      ]
    }
  },

  "Academic Vocabulary": {
    objectives: [
      { en: "Learn 20+ academic and formal words", vi: "Học 20+ từ học thuật và trang trọng" },
      { en: "Use academic vocabulary in essays and reports", vi: "Dùng từ học thuật trong bài luận và báo cáo" },
      { en: "Paraphrase common words with academic equivalents", vi: "Diễn đạt lại từ thông thường bằng từ học thuật" },
    ],
    vocabulary: [
      { en: "analyze (phân tích) — Analyze the data carefully.", vi: "analyze = phân tích — Phân tích dữ liệu cẩn thận." },
      { en: "demonstrate (chứng minh) — The study demonstrates the effects.", vi: "demonstrate = chứng minh/trình bày — Nghiên cứu chứng minh những tác động." },
      { en: "significant (quan trọng/đáng kể) — There is a significant difference.", vi: "significant = quan trọng/đáng kể — There is a significant difference. (Có sự khác biệt đáng kể.)" },
      { en: "indicate (chỉ ra) — The results indicate that...", vi: "indicate = chỉ ra — The results indicate that... (Kết quả chỉ ra rằng...)" },
      { en: "furthermore (hơn nữa/ngoài ra) — Furthermore, the study shows...", vi: "furthermore = hơn nữa — Furthermore, the study shows... (Hơn nữa, nghiên cứu cho thấy...)" },
      { en: "however (tuy nhiên) — The results are good. However, more research is needed.", vi: "however = tuy nhiên — The results are good. However, more research is needed." },
      { en: "therefore (vì vậy/do đó) — Therefore, we can conclude that...", vi: "therefore = vì vậy/do đó — Therefore, we can conclude... (Do đó, ta có thể kết luận...)" },
      { en: "nevertheless (mặc dù vậy) — Nevertheless, the benefits outweigh the risks.", vi: "nevertheless = mặc dù vậy — Nevertheless, benefits outweigh risks." },
      { en: "assess (đánh giá) — We need to assess the impact.", vi: "assess = đánh giá — We need to assess the impact. (Chúng ta cần đánh giá tác động.)" },
      { en: "constitute (tạo thành/cấu thành) — These factors constitute the main problem.", vi: "constitute = tạo thành — These factors constitute the main problem. (Những yếu tố này tạo thành vấn đề chính.)" },
    ],
    grammar: [
      { en: "Academic writing uses PASSIVE VOICE more: 'It was found that...' / 'The data shows...'", vi: "Văn học thuật dùng nhiều câu bị động: 'It was found that...' (Người ta nhận thấy rằng...)" },
      { en: "Hedging language: 'may', 'might', 'tend to', 'appear to' — avoid certainty", vi: "Ngôn ngữ dè dặt: 'may', 'might' — tránh khẳng định chắc chắn quá" },
      { en: "Avoid: very good → excellent | very bad → poor | a lot of → numerous/considerable", vi: "Tránh: very good→excellent | very bad→poor | a lot of→numerous" },
    ],
    mini_dialogues: [
      {
        title: "Hội thoại: Thảo luận học thuật (Academic discussion)",
        turns: [
          { speaker: "Prof", en: "What does the data indicate (chỉ ra)?", vi: "Dữ liệu chỉ ra điều gì?" },
          { speaker: "Student", en: "It demonstrates (chứng minh) a significant (đáng kể) increase in productivity.", vi: "Nó chứng minh sự tăng đáng kể về năng suất." },
          { speaker: "Prof", en: "However (tuy nhiên), we must assess (đánh giá) the methodology.", vi: "Tuy nhiên, chúng ta phải đánh giá phương pháp nghiên cứu." },
          { speaker: "Student", en: "Furthermore (hơn nữa), there may be other factors to consider.", vi: "Hơn nữa, có thể có các yếu tố khác cần xem xét." },
        ]
      },
    ],
    reading_passage: {
      title_en: "The Impact of Technology on Education", title_vi: "Tác động của công nghệ đối với giáo dục",
      lines: [
        { en: "Technology has significantly (đáng kể) transformed (thay đổi) modern education.", vi: "Công nghệ đã làm thay đổi đáng kể nền giáo dục hiện đại." },
        { en: "Studies indicate (chỉ ra) that students who use digital tools perform better.", vi: "Các nghiên cứu chỉ ra rằng học sinh dùng công cụ số học tốt hơn." },
        { en: "However (tuy nhiên), there are significant (đáng kể) challenges to overcome (vượt qua).", vi: "Tuy nhiên, có những thách thức đáng kể cần vượt qua." },
        { en: "Furthermore (hơn nữa), not all students have access (tiếp cận) to technology.", vi: "Hơn nữa, không phải học sinh nào cũng có thể tiếp cận công nghệ." },
        { en: "Therefore (do đó), educators must assess (đánh giá) each student's needs carefully.", vi: "Do đó, giáo viên phải đánh giá nhu cầu của từng học sinh cẩn thận." },
      ]
    }
  },

  "Discourse Markers": {
    objectives: [
      { en: "Use linking words to connect ideas smoothly", vi: "Dùng từ nối để kết nối ý tưởng mượt mà" },
      { en: "Structure arguments with discourse markers", vi: "Cấu trúc lập luận với từ nối" },
      { en: "Sound more fluent and coherent when speaking", vi: "Nghe lưu loát và mạch lạc hơn khi nói" },
    ],
    vocabulary: [
      { en: "Firstly... Secondly... Finally... (Đầu tiên... Thứ hai... Cuối cùng...)", vi: "Firstly=Đầu tiên, Secondly=Thứ hai, Finally=Cuối cùng" },
      { en: "In addition / Moreover / Furthermore (Hơn nữa/Ngoài ra)", vi: "In addition / Moreover / Furthermore = Hơn nữa / Ngoài ra" },
      { en: "However / Nevertheless / On the other hand (Tuy nhiên / Mặt khác)", vi: "However / Nevertheless / On the other hand = Tuy nhiên / Mặt khác" },
      { en: "As a result / Therefore / Consequently (Kết quả là / Vì vậy)", vi: "As a result / Therefore / Consequently = Kết quả là / Vì vậy" },
      { en: "In conclusion / To sum up / In summary (Tóm lại / Kết luận)", vi: "In conclusion / To sum up = Tóm lại / Kết luận" },
      { en: "For example / For instance / Such as (Ví dụ như)", vi: "For example / For instance / Such as = Ví dụ như" },
      { en: "Although / Even though / Despite (Mặc dù / Dù cho)", vi: "Although / Even though / Despite = Mặc dù / Dù cho" },
      { en: "In other words / That is to say (Nói cách khác)", vi: "In other words / That is to say = Nói cách khác" },
    ],
    grammar: [
      { en: "Contrast: However (start sentence) vs. although (start clause): However, it rained. / Although it rained, we went.", vi: "Tương phản: However (đầu câu) / Although (đầu mệnh đề): However, it rained. / Although it rained, we went." },
      { en: "Adding: In addition, Furthermore — always followed by comma", vi: "Bổ sung: In addition,... / Furthermore,... — luôn có dấu phẩy sau" },
      { en: "Result: As a result, / Therefore, / Consequently, — begin new sentence", vi: "Kết quả: As a result, / Therefore, / Consequently, — bắt đầu câu mới" },
    ],
    mini_dialogues: [
      {
        title: "Hội thoại: Tranh luận có cấu trúc (Structured argument)",
        turns: [
          { speaker: "A", en: "Firstly (đầu tiên), social media has many benefits for communication.", vi: "Đầu tiên, mạng xã hội có nhiều lợi ích cho giao tiếp." },
          { speaker: "B", en: "However (tuy nhiên), it also causes (gây ra) addiction (nghiện) and anxiety (lo âu).", vi: "Tuy nhiên, nó cũng gây nghiện và lo âu." },
          { speaker: "A", en: "That's true. Nevertheless (mặc dù vậy), the benefits outweigh (nhiều hơn) the risks.", vi: "Đúng vậy. Mặc dù vậy, lợi ích nhiều hơn rủi ro." },
          { speaker: "B", en: "In conclusion (tóm lại), we need to use it responsibly (có trách nhiệm).", vi: "Tóm lại, chúng ta cần dùng có trách nhiệm." },
        ]
      },
    ],
    reading_passage: {
      title_en: "The Benefits and Drawbacks of Remote Work", title_vi: "Lợi ích và bất lợi của làm việc từ xa",
      lines: [
        { en: "Remote work has become increasingly (ngày càng) popular. Firstly (đầu tiên), it saves commute time (thời gian đi lại).", vi: "Làm việc từ xa ngày càng phổ biến. Đầu tiên, nó tiết kiệm thời gian đi lại." },
        { en: "Furthermore (hơn nữa), employees have more flexibility (linh hoạt) in their schedules.", vi: "Hơn nữa, nhân viên linh hoạt hơn trong lịch trình của họ." },
        { en: "However (tuy nhiên), remote work can lead to (dẫn đến) isolation (cô lập).", vi: "Tuy nhiên, làm việc từ xa có thể dẫn đến sự cô lập." },
        { en: "In addition (ngoài ra), communication (giao tiếp) with colleagues can be more difficult.", vi: "Ngoài ra, giao tiếp với đồng nghiệp có thể khó khăn hơn." },
        { en: "In conclusion (tóm lại), remote work works best when employees are self-disciplined (kỷ luật tự giác).", vi: "Tóm lại, làm việc từ xa hiệu quả nhất khi nhân viên có kỷ luật tự giác." },
      ]
    }
  },

  "Hedging": {
    objectives: [
      { en: "Use hedging language to sound academic and careful", vi: "Dùng ngôn ngữ dè dặt để nghe học thuật và cẩn thận" },
      { en: "Avoid overstatements with: may, might, tend to, seem", vi: "Tránh nói quá chắc chắn với: may, might, tend to, seem" },
      { en: "Hedge opinions and claims appropriately", vi: "Giảm nhẹ ý kiến và khẳng định đúng mức" },
    ],
    vocabulary: [
      { en: "may / might (có thể) — This may cause problems. (Điều này có thể gây ra vấn đề.)", vi: "may/might = có thể — This may cause problems." },
      { en: "seem / appear (có vẻ) — The results seem promising.", vi: "seem/appear = có vẻ — The results seem promising. (Kết quả có vẻ đầy hứa hẹn.)" },
      { en: "tend to (có xu hướng) — Students tend to perform better with feedback.", vi: "tend to = có xu hướng — Students tend to perform better with feedback." },
      { en: "suggest / indicate (gợi ý / chỉ ra) — The data suggests a link.", vi: "suggest/indicate = gợi ý/chỉ ra — The data suggests a link. (Dữ liệu gợi ý có sự liên kết.)" },
      { en: "approximately / around / about (khoảng) — approximately 50% of respondents", vi: "approximately/around/about = khoảng — approximately 50% of respondents (khoảng 50%)" },
      { en: "in some cases (trong một số trường hợp) — In some cases, this approach fails.", vi: "in some cases = trong một số trường hợp" },
      { en: "It is possible that... (Có thể là...) — It is possible that the findings are biased.", vi: "It is possible that... = Có thể là... — Có thể kết quả bị thiên vị." },
    ],
    grammar: [
      { en: "Strong statement: 'The drug cures cancer.' → Hedged: 'The drug may help treat cancer.'", vi: "Khẳng định mạnh: 'The drug cures cancer.' → Dè dặt: 'The drug may help treat cancer.'" },
      { en: "Strong: 'All students fail.' → Hedged: 'Students tend to struggle with this topic.'", vi: "Khẳng định: 'All students fail.' → Dè dặt: 'Students tend to struggle with this.'" },
    ],
    mini_dialogues: [
      {
        title: "Hội thoại: Thảo luận nghiên cứu (Research discussion)",
        turns: [
          { speaker: "Dr. A", en: "The new treatment may (có thể) reduce symptoms by 40%.", vi: "Phương pháp điều trị mới có thể giảm triệu chứng 40%." },
          { speaker: "Dr. B", en: "It appears (có vẻ) effective, but we need more research.", vi: "Có vẻ hiệu quả, nhưng chúng ta cần nghiên cứu thêm." },
          { speaker: "Dr. A", en: "The data suggests (gợi ý) a strong correlation.", vi: "Dữ liệu gợi ý có mối tương quan mạnh." },
          { speaker: "Dr. B", en: "In some cases (trong một số trường hợp), results tend to (có xu hướng) vary.", vi: "Trong một số trường hợp, kết quả có xu hướng biến đổi." },
        ]
      },
    ],
    reading_passage: {
      title_en: "Climate Change: What We Know", title_vi: "Biến đổi khí hậu: Những gì chúng ta biết",
      lines: [
        { en: "Global temperatures appear to (có vẻ) be rising at an unprecedented rate.", vi: "Nhiệt độ toàn cầu có vẻ đang tăng ở mức chưa từng thấy." },
        { en: "This may (có thể) be caused by increased greenhouse gas emissions.", vi: "Điều này có thể do lượng khí nhà kính tăng gây ra." },
        { en: "Studies suggest (gợi ý) that oceans could rise by 1-2 meters by 2100.", vi: "Các nghiên cứu gợi ý rằng đại dương có thể dâng 1-2 mét vào năm 2100." },
        { en: "It seems (có vẻ) that immediate action is necessary to limit damage.", vi: "Có vẻ như cần hành động ngay để hạn chế thiệt hại." },
        { en: "In some cases (trong một số trường hợp), the effects may already be irreversible (không thể đảo ngược).", vi: "Trong một số trường hợp, tác động có thể đã không thể đảo ngược." },
      ]
    }
  },
};

async function main() {
  console.log("🌱 Seeding B1/B2/C1 missing lessons...");
  const lessons = await prisma.lesson.findMany({ include: { level: true } });
  let updated = 0;

  for (const lesson of lessons) {
    let match = null;
    for (const [key, val] of Object.entries(CONTENT)) {
      if (lesson.titleEn.toLowerCase().includes(key.toLowerCase())) {
        let existing = {};
        try { existing = JSON.parse(lesson.content || "{}"); } catch {}
        if (existing.vocabulary && existing.vocabulary.length > 0) continue;
        if (existing.grammar && existing.grammar.length > 0) continue;
        match = val;
        break;
      }
    }
    if (!match) continue;

    await prisma.lesson.update({
      where: { id: lesson.id },
      data: { content: JSON.stringify(match) },
    });
    updated++;
    console.log(`  ✓ [${lesson.level?.code}] ${lesson.titleEn}`);
  }

  console.log(`\n✅ Updated ${updated} lessons`);
}

main().catch(e => { console.error(e); process.exit(1); }).finally(() => prisma.$disconnect());
