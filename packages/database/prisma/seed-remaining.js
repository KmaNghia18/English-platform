const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// Generic high-quality content for skills-based lessons + remaining topic lessons
const CONTENT = {
  "Listening": {
    objectives: [
      { en: "Develop active listening strategies for English audio", vi: "Phát triển chiến lược nghe chủ động cho audio tiếng Anh" },
      { en: "Identify key information: who, what, where, when, why", vi: "Xác định thông tin chính: ai, cái gì, ở đâu, khi nào, tại sao" },
      { en: "Understand natural speech with contractions and reductions", vi: "Hiểu lời nói tự nhiên với dạng rút gọn" },
    ],
    vocabulary: [
      { en: "I'm going to = gonna (đang đi/sắp) — I'm gonna go now.", vi: "going to → gonna — I'm gonna go. (Tôi sắp đi.)" },
      { en: "want to = wanna (muốn) — Do you wanna come?", vi: "want to → wanna — Do you wanna come? (Bạn có muốn đến không?)" },
      { en: "don't know = dunno (không biết) — I dunno! (informal)", vi: "don't know → dunno — I dunno! (Tôi không biết! — thân mật)" },
      { en: "what are you = whatcha (bạn đang làm gì) — Whatcha doing?", vi: "what are you → whatcha — Whatcha doing? (Bạn đang làm gì?)" },
      { en: "gist (ý chính) — Listen for the gist first, details later.", vi: "gist = ý chính — Nghe ý chính trước, chi tiết sau." },
      { en: "inference (suy luận) — Make inferences from context.", vi: "inference = suy luận — Suy luận từ ngữ cảnh." },
      { en: "stressed word (từ được nhấn mạnh) — Key words are always stressed.", vi: "stressed word = từ được nhấn mạnh — Từ quan trọng luôn được nhấn mạnh." },
    ],
    grammar: [
      { en: "Contractions in speech: I am → I'm | they are → they're | would have → would've", vi: "Dạng rút gọn: I am→I'm | they are→they're | would have→would've" },
      { en: "Linking sounds: 'an apple' sounds like 'anapple' | 'get out' sounds like 'gedout'", vi: "Nối âm: 'an apple' nghe như 'anapple' | liền từ với nhau khi nói nhanh" },
      { en: "Dropped sounds: 'going to' → 'gonna' | 'because' → ''cause' in fast speech", vi: "Âm bị bỏ: 'going to'→'gonna' | 'because'→''cause' trong lời nói nhanh" },
    ],
    study_tips: [
      { en: "Listen DAILY — even 10 minutes helps. Use podcasts, YouTube, movies.", vi: "Nghe HÀNG NGÀY — dù 10 phút cũng có ích. Dùng podcast, YouTube, phim." },
      { en: "First listen: get the GIST. Second listen: catch the DETAILS.", vi: "Lần nghe đầu: nắm ý CHÍNH. Lần nghe hai: bắt CHI TIẾT." },
      { en: "Use English subtitles (not Vietnamese!) to train your ear and eye together.", vi: "Dùng phụ đề tiếng Anh (không phải tiếng Việt!) để luyện tai và mắt cùng lúc." },
      { en: "Shadowing: listen and repeat immediately — great for pronunciation too!", vi: "Shadowing: nghe và lặp lại ngay — cũng rất tốt cho phát âm!" },
    ],
    mini_dialogues: [
      {
        title: "Hội thoại: Nghe tin nhắn thoại (Listening to a voicemail)",
        turns: [
          { speaker: "Voicemail", en: "Hi, this is (đây là) Dr. Nguyen. I'm calling about your appointment (lịch hẹn) on Thursday.", vi: "Xin chào, đây là bác sĩ Nguyễn. Tôi gọi về lịch hẹn của bạn vào thứ Năm." },
          { speaker: "Voicemail", en: "Could you call back (gọi lại) as soon as possible (càng sớm càng tốt)? Thank you.", vi: "Bạn có thể gọi lại sớm nhất có thể không? Cảm ơn." },
          { speaker: "Person", en: "Who called? (Ai gọi?) Oh — Dr. Nguyen! I need to call back (gọi lại)!", vi: "Ai gọi vậy? Ồ — bác sĩ Nguyễn! Tôi cần gọi lại!" },
        ]
      },
    ],
    reading_passage: {
      title_en: "Tips for Better Listening", title_vi: "Mẹo để nghe tốt hơn",
      lines: [
        { en: "Listening (nghe) is one of the hardest skills in English learning.", vi: "Nghe là một trong những kỹ năng khó nhất khi học tiếng Anh." },
        { en: "Native speakers (người bản ngữ) speak fast and use contractions (dạng rút gọn).", vi: "Người bản ngữ nói nhanh và dùng dạng rút gọn." },
        { en: "The key is to listen for meaning (ý nghĩa), not every single word.", vi: "Bí quyết là nghe để hiểu ý nghĩa, không phải từng từ một." },
        { en: "Try to predict (đoán trước) what the speaker will say next.", vi: "Hãy cố đoán trước những gì người nói sẽ nói tiếp theo." },
        { en: "With daily practice (luyện tập hàng ngày), your ear will improve quickly!", vi: "Với luyện tập hàng ngày, tai của bạn sẽ cải thiện nhanh chóng!" },
      ]
    }
  },

  "Reading": {
    objectives: [
      { en: "Use skimming (đọc lướt) and scanning (tìm thông tin) strategies", vi: "Dùng kỹ thuật đọc lướt và tìm thông tin" },
      { en: "Identify the main idea and supporting details", vi: "Xác định ý chính và các ý hỗ trợ" },
      { en: "Understand unknown words from context (ngữ cảnh)", vi: "Hiểu từ không biết từ ngữ cảnh xung quanh" },
    ],
    vocabulary: [
      { en: "skim (đọc lướt) — Skim the article for the main idea.", vi: "skim = đọc lướt — Đọc lướt bài báo để nắm ý chính." },
      { en: "scan (quét/tìm thông tin) — Scan for dates and numbers.", vi: "scan = quét/tìm thông tin — Quét để tìm ngày tháng và số liệu." },
      { en: "infer (suy luận) — Infer the meaning from context.", vi: "infer = suy luận — Suy luận ý nghĩa từ ngữ cảnh." },
      { en: "topic sentence (câu chủ đề) — The topic sentence is usually the first sentence.", vi: "topic sentence = câu chủ đề — Câu chủ đề thường là câu đầu tiên." },
      { en: "supporting detail (chi tiết hỗ trợ) — Supporting details prove the main idea.", vi: "supporting detail = chi tiết hỗ trợ — Chi tiết hỗ trợ chứng minh ý chính." },
      { en: "conclusion (kết luận) — The conclusion summarizes the text.", vi: "conclusion = kết luận — Kết luận tóm tắt nội dung văn bản." },
    ],
    study_tips: [
      { en: "Read in ENGLISH every day — news, short stories, social media", vi: "Đọc TIẾNG ANH mỗi ngày — tin tức, truyện ngắn, mạng xã hội" },
      { en: "Don't translate every word — try to understand from context first", vi: "Đừng dịch từng từ — cố hiểu từ ngữ cảnh trước" },
      { en: "Use a vocabulary notebook (vở từ vựng) — write new words with example sentences", vi: "Dùng vở từ vựng — viết từ mới kèm câu ví dụ" },
    ],
    mini_dialogues: [
      {
        title: "Hội thoại: Thảo luận bài báo (Discussing an article)",
        turns: [
          { speaker: "Linh", en: "Did you read (đọc) the article about climate change (biến đổi khí hậu)?", vi: "Bạn đọc bài báo về biến đổi khí hậu chưa?" },
          { speaker: "Dan", en: "Yes! The main idea (ý chính) was that temperatures are rising fast.", vi: "Rồi! Ý chính là nhiệt độ đang tăng nhanh." },
          { speaker: "Linh", en: "I inferred (suy luận) that the author (tác giả) wants us to act now.", vi: "Tôi suy luận rằng tác giả muốn chúng ta hành động ngay." },
          { speaker: "Dan", en: "Exactly! The conclusion (kết luận) was very powerful (mạnh mẽ).", vi: "Đúng vậy! Kết luận rất mạnh mẽ." },
        ]
      },
    ],
    reading_passage: {
      title_en: "How to Read Faster and Better", title_vi: "Cách đọc nhanh hơn và tốt hơn",
      lines: [
        { en: "Reading well in English requires (đòi hỏi) practice and strategy (chiến lược).", vi: "Đọc tốt tiếng Anh đòi hỏi thực hành và chiến lược." },
        { en: "First, skim (đọc lướt) the text — read headings and the first sentence of each paragraph.", vi: "Đầu tiên, đọc lướt — đọc tiêu đề và câu đầu của mỗi đoạn." },
        { en: "Then, scan (tìm thông tin) for specific details like dates, names, or numbers.", vi: "Sau đó, tìm thông tin cụ thể như ngày tháng, tên, hay số liệu." },
        { en: "When you see an unknown word (từ không biết), look at the context to infer its meaning.", vi: "Khi gặp từ không biết, nhìn ngữ cảnh xung quanh để suy đoán nghĩa." },
        { en: "The more you read (càng đọc nhiều), the faster and better you become!", vi: "Càng đọc nhiều, bạn càng đọc nhanh và tốt hơn!" },
      ]
    }
  },

  "Writing": {
    objectives: [
      { en: "Write structured paragraphs with topic sentences", vi: "Viết đoạn văn có cấu trúc với câu chủ đề" },
      { en: "Use linking words to connect ideas", vi: "Dùng từ nối để kết nối ý tưởng" },
      { en: "Write formal emails, essays, and reports", vi: "Viết email trang trọng, bài luận và báo cáo" },
    ],
    vocabulary: [
      { en: "paragraph (đoạn văn) — A paragraph has one main idea.", vi: "paragraph = đoạn văn — Một đoạn văn có một ý chính." },
      { en: "topic sentence (câu chủ đề) — The first sentence states the main point.", vi: "topic sentence = câu chủ đề — Câu đầu nêu ý chính." },
      { en: "thesis statement (luận điểm chính) — State your main argument clearly.", vi: "thesis statement = luận điểm chính — Nêu rõ lập luận chính của bạn." },
      { en: "draft (bản nháp) — Always write a first draft before editing.", vi: "draft = bản nháp — Luôn viết bản nháp trước khi chỉnh sửa." },
      { en: "edit (chỉnh sửa) — Read and edit your work carefully.", vi: "edit = chỉnh sửa — Đọc và chỉnh sửa bài viết của bạn cẩn thận." },
      { en: "formal (trang trọng) vs informal (không trang trọng) — Emails to bosses = formal", vi: "formal=trang trọng / informal=thân mật — Email cho cấp trên = trang trọng" },
    ],
    key_patterns: [
      { en: "Email greeting: Dear Mr./Ms. [Name], — formal | Hi [Name], — informal", vi: "Mở đầu email: Dear Mr./Ms. [Tên], — trang trọng | Hi [Tên], — thân mật" },
      { en: "Email closing: Yours sincerely, / Best regards, — formal | Best, / Cheers, — informal", vi: "Kết thúc email: Yours sincerely, / Best regards, — trang trọng | Best, / Cheers, — thân mật" },
      { en: "I am writing to... / I would like to... / Please find attached... (formal email phrases)", vi: "I am writing to... (Tôi viết để...) / Please find attached... (Vui lòng xem file đính kèm...)" },
    ],
    mini_dialogues: [
      {
        title: "Hội thoại: Nhờ chỉnh sửa bài (Asking for feedback)",
        turns: [
          { speaker: "Minh", en: "Can you check my essay (bài luận) please? It's my first draft (bản nháp đầu tiên).", vi: "Bạn có thể kiểm tra bài luận của tôi không? Đây là bản nháp đầu tiên." },
          { speaker: "Sara", en: "Sure! Let me read it. Hmm, your thesis (luận điểm) is clear — good!", vi: "Được! Để tôi đọc. Hmm, luận điểm của bạn rõ ràng — tốt lắm!" },
          { speaker: "Minh", en: "What about the conclusion (kết luận)?", vi: "Còn kết luận thì sao?" },
          { speaker: "Sara", en: "It needs more linking words (từ nối). Try 'In conclusion' or 'To summarize'.", vi: "Cần thêm từ nối. Thử dùng 'In conclusion' hoặc 'To summarize'." },
        ]
      },
    ],
    reading_passage: {
      title_en: "How to Write a Good Email", title_vi: "Cách viết email tốt",
      lines: [
        { en: "A formal email (email trang trọng) has four main parts (bốn phần chính).", vi: "Email trang trọng có bốn phần chính." },
        { en: "1) Greeting (lời chào): 'Dear Mr. Tran,' — use the person's last name.", vi: "1) Lời chào: 'Dear Mr. Trần,' — dùng họ của người đó." },
        { en: "2) Opening (mở đầu): 'I am writing to request...' — state your purpose clearly.", vi: "2) Mở đầu: 'I am writing to request...' — nêu mục đích rõ ràng." },
        { en: "3) Body (nội dung): Give details. Use linking words like 'Furthermore' and 'However'.", vi: "3) Nội dung: Cung cấp chi tiết. Dùng từ nối như 'Furthermore' và 'However'." },
        { en: "4) Closing (kết thúc): 'Yours sincerely,' or 'Best regards,' + your name.", vi: "4) Kết thúc: 'Yours sincerely,' hoặc 'Best regards,' + tên bạn." },
      ]
    }
  },

  "Speaking": {
    objectives: [
      { en: "Speak confidently in discussions and debates", vi: "Nói tự tin trong thảo luận và tranh luận" },
      { en: "Use conversation strategies: agreeing, disagreeing, giving opinions", vi: "Dùng chiến lược hội thoại: đồng ý, không đồng ý, nêu ý kiến" },
      { en: "Improve fluency and reduce hesitation", vi: "Cải thiện sự trôi chảy và giảm do dự" },
    ],
    vocabulary: [
      { en: "In my opinion... / I think... / I believe... (theo ý tôi / tôi nghĩ...)", vi: "In my opinion... / I think... = Theo ý kiến tôi... / Tôi nghĩ..." },
      { en: "I agree with you. (Tôi đồng ý với bạn.) / I completely agree! (Hoàn toàn đồng ý!)", vi: "I agree with you. = Tôi đồng ý. / I completely agree! = Hoàn toàn đồng ý!" },
      { en: "I disagree. / I see it differently. (Tôi thấy khác.) / I'm not sure about that.", vi: "I disagree. = Tôi không đồng ý. / I see it differently. = Tôi thấy khác." },
      { en: "That's a good point! (Điểm hay đó!) / I hadn't thought of that! (Tôi chưa nghĩ đến điều đó!)", vi: "That's a good point! = Điểm hay đó! / I hadn't thought of that!" },
      { en: "Fillers: Well... / Let me think... / Actually... / You know... (để câu giờ khi suy nghĩ)", vi: "Từ đệm: Well... / Let me think... / Actually... — nói trong khi đang suy nghĩ" },
      { en: "Could you repeat that? / Could you speak more slowly? (để hỏi lại)", vi: "Could you repeat that? (Bạn có thể nhắc lại không?) / Speak more slowly? (Nói chậm hơn?)" },
    ],
    key_patterns: [
      { en: "Giving opinion: In my view, social media has more benefits than drawbacks.", vi: "Nêu ý kiến: In my view, social media has more benefits than drawbacks." },
      { en: "Agreeing: I totally agree. That's exactly what I was thinking.", vi: "Đồng ý: I totally agree. That's exactly what I was thinking." },
      { en: "Disagreeing politely: I see your point, but I think... / That may be true, however...", vi: "Không đồng ý lịch sự: I see your point, but I think... / That may be true, however..." },
    ],
    mini_dialogues: [
      {
        title: "Hội thoại: Thảo luận về công nghệ (Discussing technology)",
        turns: [
          { speaker: "A", en: "In my opinion (theo ý tôi), smartphones have made life much easier.", vi: "Theo ý tôi, điện thoại thông minh làm cuộc sống dễ dàng hơn nhiều." },
          { speaker: "B", en: "I agree (đồng ý) — but I also think they make people less social (ít giao tiếp xã hội).", vi: "Tôi đồng ý — nhưng tôi cũng nghĩ chúng làm người ta ít giao tiếp hơn." },
          { speaker: "A", en: "That's a good point! (Điểm hay đó!) I hadn't thought about that.", vi: "Điểm hay đó! Tôi chưa nghĩ đến điều đó." },
          { speaker: "B", en: "We need balance (cân bằng) — use technology wisely (khôn ngoan).", vi: "Chúng ta cần cân bằng — dùng công nghệ khôn ngoan." },
        ]
      },
    ],
    reading_passage: {
      title_en: "How to Speak English Confidently", title_vi: "Cách nói tiếng Anh tự tin",
      lines: [
        { en: "Many learners feel nervous (lo lắng) when speaking English. This is completely normal!", vi: "Nhiều người học cảm thấy lo lắng khi nói tiếng Anh. Điều này hoàn toàn bình thường!" },
        { en: "The key is to speak MORE — even if you make mistakes (mắc lỗi).", vi: "Bí quyết là nói NHIỀU hơn — dù bạn có mắc lỗi." },
        { en: "Use filler words (từ đệm) like 'Well...' or 'Let me think...' when you need time.", vi: "Dùng từ đệm như 'Well...' hay 'Let me think...' khi bạn cần thời gian suy nghĩ." },
        { en: "Practice speaking out loud (nói to) every day — even to yourself!", vi: "Luyện tập nói to mỗi ngày — kể cả khi nói với chính mình!" },
        { en: "Record yourself (tự ghi âm) and listen back — you will hear your improvement!", vi: "Tự ghi âm và nghe lại — bạn sẽ nghe thấy sự tiến bộ của mình!" },
      ]
    }
  },

  "Future": {
    objectives: [
      { en: "Use 'going to' for plans and intentions", vi: "Dùng 'going to' cho kế hoạch và dự định" },
      { en: "Use 'will' for predictions and decisions", vi: "Dùng 'will' cho dự đoán và quyết định tức thì" },
      { en: "Discuss future events with confidence", vi: "Nói về các sự kiện tương lai một cách tự tin" },
    ],
    grammar: [
      { en: "Going to + V (base): I AM GOING TO study tomorrow. (kế hoạch có sẵn)", vi: "Going to: I AM GOING TO study tomorrow. = Tôi dự định học vào ngày mai. (kế hoạch có sẵn)" },
      { en: "Will + V (base): I WILL help you. / I think it WILL rain. (quyết định tức thì / dự đoán)", vi: "Will: I WILL help you. (Tôi sẽ giúp bạn — quyết định tức thì) / I think it WILL rain. (Tôi nghĩ sẽ mưa — dự đoán)" },
      { en: "Present Continuous for future: I AM MEETING him at 5. (lịch đã sắp xếp cụ thể)", vi: "Hiện Tại Tiếp Diễn cho tương lai: I AM MEETING him at 5. (đã sắp xếp cụ thể)" },
      { en: "❌ I go to study tomorrow → ✅ I am going to study tomorrow", vi: "❌ I go study tomorrow → ✅ I am going to study tomorrow" },
    ],
    uses: [
      { en: "Plans: I'm going to visit my family next week.", vi: "Kế hoạch: I'm going to visit my family next week. (Tôi dự định thăm gia đình tuần tới.)" },
      { en: "Prediction (with evidence): Look at those clouds — it's going to rain!", vi: "Dự đoán có bằng chứng: Look at those clouds — it's going to rain! (Nhìn những đám mây đó — trời sắp mưa!)" },
      { en: "Offer/promise: Don't worry, I will help you.", vi: "Đề nghị/hứa hẹn: Don't worry, I will help you. (Đừng lo, tôi sẽ giúp bạn.)" },
    ],
    mini_dialogues: [
      {
        title: "Hội thoại: Kế hoạch cuối tuần (Weekend plans)",
        turns: [
          { speaker: "Hoa", en: "What are you going to do (dự định làm gì) this weekend?", vi: "Cuối tuần này bạn dự định làm gì?" },
          { speaker: "Nam", en: "I'm going to visit (thăm) my parents in Hải Phòng. And you?", vi: "Tôi dự định thăm bố mẹ ở Hải Phòng. Còn bạn?" },
          { speaker: "Hoa", en: "I'll probably stay home (ở nhà) and watch Netflix.", vi: "Tôi có lẽ sẽ ở nhà xem Netflix." },
          { speaker: "Nam", en: "Sounds relaxing (thư giãn)! I think it will rain (sẽ mưa) anyway.", vi: "Nghe có vẻ thư giãn! Tôi nghĩ dù sao trời cũng sẽ mưa." },
        ]
      },
    ],
    reading_passage: {
      title_en: "My Plans for the Future", title_vi: "Kế hoạch tương lai của tôi",
      lines: [
        { en: "I have big plans (kế hoạch lớn) for the future. Let me share them with you.", vi: "Tôi có những kế hoạch lớn cho tương lai. Hãy để tôi chia sẻ với bạn." },
        { en: "First, I am going to (dự định) finish my university degree (bằng đại học) next year.", vi: "Đầu tiên, tôi dự định hoàn thành bằng đại học vào năm tới." },
        { en: "Then, I will look for (sẽ tìm) a job in technology (công nghệ).", vi: "Sau đó, tôi sẽ tìm việc trong lĩnh vực công nghệ." },
        { en: "In five years, I'm going to start my own business (kinh doanh riêng).", vi: "Trong năm năm, tôi dự định bắt đầu kinh doanh riêng." },
        { en: "I believe (tin rằng) if I work hard, I will (sẽ) achieve my dreams (đạt được ước mơ).", vi: "Tôi tin rằng nếu làm việc chăm chỉ, tôi sẽ đạt được ước mơ." },
      ]
    }
  },

  "Describing People": {
    objectives: [
      { en: "Describe physical appearance: height, build, hair, eyes", vi: "Mô tả ngoại hình: chiều cao, vóc dáng, tóc, mắt" },
      { en: "Describe personality and character traits", vi: "Mô tả tính cách và đặc điểm nhân cách" },
      { en: "Use 'have' for features and 'be' for character", vi: "Dùng 'have' cho đặc điểm và 'be' cho tính cách" },
    ],
    vocabulary: [
      { en: "tall (cao) / short (thấp) / medium height (chiều cao trung bình)", vi: "tall=cao / short=thấp / medium height=chiều cao trung bình" },
      { en: "slim/thin (gầy) / fat/overweight (béo) / muscular (cơ bắp)", vi: "slim/thin=gầy / fat/overweight=béo / muscular=cơ bắp" },
      { en: "straight hair (tóc thẳng) / curly hair (tóc xoăn) / wavy hair (tóc gợn sóng)", vi: "straight hair=tóc thẳng / curly hair=tóc xoăn / wavy hair=tóc gợn sóng" },
      { en: "kind (tốt bụng) — She is very kind to everyone.", vi: "kind=tốt bụng — She is very kind. (Cô ấy rất tốt bụng.)" },
      { en: "friendly (thân thiện) — He is friendly and easy to talk to.", vi: "friendly=thân thiện — He is friendly. (Anh ấy thân thiện.)" },
      { en: "hard-working (chăm chỉ) — My father is very hard-working.", vi: "hard-working=chăm chỉ — My father is very hard-working." },
      { en: "shy (nhút nhát) — She is a bit shy at first.", vi: "shy=nhút nhát — She is a bit shy at first." },
      { en: "confident (tự tin) — A good leader must be confident.", vi: "confident=tự tin — A good leader must be confident." },
      { en: "funny (hài hước) — He always makes us laugh — so funny!", vi: "funny=hài hước — He is so funny! (Anh ấy rất hài hước!)" },
    ],
    grammar: [
      { en: "Physical features with HAVE: She HAS blue eyes. / He HAS short black hair.", vi: "Đặc điểm ngoại hình dùng HAVE: She HAS blue eyes. / He HAS short hair." },
      { en: "Character with BE: She IS kind. / He IS very funny. / They ARE hardworking.", vi: "Tính cách dùng BE: She IS kind. / He IS funny. / They ARE hardworking." },
      { en: "Looks + adjective: She looks tired. / He looks young for his age.", vi: "Looks + tính từ: She looks tired. (Cô ấy trông mệt.) / He looks young. (Anh ấy trông trẻ.)" },
    ],
    mini_dialogues: [
      {
        title: "Hội thoại: Mô tả bạn mình (Describing a friend)",
        turns: [
          { speaker: "Hana", en: "Tell me about your best friend (bạn thân nhất).", vi: "Kể tôi nghe về người bạn thân nhất của bạn." },
          { speaker: "Minh", en: "Her name is Lan. She is tall (cao) with long curly hair (tóc dài xoăn).", vi: "Tên cô ấy là Lan. Cô ấy cao với mái tóc dài xoăn." },
          { speaker: "Hana", en: "What is she like? (Cô ấy là người như thế nào?)", vi: "Cô ấy là người như thế nào?" },
          { speaker: "Minh", en: "She is very kind (tốt bụng), funny (hài hước), and hardworking (chăm chỉ). I love her personality (tính cách)!", vi: "Cô ấy rất tốt bụng, hài hước và chăm chỉ. Tôi thích tính cách của cô ấy!" },
        ]
      },
    ],
    reading_passage: {
      title_en: "My Role Model", title_vi: "Hình mẫu của tôi",
      lines: [
        { en: "My role model (hình mẫu) is my grandmother (bà).", vi: "Hình mẫu của tôi là bà tôi." },
        { en: "She is 70 years old but still looks young (trông trẻ) and energetic (năng động).", vi: "Bà 70 tuổi nhưng vẫn trông trẻ và năng động." },
        { en: "She has white hair (tóc bạc) and kind eyes (đôi mắt hiền).", vi: "Bà có mái tóc bạc và đôi mắt hiền." },
        { en: "She IS incredibly kind (vô cùng tốt bụng) and patient (kiên nhẫn).", vi: "Bà vô cùng tốt bụng và kiên nhẫn." },
        { en: "I want to be as strong and kind (mạnh mẽ và tốt bụng) as her one day.", vi: "Tôi muốn mạnh mẽ và tốt bụng như bà một ngày nào đó." },
      ]
    }
  },

  "At the Restaurant": {
    objectives: [
      { en: "Order food and drinks confidently in English", vi: "Gọi đồ ăn và thức uống tự tin bằng tiếng Anh" },
      { en: "Ask about the menu and make special requests", vi: "Hỏi về menu và yêu cầu đặc biệt" },
      { en: "Handle paying the bill and leaving a tip", vi: "Xử lý thanh toán hóa đơn và tiền boa" },
    ],
    vocabulary: [
      { en: "menu (thực đơn) — Can I see the menu, please?", vi: "menu = thực đơn — Can I see the menu? (Cho tôi xem thực đơn?)" },
      { en: "dish (món ăn) — What is today's special dish?", vi: "dish = món ăn — What is the special dish? (Món đặc biệt hôm nay là gì?)" },
      { en: "appetizer (món khai vị) — We'll have the spring rolls as an appetizer.", vi: "appetizer = món khai vị — We'll have spring rolls as an appetizer." },
      { en: "main course (món chính) — For the main course, I'd like steak.", vi: "main course = món chính — For the main course, I'd like steak." },
      { en: "dessert (món tráng miệng) — Do you have any desserts?", vi: "dessert = món tráng miệng — Do you have any desserts?" },
      { en: "bill / check (hóa đơn) — Could we have the bill, please?", vi: "bill/check = hóa đơn — Could we have the bill, please? (Cho chúng tôi tính tiền?)" },
      { en: "tip (tiền boa) — Should we leave a tip?", vi: "tip = tiền boa — Should we leave a tip? (Chúng ta có nên để tiền boa không?)" },
      { en: "reservation (đặt bàn) — I made a reservation for two.", vi: "reservation = đặt bàn — I made a reservation for two. (Tôi đặt bàn cho hai người.)" },
    ],
    key_patterns: [
      { en: "I'd like... / Could I have...? / I'll have... (để gọi món)", vi: "I'd like... / Could I have...? / I'll have... — dùng để gọi món" },
      { en: "What do you recommend? (Bạn gợi ý gì?) / What's the specialty? (Món đặc sản là gì?)", vi: "What do you recommend? = Bạn gợi ý gì? / What's the specialty? = Món đặc sản là gì?" },
      { en: "Is this dish spicy? (Món này có cay không?) / Can you make it less spicy? (Ít cay hơn được không?)", vi: "Is this dish spicy? = Món này có cay không? / Can you make it less spicy?" },
      { en: "Could we have the bill / check, please? (Cho chúng tôi tính tiền?)", vi: "Could we have the bill, please? = Cho chúng tôi tính tiền?" },
    ],
    mini_dialogues: [
      {
        title: "Hội thoại: Gọi món tại nhà hàng (Ordering at a restaurant)",
        turns: [
          { speaker: "Waiter", en: "Good evening! Do you have a reservation? (Bạn có đặt bàn không?)", vi: "Chào buổi tối! Bạn có đặt bàn không?" },
          { speaker: "Customer", en: "Yes, I made a reservation (đặt bàn) for two. Name: Nguyen.", vi: "Có, tôi đặt bàn cho hai người. Tên: Nguyễn." },
          { speaker: "Waiter", en: "Of course! Here is your menu (thực đơn). Can I take your order? (Tôi có thể nhận order không?)", vi: "Được ạ! Đây là thực đơn. Tôi có thể nhận order không?" },
          { speaker: "Customer", en: "I'd like (tôi muốn) the grilled fish and a glass of white wine, please.", vi: "Tôi muốn cá nướng và một ly rượu trắng, làm ơn." },
          { speaker: "Waiter", en: "Excellent choice! And for dessert? (Còn món tráng miệng?)", vi: "Lựa chọn tuyệt vời! Còn món tráng miệng?" },
          { speaker: "Customer", en: "We'll decide later. Thank you!", vi: "Chúng tôi sẽ quyết định sau. Cảm ơn!" },
        ]
      },
    ],
    reading_passage: {
      title_en: "A Special Dinner", title_vi: "Bữa tối đặc biệt",
      lines: [
        { en: "Last Friday, my family went to a nice restaurant (nhà hàng đẹp) to celebrate (kỷ niệm) my parents' anniversary.", vi: "Thứ Sáu tuần trước, gia đình tôi đi nhà hàng đẹp để kỷ niệm ngày cưới của bố mẹ." },
        { en: "We had made a reservation (đặt bàn) for five people in advance.", vi: "Chúng tôi đã đặt bàn cho năm người trước đó." },
        { en: "The waiter recommended (gợi ý) the seafood platter as the main course.", vi: "Người phục vụ gợi ý đĩa hải sản là món chính." },
        { en: "For dessert (tráng miệng), we ordered chocolate cake and ice cream.", vi: "Để tráng miệng, chúng tôi gọi bánh chocolate và kem." },
        { en: "When we asked for the bill (hóa đơn), we also left a generous tip (tiền boa hậu hĩnh).", vi: "Khi gọi hóa đơn, chúng tôi cũng để tiền boa hậu hĩnh." },
      ]
    }
  },

  "Opinions": {
    objectives: [
      { en: "Express agreement, disagreement and opinions clearly", vi: "Diễn đạt sự đồng ý, không đồng ý và ý kiến rõ ràng" },
      { en: "Support opinions with reasons and examples", vi: "Hỗ trợ ý kiến bằng lý do và ví dụ" },
      { en: "Disagree politely in discussions", vi: "Không đồng ý một cách lịch sự trong thảo luận" },
    ],
    vocabulary: [
      { en: "In my opinion / In my view (theo ý tôi) — In my opinion, English is essential.", vi: "In my opinion / In my view = Theo ý kiến của tôi" },
      { en: "I think / I believe / I feel (tôi nghĩ/tin/cảm thấy) — I think this is a great idea.", vi: "I think / I believe / I feel = Tôi nghĩ / tin / cảm thấy" },
      { en: "I agree (đồng ý) / I strongly agree (hoàn toàn đồng ý) — I totally agree with you.", vi: "I agree = đồng ý / I strongly agree = hoàn toàn đồng ý" },
      { en: "I disagree (không đồng ý) / I'm not sure about that — polite disagreement", vi: "I disagree = không đồng ý / I'm not sure about that = Tôi không chắc về điều đó" },
      { en: "That's a good point! (Điểm hay đó!) / I see what you mean. (Tôi hiểu ý bạn.)", vi: "That's a good point! = Điểm hay đó! / I see what you mean. = Tôi hiểu ý bạn." },
      { en: "On the one hand... on the other hand... (Một mặt... mặt khác...)", vi: "On the one hand... on the other hand... = Một mặt... mặt khác..." },
    ],
    key_patterns: [
      { en: "Opinion: In my view, social media does more harm than good.", vi: "Ý kiến: In my view, social media does more harm than good. (Mạng xã hội hại hơn lợi.)" },
      { en: "Reason: This is because / The reason is / For example...", vi: "Lý do: This is because... / The reason is... / For example..." },
      { en: "Polite disagree: I see your point, but I think... / That may be true, however...", vi: "Không đồng ý lịch sự: I see your point, but... / That may be true, however..." },
    ],
    mini_dialogues: [
      {
        title: "Hội thoại: Học online hay học trực tiếp? (Online vs in-person learning)",
        turns: [
          { speaker: "Trang", en: "In my opinion (theo ý tôi), online learning is better than classroom learning.", vi: "Theo ý kiến tôi, học online tốt hơn học trực tiếp." },
          { speaker: "Alex", en: "I see your point, but I disagree (không đồng ý). I think interaction (tương tác) is important.", vi: "Tôi hiểu ý bạn, nhưng tôi không đồng ý. Tôi nghĩ tương tác rất quan trọng." },
          { speaker: "Trang", en: "That's a good point! (Điểm hay đó!) But online is more flexible (linh hoạt).", vi: "Điểm hay đó! Nhưng online linh hoạt hơn." },
          { speaker: "Alex", en: "On the other hand (mặt khác), concentration (sự tập trung) is harder at home.", vi: "Mặt khác, khó tập trung hơn khi ở nhà." },
        ]
      },
    ],
    reading_passage: {
      title_en: "Should Students Wear Uniforms?", title_vi: "Học sinh có nên mặc đồng phục không?",
      lines: [
        { en: "In my view (theo ý tôi), school uniforms (đồng phục) have both advantages (lợi ích) and disadvantages (bất lợi).", vi: "Theo ý kiến tôi, đồng phục học sinh có cả ưu điểm và nhược điểm." },
        { en: "On one hand (một mặt), uniforms create equality (bình đẳng) — no one is judged by their clothes.", vi: "Một mặt, đồng phục tạo ra sự bình đẳng — không ai bị đánh giá qua quần áo." },
        { en: "Furthermore (hơn nữa), they save time and money in the morning.", vi: "Hơn nữa, chúng tiết kiệm thời gian và tiền bạc buổi sáng." },
        { en: "On the other hand (mặt khác), uniforms limit (hạn chế) individual expression (biểu đạt cá nhân).", vi: "Mặt khác, đồng phục hạn chế sự biểu đạt cá nhân." },
        { en: "In conclusion (tóm lại), I believe uniforms are useful for younger students but optional for older ones.", vi: "Tóm lại, tôi tin đồng phục hữu ích cho học sinh nhỏ nhưng tùy chọn cho học sinh lớn hơn." },
      ]
    }
  },

  "Travel": {
    objectives: [
      { en: "Use English at airports, hotels and tourist sites", vi: "Dùng tiếng Anh ở sân bay, khách sạn và địa điểm du lịch" },
      { en: "Describe travel experiences using past and present perfect", vi: "Mô tả trải nghiệm du lịch bằng quá khứ và hiện tại hoàn thành" },
      { en: "Talk about travel preferences and future trips", vi: "Nói về sở thích du lịch và chuyến đi trong tương lai" },
    ],
    vocabulary: [
      { en: "passport (hộ chiếu) — Don't forget your passport!", vi: "passport = hộ chiếu — Đừng quên hộ chiếu!" },
      { en: "boarding pass (thẻ lên máy bay) — Show your boarding pass at the gate.", vi: "boarding pass = thẻ lên máy bay — Xuất trình thẻ lên máy bay ở cổng." },
      { en: "customs (hải quan) — You must declare items at customs.", vi: "customs = hải quan — Bạn phải khai báo đồ vật ở hải quan." },
      { en: "check in (làm thủ tục) — Check in at least 2 hours before the flight.", vi: "check in = làm thủ tục check-in — Làm thủ tục trước ít nhất 2 tiếng." },
      { en: "luggage / baggage (hành lý) — My luggage was lost!", vi: "luggage/baggage = hành lý — My luggage was lost! (Hành lý của tôi bị thất lạc!)" },
      { en: "accommodation (chỗ ở) — Book accommodation in advance.", vi: "accommodation = chỗ ở — Đặt chỗ ở trước." },
      { en: "sightseeing (tham quan) — We spent the day sightseeing.", vi: "sightseeing = tham quan — Chúng tôi dành cả ngày tham quan." },
      { en: "souvenir (quà lưu niệm) — I bought souvenirs for my family.", vi: "souvenir = quà lưu niệm — Tôi mua quà lưu niệm cho gia đình." },
      { en: "itinerary (lịch trình) — Our itinerary includes 5 cities.", vi: "itinerary = lịch trình — Lịch trình của chúng tôi gồm 5 thành phố." },
    ],
    key_patterns: [
      { en: "At the airport: Where is gate B4? / When does the flight board?", vi: "Ở sân bay: Where is gate B4? / When does the flight board? (Mấy giờ lên máy bay?)" },
      { en: "At the hotel: I have a reservation. / Could I check in early?", vi: "Ở khách sạn: I have a reservation. (Tôi có đặt phòng.) / Could I check in early? (Tôi có thể nhận phòng sớm không?)" },
      { en: "Have you ever been to...? — It was amazing / breathtaking / unforgettable!", vi: "Have you ever been to...? — It was amazing (tuyệt vời) / breathtaking (ngoạn mục)!" },
    ],
    mini_dialogues: [
      {
        title: "Hội thoại: Tại sân bay (At the airport)",
        turns: [
          { speaker: "Staff", en: "May I see your passport (hộ chiếu) and boarding pass (thẻ lên máy bay)?", vi: "Tôi có thể xem hộ chiếu và thẻ lên máy bay của bạn không?" },
          { speaker: "Passenger", en: "Sure, here you go. Is there a delay (trễ chuyến)?", vi: "Tất nhiên, đây ạ. Có bị trễ chuyến không?" },
          { speaker: "Staff", en: "No, the flight is on time (đúng giờ). Your gate (cổng) is B12.", vi: "Không, chuyến bay đúng giờ. Cổng của bạn là B12." },
          { speaker: "Passenger", en: "How much baggage (hành lý) can I bring?", vi: "Tôi có thể mang bao nhiêu hành lý?" },
          { speaker: "Staff", en: "23 kilograms for checked baggage (hành lý ký gửi).", vi: "23 kg cho hành lý ký gửi." },
        ]
      },
    ],
    reading_passage: {
      title_en: "My Dream Trip to Japan", title_vi: "Chuyến đi mơ ước đến Nhật Bản",
      lines: [
        { en: "Japan has always been my dream destination (điểm đến mơ ước).", vi: "Nhật Bản luôn là điểm đến mơ ước của tôi." },
        { en: "I would love to visit (muốn thăm) Tokyo, Kyoto, and Mount Fuji (Núi Phú Sĩ).", vi: "Tôi muốn thăm Tokyo, Kyoto và Núi Phú Sĩ." },
        { en: "The food (ẩm thực) — especially sushi and ramen — is incredible.", vi: "Ẩm thực — đặc biệt là sushi và mì ramen — thật tuyệt vời." },
        { en: "I would try on a kimono (mặc kimono), visit temples (đền chùa), and see cherry blossoms (hoa anh đào).", vi: "Tôi sẽ mặc kimono, thăm đền chùa và ngắm hoa anh đào." },
        { en: "One day, I WILL make this trip happen (sẽ thực hiện chuyến đi này)!", vi: "Một ngày nào đó, tôi SẼ thực hiện chuyến đi này!" },
      ]
    }
  },

  "Collocations": {
    objectives: [
      { en: "Understand what collocations are and why they matter", vi: "Hiểu collocation là gì và tại sao chúng quan trọng" },
      { en: "Learn 30+ common verb-noun and adjective-noun collocations", vi: "Học 30+ collocation động từ-danh từ và tính từ-danh từ thông dụng" },
      { en: "Use collocations to sound more natural", vi: "Dùng collocation để nghe tự nhiên hơn" },
    ],
    vocabulary: [
      { en: "make a decision (ra quyết định) — NOT 'do a decision'", vi: "make a decision = ra quyết định — KHÔNG nói 'do a decision'" },
      { en: "do homework (làm bài tập về nhà) — NOT 'make homework'", vi: "do homework = làm bài tập về nhà — KHÔNG nói 'make homework'" },
      { en: "have a meeting (họp) — We have a meeting at 9am.", vi: "have a meeting = họp — We have a meeting at 9. (Chúng tôi họp lúc 9h.)" },
      { en: "make a mistake (mắc lỗi) — Everyone makes mistakes.", vi: "make a mistake = mắc lỗi — Everyone makes mistakes. (Ai cũng mắc lỗi.)" },
      { en: "take a break (nghỉ giải lao) — Let's take a 10-minute break.", vi: "take a break = nghỉ giải lao — Let's take a break. (Nghỉ giải lao nào!)" },
      { en: "pay attention (chú ý) — Please pay attention in class!", vi: "pay attention = chú ý — Please pay attention! (Hãy chú ý!)" },
      { en: "strong coffee (cà phê đậm) — I need a strong coffee this morning.", vi: "strong coffee = cà phê đậm — KHÔNG nói 'heavy coffee'" },
      { en: "heavy rain (mưa to) — There was heavy rain last night.", vi: "heavy rain = mưa to — KHÔNG nói 'strong rain'" },
      { en: "fast food (thức ăn nhanh) — I eat fast food once a week.", vi: "fast food = thức ăn nhanh — KHÔNG nói 'quick food'" },
      { en: "do exercise / do sport (tập thể dục/thể thao) — I do exercise every morning.", vi: "do exercise / do sport = tập thể dục — KHÔNG nói 'make exercise'" },
    ],
    grammar: [
      { en: "Verb collocations with MAKE: make a call, make a promise, make an effort, make progress", vi: "Collocation với MAKE: make a call (gọi điện), make a promise (hứa), make progress (tiến bộ)" },
      { en: "Verb collocations with DO: do the laundry, do your best, do research, do business", vi: "Collocation với DO: do the laundry (giặt đồ), do your best (cố hết sức), do research (nghiên cứu)" },
      { en: "Verb collocations with HAVE: have fun, have a shower, have lunch, have an argument", vi: "Collocation với HAVE: have fun (vui vẻ), have a shower (tắm), have lunch (ăn trưa)" },
      { en: "Verb collocations with TAKE: take a photo, take an exam, take medicine, take a nap", vi: "Collocation với TAKE: take a photo (chụp ảnh), take an exam (thi), take medicine (uống thuốc)" },
    ],
    mini_dialogues: [
      {
        title: "Hội thoại: Dùng collocations đúng",
        turns: [
          { speaker: "Lee", en: "Did you do your homework (làm bài tập)?", vi: "Bạn đã làm bài tập về nhà chưa?" },
          { speaker: "Kim", en: "Not yet! I need to take a break (nghỉ giải lao) first and then make a start (bắt đầu).", vi: "Chưa! Tôi cần nghỉ giải lao trước rồi mới bắt đầu." },
          { speaker: "Lee", en: "OK. Don't make the same mistakes (mắc lỗi tương tự) as last time!", vi: "Được. Đừng mắc lỗi tương tự như lần trước nhé!" },
          { speaker: "Kim", en: "I'll pay attention (chú ý) this time. I promise!", vi: "Lần này tôi sẽ chú ý. Tôi hứa!" },
        ]
      },
    ],
    reading_passage: {
      title_en: "Common Collocations in English", title_vi: "Các Collocation thông dụng trong tiếng Anh",
      lines: [
        { en: "Collocations are words that 'go together' naturally (tự nhiên đi cùng nhau) in English.", vi: "Collocation là những từ 'đi cùng nhau' một cách tự nhiên trong tiếng Anh." },
        { en: "For example, we say 'make a decision' — NOT 'do a decision'. (ra quyết định)", vi: "Ví dụ, ta nói 'make a decision' — KHÔNG nói 'do a decision'. (ra quyết định)" },
        { en: "We say 'heavy rain' (mưa to) but 'strong wind' (gió mạnh) — NOT 'heavy wind'!", vi: "Ta nói 'heavy rain' (mưa to) nhưng 'strong wind' (gió mạnh) — KHÔNG nói 'heavy wind'!" },
        { en: "Learning collocations helps you sound natural (tự nhiên) and fluent (lưu loát).", vi: "Học collocation giúp bạn nghe tự nhiên và lưu loát hơn." },
        { en: "The best way is to learn them in context (ngữ cảnh) — don't memorize lists alone!", vi: "Cách tốt nhất là học chúng trong ngữ cảnh — không chỉ học thuộc danh sách!" },
      ]
    }
  },
};

async function main() {
  console.log("🌱 Seeding remaining missing lessons...");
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
