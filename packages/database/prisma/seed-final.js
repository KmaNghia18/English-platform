const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const CONTENT = {
  "Talking About the Past": {
    objectives: [
      { en: "Review and consolidate past tenses: Past Simple and Past Continuous", vi: "Ôn tập và củng cố thì quá khứ: Quá Khứ Đơn và Quá Khứ Tiếp Diễn" },
      { en: "Tell stories about past events and experiences", vi: "Kể chuyện về các sự kiện và trải nghiệm trong quá khứ" },
    ],
    grammar: [
      { en: "Past Simple: action completed: I went / I ate / I saw", vi: "Quá Khứ Đơn: hành động đã hoàn thành: I went (tôi đã đi) / I ate (tôi đã ăn)" },
      { en: "Past Continuous: action in progress: I WAS DOING when... / While I was reading...", vi: "Quá Khứ Tiếp Diễn: hành động đang diễn ra: I was doing when... / While I was reading..." },
      { en: "Combined: I WAS walking (đang đi) when I SAW (nhìn thấy) my old teacher.", vi: "Kết hợp: I WAS walking when I SAW my old teacher. (Tôi đang đi bộ thì nhìn thấy thầy cũ.)" },
    ],
    key_patterns: [
      { en: "How was your day? — It was great! I met an old friend.", vi: "Ngày của bạn thế nào? — Tuyệt lắm! Tôi gặp một người bạn cũ." },
      { en: "What were you doing when...? — I was studying when...", vi: "Bạn đang làm gì khi...? — Tôi đang học khi..." },
    ],
    mini_dialogues: [
      { title: "Hội thoại: Kể về ngày hôm qua",
        turns: [
          { speaker: "Hoa", en: "What did you do (đã làm gì) yesterday?", vi: "Hôm qua bạn làm gì?" },
          { speaker: "Tuan", en: "I was working (đang làm việc) all morning. Then I met (gặp) Lan for lunch.", vi: "Tôi làm việc cả buổi sáng. Sau đó gặp Lan đi ăn trưa." },
          { speaker: "Hoa", en: "How was (thế nào) the lunch?", vi: "Bữa trưa thế nào?" },
          { speaker: "Tuan", en: "Amazing! We ate (đã ăn) at a lovely restaurant (nhà hàng đẹp) by the lake.", vi: "Tuyệt vời! Chúng tôi ăn ở nhà hàng đẹp bên hồ." },
        ]
      },
    ],
    reading_passage: {
      title_en: "An Unforgettable Day", title_vi: "Một ngày không thể quên",
      lines: [
        { en: "Last year (năm ngoái), I had the most memorable (đáng nhớ nhất) day of my life.", vi: "Năm ngoái, tôi có ngày đáng nhớ nhất trong cuộc đời." },
        { en: "I was walking (đang đi bộ) in the park when it suddenly started raining heavily.", vi: "Tôi đang đi bộ trong công viên thì trời bỗng nhiên mưa to." },
        { en: "I ran (chạy) to a nearby café and met (gặp) my childhood friend (bạn thời thơ ấu).", vi: "Tôi chạy vào quán cà phê gần đó và gặp người bạn thuở nhỏ." },
        { en: "We talked (nói chuyện) for three hours about old memories (ký ức cũ). It was wonderful!", vi: "Chúng tôi nói chuyện ba tiếng về kỷ niệm cũ. Thật tuyệt vời!" },
      ]
    }
  },

  "Work": {
    objectives: [
      { en: "Discuss work environments and job responsibilities", vi: "Thảo luận về môi trường làm việc và trách nhiệm công việc" },
      { en: "Use vocabulary for meetings, emails, and office life", vi: "Dùng từ vựng cho họp, email và cuộc sống văn phòng" },
    ],
    vocabulary: [
      { en: "colleague (đồng nghiệp) — My colleagues are very supportive.", vi: "colleague = đồng nghiệp — My colleagues are very supportive." },
      { en: "manager / boss (quản lý / sếp) — My manager is strict but fair.", vi: "manager/boss = quản lý/sếp — My manager is strict but fair." },
      { en: "meeting (cuộc họp) — We have a team meeting every Monday.", vi: "meeting = cuộc họp — We have a team meeting every Monday." },
      { en: "deadline (hạn chót) — The deadline is Friday at 5pm.", vi: "deadline = hạn chót — The deadline is Friday at 5pm." },
      { en: "promotion (thăng chức) — She got a promotion last month!", vi: "promotion = thăng chức — She got a promotion last month!" },
      { en: "resign (từ chức/nghỉ việc) — He resigned to start his own business.", vi: "resign = từ chức/nghỉ việc — He resigned to start his own business." },
      { en: "overtime (làm thêm giờ) — I worked overtime (làm thêm) last week.", vi: "overtime = làm thêm giờ — I worked overtime last week." },
      { en: "remote work (làm việc từ xa) — I work remotely (từ xa) on Fridays.", vi: "remote work = làm việc từ xa — I work remotely on Fridays." },
    ],
    grammar: [
      { en: "I work AS a [job]: I work as a software engineer.", vi: "I work AS a [job]: I work as a software engineer. (Tôi làm kỹ sư phần mềm.)" },
      { en: "I am responsible FOR [task]: I'm responsible for marketing.", vi: "I am responsible FOR: I'm responsible for marketing. (Tôi phụ trách marketing.)" },
    ],
    mini_dialogues: [
      { title: "Hội thoại: Tại văn phòng (At the office)",
        turns: [
          { speaker: "Anna", en: "Are you coming to the meeting (cuộc họp) at 2pm?", vi: "Bạn có đến cuộc họp lúc 2 giờ không?" },
          { speaker: "Nam", en: "Yes, but I have a deadline (hạn chót) today! It's very stressful (căng thẳng).", vi: "Có, nhưng hôm nay tôi có hạn chót! Rất căng thẳng." },
          { speaker: "Anna", en: "Can your colleague (đồng nghiệp) help?", vi: "Đồng nghiệp của bạn có thể giúp không?" },
          { speaker: "Nam", en: "Good idea! I'll ask her now.", vi: "Ý hay! Tôi sẽ hỏi cô ấy ngay." },
        ]
      },
    ],
    reading_passage: {
      title_en: "Working Life in Vietnam", title_vi: "Cuộc sống công việc ở Việt Nam",
      lines: [
        { en: "Vietnam's workforce (lực lượng lao động) is young and rapidly growing.", vi: "Lực lượng lao động của Việt Nam trẻ và đang phát triển nhanh." },
        { en: "Many young people work in technology, banking, and manufacturing (sản xuất).", vi: "Nhiều người trẻ làm trong lĩnh vực công nghệ, ngân hàng và sản xuất." },
        { en: "The average working week (tuần làm việc trung bình) is 48 hours.", vi: "Tuần làm việc trung bình là 48 giờ." },
        { en: "Remote work (làm việc từ xa) has become more popular since the pandemic.", vi: "Làm việc từ xa ngày càng phổ biến hơn kể từ đại dịch." },
        { en: "Career growth (phát triển sự nghiệp) and salary (lương) are top priorities for Vietnamese workers.", vi: "Phát triển sự nghiệp và lương là ưu tiên hàng đầu của người lao động Việt Nam." },
      ]
    }
  },

  "Trends": {
    objectives: [
      { en: "Describe trends using graphs and statistics", vi: "Mô tả xu hướng bằng biểu đồ và số liệu thống kê" },
      { en: "Use vocabulary for increase, decrease, and stability", vi: "Dùng từ vựng cho tăng, giảm và ổn định" },
    ],
    vocabulary: [
      { en: "increase / rise / go up (tăng) — Sales increased by 20% last year.", vi: "increase/rise/go up = tăng — Sales increased by 20% last year." },
      { en: "decrease / fall / drop / decline (giảm) — Prices fell sharply.", vi: "decrease/fall/drop/decline = giảm — Prices fell sharply. (Giá giảm mạnh.)" },
      { en: "remain stable / stay the same (giữ nguyên) — The rate remained stable.", vi: "remain stable = giữ nguyên — The rate remained stable. (Tỷ lệ giữ nguyên.)" },
      { en: "sharply / rapidly (nhanh/mạnh) — Prices dropped sharply.", vi: "sharply/rapidly = nhanh/mạnh — Prices dropped sharply. (Giá giảm mạnh.)" },
      { en: "gradually / slowly (dần dần) — The temperature rose gradually.", vi: "gradually/slowly = dần dần — The temperature rose gradually." },
      { en: "peak (đỉnh điểm) — Sales reached a peak in December.", vi: "peak = đỉnh điểm — Sales reached a peak in December. (Doanh số đạt đỉnh vào tháng 12.)" },
      { en: "trend (xu hướng) — The trend shows increasing demand.", vi: "trend = xu hướng — The trend shows increasing demand. (Xu hướng cho thấy nhu cầu tăng.)" },
    ],
    grammar: [
      { en: "There has been a RISE/FALL in [noun]: There has been a rise in prices.", vi: "There has been a RISE/FALL in [noun]: There has been a rise in prices. (Giá đã tăng.)" },
      { en: "[Noun] has INCREASED/DECREASED BY [amount]: Sales increased BY 15%.", vi: "[Noun] has INCREASED/DECREASED BY: Sales increased BY 15%. (Doanh số tăng 15%.)" },
    ],
    mini_dialogues: [
      { title: "Hội thoại: Thảo luận xu hướng kinh tế",
        turns: [
          { speaker: "A", en: "What do the latest figures (số liệu mới nhất) show?", vi: "Số liệu mới nhất cho thấy gì?" },
          { speaker: "B", en: "Online shopping has increased (tăng) sharply — up 40% this year.", vi: "Mua sắm online đã tăng mạnh — lên 40% năm nay." },
          { speaker: "A", en: "And traditional stores (cửa hàng truyền thống)?", vi: "Còn cửa hàng truyền thống thì sao?" },
          { speaker: "B", en: "They fell (giảm) gradually. The trend (xu hướng) is clear.", vi: "Chúng giảm dần. Xu hướng rõ ràng." },
        ]
      },
    ],
    reading_passage: {
      title_en: "Trends in Technology Use", title_vi: "Xu hướng sử dụng công nghệ",
      lines: [
        { en: "Over the past decade (thập kỷ qua), smartphone use has increased (tăng) dramatically.", vi: "Trong thập kỷ qua, việc dùng điện thoại thông minh đã tăng đáng kể." },
        { en: "In 2015, only 30% of Vietnamese owned a smartphone. By 2024, this rose (tăng) to 85%.", vi: "Năm 2015, chỉ 30% người Việt có điện thoại thông minh. Đến 2024, con số này tăng lên 85%." },
        { en: "Cash payments have fallen (giảm) sharply as digital wallets (ví điện tử) grew.", vi: "Thanh toán tiền mặt đã giảm mạnh khi ví điện tử phát triển." },
        { en: "This trend (xu hướng) is expected to continue in the coming years (những năm tới).", vi: "Xu hướng này dự kiến sẽ tiếp tục trong những năm tới." },
      ]
    }
  },

  "Inversion": {
    objectives: [
      { en: "Use inversion for emphasis in formal English", vi: "Dùng đảo ngữ để nhấn mạnh trong tiếng Anh trang trọng" },
      { en: "Form inverted sentences with negative adverbials", vi: "Tạo câu đảo ngữ với trạng từ phủ định" },
    ],
    grammar: [
      { en: "Inversion = move auxiliary BEFORE subject for emphasis", vi: "Đảo ngữ = đưa trợ động từ lên TRƯỚC chủ ngữ để nhấn mạnh" },
      { en: "Never have I seen such beauty! (Tôi chưa bao giờ thấy vẻ đẹp như vậy!)", vi: "Never have I seen such beauty! (Tôi chưa bao giờ thấy vẻ đẹp như vậy!)" },
      { en: "Rarely does he complain. (Anh ấy hiếm khi phàn nàn.)", vi: "Rarely does he complain. (Anh ấy hiếm khi phàn nàn.)" },
      { en: "Not only did she win, but she also broke the record.", vi: "Not only did she win, but she also broke the record. (Không chỉ thắng, cô ấy còn phá kỷ lục.)" },
      { en: "Hardly had I arrived when the meeting started.", vi: "Hardly had I arrived when the meeting started. (Tôi vừa đến thì cuộc họp bắt đầu.)" },
      { en: "Common triggers: Never, Rarely, Seldom, Not only, Hardly, No sooner, Under no circumstances", vi: "Từ kích hoạt phổ biến: Never, Rarely, Seldom, Not only, Hardly, No sooner" },
    ],
    mini_dialogues: [
      { title: "Hội thoại: Dùng đảo ngữ (Using inversion)",
        turns: [
          { speaker: "Speaker", en: "Never have I (tôi chưa bao giờ) tasted such delicious food!", vi: "Tôi chưa bao giờ nếm món ăn ngon đến vậy!" },
          { speaker: "Guest", en: "Rarely do we (chúng tôi hiếm khi) get such compliments. Thank you!", vi: "Chúng tôi hiếm khi nhận được lời khen như vậy. Cảm ơn!" },
          { speaker: "Speaker", en: "Not only is the food excellent (không chỉ đồ ăn xuất sắc), but the service is perfect too!", vi: "Không chỉ đồ ăn xuất sắc, dịch vụ cũng hoàn hảo!" },
        ]
      },
    ],
    reading_passage: {
      title_en: "Inversion in Literature and Speeches", title_vi: "Đảo ngữ trong văn học và bài diễn văn",
      lines: [
        { en: "Inversion (đảo ngữ) is commonly used in formal writing, speeches, and literature.", vi: "Đảo ngữ thường được dùng trong văn viết trang trọng, bài phát biểu và văn học." },
        { en: "Never before has humanity faced (phải đối mặt) such a global challenge.", vi: "Chưa bao giờ trong lịch sử nhân loại phải đối mặt với thách thức toàn cầu như vậy." },
        { en: "Not only does it add emphasis (nhấn mạnh), it also sounds sophisticated (tinh tế).", vi: "Không chỉ thêm nhấn mạnh, nó còn nghe tinh tế hơn." },
        { en: "Seldom do writers use inversion in casual conversation — it's mainly for formal contexts.", vi: "Nhà văn hiếm khi dùng đảo ngữ trong hội thoại thông thường — chủ yếu cho ngữ cảnh trang trọng." },
      ]
    }
  },

  "Subjunctive": {
    objectives: [
      { en: "Use the subjunctive mood in formal expressions", vi: "Dùng lối cầu khẩn (subjunctive) trong biểu đạt trang trọng" },
      { en: "Recognize subjunctive in: suggestions, demands, wishes", vi: "Nhận biết subjunctive trong: gợi ý, yêu cầu, ước muốn" },
    ],
    grammar: [
      { en: "Subjunctive = base verb form (no -s, no past) used in special clauses", vi: "Subjunctive = dạng nguyên thể (không thêm -s, không chia quá khứ) dùng trong mệnh đề đặc biệt" },
      { en: "Recommendation: I suggest he STUDY harder. (NOT 'studies')", vi: "Gợi ý: I suggest he STUDY harder. (không phải 'studies')" },
      { en: "Demand: She demanded that he LEAVE immediately.", vi: "Yêu cầu: She demanded that he LEAVE immediately. (Cô ấy yêu cầu anh ấy rời đi ngay.)" },
      { en: "Wish (unreal): I wish I WERE taller. / If I WERE you, I'd go.", vi: "Ước (không có thực): I wish I WERE taller. / If I WERE you... (dùng 'were' cho mọi chủ ngữ)" },
      { en: "Fixed expressions: God save the Queen! / Be that as it may / Long live the king!", vi: "Cụm cố định: God save the Queen! / Be that as it may / Long live the king!" },
    ],
    mini_dialogues: [
      { title: "Hội thoại: Đề xuất và yêu cầu (Suggestions and demands)",
        turns: [
          { speaker: "Manager", en: "I recommend that everyone ATTEND (tham dự) the training.", vi: "Tôi đề nghị mọi người tham dự buổi đào tạo." },
          { speaker: "Employee", en: "I wish it WERE (ước gì) on a Friday, not a Saturday!", vi: "Ước gì nó vào thứ Sáu, không phải thứ Bảy!" },
          { speaker: "Manager", en: "Be that as it may (dù sao đi nữa), attendance is mandatory.", vi: "Dù sao đi nữa, việc tham dự là bắt buộc." },
        ]
      },
    ],
    reading_passage: {
      title_en: "The Subjunctive in Academic Writing", title_vi: "Lối cầu khẩn trong văn viết học thuật",
      lines: [
        { en: "The subjunctive (lối cầu khẩn) is rare in spoken English but common in formal writing.", vi: "Lối cầu khẩn hiếm trong tiếng Anh nói nhưng phổ biến trong văn viết trang trọng." },
        { en: "Researchers suggest that the hypothesis BE tested further. (not 'is')", vi: "Các nhà nghiên cứu đề xuất rằng giả thuyết cần được kiểm tra thêm." },
        { en: "It is essential that every student SUBMIT their work on time.", vi: "Điều cần thiết là mọi sinh viên phải nộp bài đúng hạn." },
        { en: "Knowing the subjunctive helps you read academic papers more easily.", vi: "Biết lối cầu khẩn giúp bạn đọc tài liệu học thuật dễ dàng hơn." },
      ]
    }
  },

  "Society": {
    objectives: [
      { en: "Discuss social issues: inequality, education, healthcare", vi: "Thảo luận về vấn đề xã hội: bất bình đẳng, giáo dục, y tế" },
      { en: "Use C1-level vocabulary for society and politics", vi: "Dùng từ vựng C1 cho xã hội và chính trị" },
    ],
    vocabulary: [
      { en: "inequality (bất bình đẳng) — Income inequality is a major issue.", vi: "inequality = bất bình đẳng — Income inequality is a major issue." },
      { en: "poverty (nghèo đói) — Poverty rates have fallen globally.", vi: "poverty = nghèo đói — Poverty rates have fallen globally." },
      { en: "discrimination (phân biệt đối xử) — Discrimination in hiring must stop.", vi: "discrimination = phân biệt đối xử — Discrimination in hiring must stop." },
      { en: "welfare (phúc lợi xã hội) — The welfare system supports vulnerable groups.", vi: "welfare = phúc lợi xã hội — The welfare system supports vulnerable groups." },
      { en: "democracy (dân chủ) — Democracy requires active citizen participation.", vi: "democracy = dân chủ — Democracy requires active citizen participation." },
      { en: "policy (chính sách) — New education policies are being implemented.", vi: "policy = chính sách — New education policies are being implemented." },
      { en: "rights (quyền lợi) — Everyone has the right to education.", vi: "rights = quyền lợi — Everyone has the right to education." },
      { en: "infrastructure (cơ sở hạ tầng) — Investment in infrastructure is vital.", vi: "infrastructure = cơ sở hạ tầng — Investment in infrastructure is vital." },
    ],
    mini_dialogues: [
      { title: "Hội thoại: Thảo luận vấn đề xã hội",
        turns: [
          { speaker: "Mai", en: "Income inequality (bất bình đẳng thu nhập) is growing in many countries.", vi: "Bất bình đẳng thu nhập ngày càng gia tăng ở nhiều quốc gia." },
          { speaker: "Tom", en: "Agreed. Better welfare (phúc lợi) policies (chính sách) are essential.", vi: "Đồng ý. Các chính sách phúc lợi tốt hơn là rất cần thiết." },
          { speaker: "Mai", en: "And access to education (tiếp cận giáo dục) must be equal for all.", vi: "Và quyền tiếp cận giáo dục phải bình đẳng cho tất cả mọi người." },
        ]
      },
    ],
    reading_passage: {
      title_en: "Social Challenges of the 21st Century", title_vi: "Thách thức xã hội của thế kỷ 21",
      lines: [
        { en: "Modern societies face (đối mặt) many complex challenges.", vi: "Các xã hội hiện đại đối mặt với nhiều thách thức phức tạp." },
        { en: "Inequality (bất bình đẳng) — both economic and social — remains a pressing issue.", vi: "Bất bình đẳng — cả về kinh tế và xã hội — vẫn là vấn đề cấp bách." },
        { en: "Access to quality healthcare (y tế chất lượng) and education is not equal worldwide.", vi: "Quyền tiếp cận y tế và giáo dục chất lượng không bình đẳng trên toàn thế giới." },
        { en: "Policy makers (nhà hoạch định chính sách) must develop inclusive (toàn diện) solutions.", vi: "Các nhà hoạch định chính sách phải phát triển giải pháp toàn diện." },
        { en: "With cooperation (hợp tác) and political will (ý chí chính trị), change is possible.", vi: "Với sự hợp tác và ý chí chính trị, sự thay đổi là có thể." },
      ]
    }
  },

  "Euphemisms": {
    objectives: [
      { en: "Understand what euphemisms are and why we use them", vi: "Hiểu uyển ngữ là gì và tại sao chúng ta dùng chúng" },
      { en: "Use euphemisms to speak politely about sensitive topics", vi: "Dùng uyển ngữ để nói lịch sự về chủ đề nhạy cảm" },
    ],
    vocabulary: [
      { en: "passed away (qua đời) — euphemism for 'died'", vi: "passed away = qua đời (lịch sự hơn 'died')" },
      { en: "let go / laid off (sa thải) — euphemism for 'fired'", vi: "let go / laid off = bị cho nghỉ việc (lịch sự hơn 'fired')" },
      { en: "between jobs (đang tìm việc) — euphemism for 'unemployed'", vi: "between jobs = đang trong khoảng giữa các công việc (lịch sự hơn 'unemployed')" },
      { en: "senior citizen (người cao tuổi) — euphemism for 'old person'", vi: "senior citizen = người cao tuổi (lịch sự hơn 'old person')" },
      { en: "restroom / comfort station (nhà vệ sinh) — euphemism for 'toilet'", vi: "restroom/comfort station = nhà vệ sinh (lịch sự hơn 'toilet')" },
      { en: "collateral damage (thiệt hại ngoài ý muốn) — military euphemism", vi: "collateral damage = thiệt hại ngoài ý muốn (uyển ngữ quân sự)" },
      { en: "economical with the truth (không hoàn toàn trung thực) — euphemism for 'lying'", vi: "economical with the truth = không hoàn toàn trung thực (uyển ngữ cho 'nói dối')" },
    ],
    grammar: [
      { en: "Euphemisms soften difficult topics: death, unemployment, bodily functions, age", vi: "Uyển ngữ làm nhẹ các chủ đề khó: cái chết, thất nghiệp, chức năng cơ thể, tuổi tác" },
      { en: "Context matters: 'passed away' (formal/sensitive) vs 'died' (neutral/direct)", vi: "Ngữ cảnh quan trọng: 'passed away' (trang trọng/nhạy cảm) vs 'died' (trung lập/thẳng thắn)" },
    ],
    mini_dialogues: [
      { title: "Hội thoại: Tin buồn (Breaking bad news)",
        turns: [
          { speaker: "Sarah", en: "I heard your grandfather passed away (đã qua đời). I'm so sorry.", vi: "Tôi nghe nói ông của bạn đã qua đời. Tôi rất tiếc." },
          { speaker: "Minh", en: "Yes, he did. He was a senior citizen (người cao tuổi) but lived a full life.", vi: "Vâng. Ông là người cao tuổi nhưng đã sống trọn vẹn." },
          { speaker: "Sarah", en: "At least he didn't suffer. Is your family managing OK?", vi: "Ít nhất ông không phải chịu đựng. Gia đình bạn ổn không?" },
          { speaker: "Minh", en: "We're getting through it. Thank you for your kindness (sự tử tế).", vi: "Chúng tôi đang cố vượt qua. Cảm ơn sự tử tế của bạn." },
        ]
      },
    ],
    reading_passage: {
      title_en: "The Art of Saying Things Gently", title_vi: "Nghệ thuật nói nhẹ nhàng",
      lines: [
        { en: "Euphemisms (uyển ngữ) are indirect (gián tiếp) words used to replace harsh or uncomfortable ones.", vi: "Uyển ngữ là những từ gián tiếp dùng để thay thế những từ gay gắt hoặc khó chịu." },
        { en: "In business, employees are 'let go' (cho nghỉ) rather than 'fired' (sa thải).", vi: "Trong kinh doanh, nhân viên bị 'let go' thay vì bị 'fired'." },
        { en: "In healthcare, patients 'pass away' (qua đời) rather than 'die'.", vi: "Trong y tế, bệnh nhân 'pass away' thay vì 'die'." },
        { en: "While euphemisms improve politeness (lịch sự), overuse can obscure (che giấu) the truth.", vi: "Mặc dù uyển ngữ cải thiện sự lịch sự, dùng quá nhiều có thể che giấu sự thật." },
      ]
    }
  },

  "Nuance": {
    objectives: [
      { en: "Understand subtle differences between near-synonyms", vi: "Hiểu sự khác biệt tinh tế giữa các từ đồng nghĩa gần" },
      { en: "Choose the most precise word for each context", vi: "Chọn từ chính xác nhất cho từng ngữ cảnh" },
    ],
    vocabulary: [
      { en: "say vs tell: I said 'hello' (không cần tân ngữ) / I told HIM (cần tân ngữ)", vi: "say vs tell: I said 'hello' (không cần tân ngữ) / I told HIM (cần tân ngữ người nghe)" },
      { en: "look vs see vs watch: LOOK (chủ động) / SEE (thụ động) / WATCH (chú ý, kéo dài)", vi: "look=nhìn chủ động / see=nhìn thấy (tự nhiên) / watch=theo dõi (kéo dài)" },
      { en: "make vs do: MAKE a cake/decision/mistake / DO homework/exercise/business", vi: "MAKE: tạo ra thứ gì đó / DO: thực hiện hoạt động / không thể đổi cho nhau" },
      { en: "big vs large vs great: big (kích thước) / large (kích thước trang trọng hơn) / great (quan trọng)", vi: "big=to (thông thường) / large=to (trang trọng) / great=vĩ đại/quan trọng" },
      { en: "small vs little: small (kích thước) / little (gợi cảm xúc: a little house = dễ thương)", vi: "small=nhỏ (kích thước) / little=nhỏ + gợi cảm xúc (a little house = ngôi nhà nhỏ xinh)" },
      { en: "bring vs take: BRING (toward speaker) / TAKE (away from speaker)", vi: "BRING = mang đến (về phía người nói) / TAKE = mang đi (xa người nói)" },
    ],
    grammar: [
      { en: "Nuance requires context. 'He is thin' (neutral) vs 'He is slim' (positive) vs 'He is scrawny' (negative)", vi: "Nuance đòi hỏi ngữ cảnh: 'thin' (trung lập) vs 'slim' (tích cực) vs 'scrawny' (tiêu cực)" },
      { en: "Connotation = emotional weight: 'cheap' (negative) vs 'affordable' (positive) — same meaning!", vi: "Connotation = sắc thái cảm xúc: 'cheap' (tiêu cực) vs 'affordable' (tích cực) — cùng nghĩa!" },
    ],
    mini_dialogues: [
      { title: "Hội thoại: Lựa chọn từ đúng (Choosing the right word)",
        turns: [
          { speaker: "Editor", en: "You wrote 'the house is cheap'. This sounds negative. Try 'affordable' (hợp túi tiền).", vi: "Bạn viết 'ngôi nhà rẻ'. Nghe tiêu cực. Thử 'affordable' (hợp túi tiền)." },
          { speaker: "Writer", en: "Good point! And 'the business owner' instead of 'the boss' (ông chủ)?", vi: "Điểm hay! Và 'business owner' thay vì 'boss'?" },
          { speaker: "Editor", en: "Exactly. Nuance (sắc thái) changes everything!", vi: "Chính xác. Sắc thái thay đổi tất cả!" },
        ]
      },
    ],
    reading_passage: {
      title_en: "Why Word Choice Matters", title_vi: "Tại sao việc chọn từ lại quan trọng",
      lines: [
        { en: "In English, many words share similar meanings but carry different connotations (hàm ý).", vi: "Trong tiếng Anh, nhiều từ có nghĩa tương tự nhưng mang hàm ý khác nhau." },
        { en: "For example, 'stubborn' (bướng bỉnh) is negative, but 'determined' (quyết tâm) is positive.", vi: "Ví dụ, 'stubborn' mang nghĩa tiêu cực, nhưng 'determined' mang nghĩa tích cực." },
        { en: "A C2 speaker chooses words with precision (sự chính xác) and awareness (nhận thức).", vi: "Người nói C2 chọn từ với sự chính xác và nhận thức rõ ràng." },
        { en: "Reading widely (đọc rộng) is the best way to develop nuance in your writing.", vi: "Đọc rộng là cách tốt nhất để phát triển sắc thái trong bài viết của bạn." },
      ]
    }
  },

  "Philosophy": {
    objectives: [
      { en: "Discuss abstract philosophical ideas in English", vi: "Thảo luận các ý tưởng triết học trừu tượng bằng tiếng Anh" },
      { en: "Use high-level C2 vocabulary for argument and ideas", vi: "Dùng từ vựng C2 cho lập luận và ý tưởng" },
    ],
    vocabulary: [
      { en: "ethics (đạo đức học) — Medical ethics are complex.", vi: "ethics = đạo đức học — Medical ethics are complex." },
      { en: "morality (đạo đức) — Questions of morality are subjective.", vi: "morality = đạo đức — Questions of morality are subjective." },
      { en: "consciousness (ý thức) — What is human consciousness?", vi: "consciousness = ý thức — What is human consciousness?" },
      { en: "perception (nhận thức/tri giác) — Reality is shaped by perception.", vi: "perception = nhận thức/tri giác — Reality is shaped by perception." },
      { en: "paradox (nghịch lý) — The paradox of choice leads to unhappiness.", vi: "paradox = nghịch lý — The paradox of choice leads to unhappiness." },
      { en: "existentialism (chủ nghĩa hiện sinh) — Sartre was an existentialist philosopher.", vi: "existentialism = chủ nghĩa hiện sinh — Sartre was an existentialist." },
      { en: "empirical (thực nghiệm) — Scientific knowledge is empirical.", vi: "empirical = thực nghiệm — Scientific knowledge is empirical." },
      { en: "subjective (chủ quan) vs objective (khách quan) — Art is subjective; science is objective.", vi: "subjective=chủ quan / objective=khách quan — Art is subjective; science is objective." },
    ],
    grammar: [
      { en: "Philosophical writing uses: 'one might argue', 'it could be contended', 'the notion that'", vi: "Văn triết học dùng: 'one might argue' (người ta có thể lập luận), 'the notion that'" },
    ],
    mini_dialogues: [
      { title: "Hội thoại: Câu hỏi triết học (Philosophical questions)",
        turns: [
          { speaker: "A", en: "Do you think morality (đạo đức) is objective (khách quan) or subjective (chủ quan)?", vi: "Bạn nghĩ đạo đức là khách quan hay chủ quan?" },
          { speaker: "B", en: "That's a profound (sâu sắc) question. I believe it's largely subjective.", vi: "Đó là câu hỏi sâu sắc. Tôi tin nó phần lớn mang tính chủ quan." },
          { speaker: "A", en: "But then how do we define (xác định) universal ethics (đạo đức phổ quát)?", vi: "Nhưng vậy thì làm sao chúng ta xác định đạo đức phổ quát?" },
          { speaker: "B", en: "Perhaps that's the central paradox (nghịch lý trung tâm) of philosophy!", vi: "Có lẽ đó chính là nghịch lý trung tâm của triết học!" },
        ]
      },
    ],
    reading_passage: {
      title_en: "The Question of Free Will", title_vi: "Câu hỏi về Ý chí Tự do",
      lines: [
        { en: "Free will (ý chí tự do) is one of philosophy's oldest and most debated (tranh luận nhiều nhất) questions.", vi: "Ý chí tự do là một trong những câu hỏi lâu đời và được tranh luận nhiều nhất trong triết học." },
        { en: "Do humans truly make choices (thực sự đưa ra lựa chọn), or are our actions determined (được định sẵn)?", vi: "Con người có thực sự đưa ra lựa chọn không, hay hành động của chúng ta đã được định sẵn?" },
        { en: "Determinists argue (lập luận) that every event is the result of prior causes.", vi: "Những người tin vào thuyết tất định lập luận rằng mọi sự kiện đều là kết quả của nguyên nhân trước đó." },
        { en: "However, existentialists (những người theo chủ nghĩa hiện sinh) insist we are 'condemned to be free'.", vi: "Tuy nhiên, những người theo chủ nghĩa hiện sinh khẳng định chúng ta 'bị kết án phải tự do'." },
        { en: "This paradox (nghịch lý) continues to challenge human consciousness (ý thức con người).", vi: "Nghịch lý này tiếp tục thách thức ý thức con người." },
      ]
    }
  },

  "Rhetorical": {
    objectives: [
      { en: "Identify and use rhetorical devices in speeches and essays", vi: "Nhận biết và sử dụng biện pháp tu từ trong bài phát biểu và bài luận" },
      { en: "Use: metaphor, simile, anaphora, hyperbole, rhetorical questions", vi: "Dùng: ẩn dụ, so sánh, điệp ngữ, phóng đại, câu hỏi tu từ" },
    ],
    vocabulary: [
      { en: "metaphor (ẩn dụ) — Life is a journey. (Cuộc đời là một hành trình.)", vi: "metaphor = ẩn dụ — Life is a journey. (Cuộc đời là một hành trình.)" },
      { en: "simile (so sánh) — She runs like the wind. (Cô ấy chạy như gió.)", vi: "simile = so sánh — She runs like the wind. (Cô ấy chạy như gió.)" },
      { en: "hyperbole (phóng đại) — I've told you a million times! (Tôi đã nói với bạn triệu lần!)", vi: "hyperbole = phóng đại — I've told you a million times! (phóng đại để nhấn mạnh)" },
      { en: "anaphora (điệp ngữ đầu) — 'We shall fight... we shall fight... we shall fight' (Churchill)", vi: "anaphora = điệp ngữ đầu — lặp đi lặp lại cụm từ ở đầu câu để tạo nhịp điệu và nhấn mạnh" },
      { en: "rhetorical question (câu hỏi tu từ) — Are we going to let this happen? (Chúng ta sẽ để điều này xảy ra?)", vi: "rhetorical question = câu hỏi tu từ — câu hỏi không cần trả lời, dùng để nhấn mạnh" },
      { en: "alliteration (điệp âm) — She sells seashells by the seashore.", vi: "alliteration = điệp âm — lặp lại âm đầu của các từ liên tiếp" },
    ],
    mini_dialogues: [
      { title: "Hội thoại: Phân tích bài phát biểu (Analyzing a speech)",
        turns: [
          { speaker: "Student", en: "What rhetorical device (biện pháp tu từ) is 'Life is a battle'?", vi: "Câu 'Life is a battle' là biện pháp tu từ gì?" },
          { speaker: "Teacher", en: "That's a metaphor (ẩn dụ) — comparing life to a battle directly.", vi: "Đó là ẩn dụ — so sánh trực tiếp cuộc đời với một cuộc chiến." },
          { speaker: "Student", en: "And 'She fought like a tiger'?", vi: "Còn 'She fought like a tiger'?" },
          { speaker: "Teacher", en: "A simile (so sánh)! It uses 'like' to compare. Well done!", vi: "Là so sánh! Nó dùng 'like' để so sánh. Giỏi lắm!" },
        ]
      },
    ],
    reading_passage: {
      title_en: "The Power of Rhetoric", title_vi: "Sức mạnh của Tu từ",
      lines: [
        { en: "Rhetoric (tu từ) is the art of persuasion (nghệ thuật thuyết phục) through language.", vi: "Tu từ là nghệ thuật thuyết phục thông qua ngôn ngữ." },
        { en: "Great leaders use rhetorical devices (biện pháp tu từ) to inspire and motivate.", vi: "Các nhà lãnh đạo vĩ đại dùng biện pháp tu từ để truyền cảm hứng và động viên." },
        { en: "Martin Luther King used anaphora (điệp ngữ): 'I have a dream... I have a dream...'", vi: "Martin Luther King dùng điệp ngữ: 'I have a dream... I have a dream...'" },
        { en: "The metaphor (ẩn dụ) 'the world is a stage' (Shakespeare) shows life's theatrical nature.", vi: "Ẩn dụ 'the world is a stage' (Shakespeare) thể hiện bản chất kịch tính của cuộc sống." },
        { en: "Learning rhetoric makes you a more powerful writer and speaker.", vi: "Học tu từ giúp bạn trở thành người viết và nói mạnh mẽ hơn." },
      ]
    }
  },

  "Register": {
    objectives: [
      { en: "Understand formal, neutral and informal registers", vi: "Hiểu văn phong trang trọng, trung lập và thân mật" },
      { en: "Switch between registers appropriately", vi: "Chuyển đổi văn phong một cách phù hợp" },
    ],
    vocabulary: [
      { en: "Formal: 'I would like to express my gratitude' = Informal: 'Thanks a lot!'", vi: "Trang trọng: 'I would like to express my gratitude' = Thân mật: 'Thanks a lot!'" },
      { en: "Formal: 'commence' = Neutral: 'start' = Informal: 'kick off'", vi: "Trang trọng: 'commence' = Trung lập: 'start' = Thân mật: 'kick off'" },
      { en: "Formal: 'I am writing to enquire' = Informal: 'Just wanted to ask'", vi: "Trang trọng: 'I am writing to enquire' = Thân mật: 'Just wanted to ask'" },
      { en: "Formal: 'terminate' = Neutral: 'end' = Informal: 'wrap up'", vi: "Trang trọng: 'terminate' = Trung lập: 'end' = Thân mật: 'wrap up'" },
      { en: "Formal: 'subsequently' = Neutral: 'then/after' = Informal: 'next'", vi: "Trang trọng: 'subsequently' = Trung lập: 'then' = Thân mật: 'next'" },
    ],
    grammar: [
      { en: "Formal: full forms, passive, long sentences. Informal: contractions, active, short sentences.", vi: "Trang trọng: dạng đầy đủ, bị động, câu dài. Thân mật: rút gọn, chủ động, câu ngắn." },
      { en: "Context determines register: job application (formal) vs text to friend (informal)", vi: "Ngữ cảnh quyết định văn phong: đơn xin việc (trang trọng) vs nhắn tin bạn bè (thân mật)" },
    ],
    mini_dialogues: [
      { title: "Hội thoại: Cùng một ý, hai cách nói (Same meaning, different registers)",
        turns: [
          { speaker: "Formal", en: "I am writing to request (yêu cầu) further information regarding (liên quan đến) the position.", vi: "Tôi viết thư để yêu cầu thêm thông tin liên quan đến vị trí này." },
          { speaker: "Informal", en: "Hey! Just wanted to know more about (biết thêm về) the job. Can you help?", vi: "Hey! Tôi chỉ muốn biết thêm về công việc. Bạn có thể giúp không?" },
          { speaker: "Teacher", en: "Both convey (truyền đạt) the same message — but context determines which to use!", vi: "Cả hai đều truyền đạt cùng một thông điệp — nhưng ngữ cảnh quyết định cái nào nên dùng!" },
        ]
      },
    ],
    reading_passage: {
      title_en: "Register in Professional Communication", title_vi: "Văn phong trong giao tiếp chuyên nghiệp",
      lines: [
        { en: "Register (văn phong) refers to the level of formality (mức độ trang trọng) in language.", vi: "Văn phong là mức độ trang trọng trong ngôn ngữ." },
        { en: "Using the wrong register can cause misunderstandings or appear disrespectful.", vi: "Dùng sai văn phong có thể gây hiểu lầm hoặc có vẻ thiếu tôn trọng." },
        { en: "In a job interview, use formal English: full sentences, polite phrases, professional vocabulary.", vi: "Trong phỏng vấn, dùng tiếng Anh trang trọng: câu đầy đủ, cụm từ lịch sự, từ vựng chuyên nghiệp." },
        { en: "With friends, informal language (ngôn ngữ thân mật) with contractions and slang is natural.", vi: "Với bạn bè, ngôn ngữ thân mật với rút gọn và tiếng lóng là tự nhiên." },
        { en: "A skilled communicator (người giao tiếp giỏi) can switch registers effortlessly.", vi: "Người giao tiếp giỏi có thể chuyển đổi văn phong một cách dễ dàng." },
      ]
    }
  },

  "Pragmatics": {
    objectives: [
      { en: "Understand meaning beyond literal words (implicature)", vi: "Hiểu ý nghĩa vượt ra ngoài nghĩa đen của từ (hàm ngôn)" },
      { en: "Interpret indirect speech acts and politeness strategies", vi: "Diễn giải hành động lời nói gián tiếp và chiến lược lịch sự" },
    ],
    vocabulary: [
      { en: "implicature (hàm ngôn) — What is implied (ngụ ý) but not said directly", vi: "implicature = hàm ngôn — điều được ngụ ý nhưng không nói thẳng" },
      { en: "speech act (hành động lời nói) — a word or phrase that performs an action", vi: "speech act = hành động lời nói — câu thực hiện một hành động xã hội" },
      { en: "face-threatening act (hành vi đe dọa thể diện) — making a request that challenges dignity", vi: "face-threatening act = hành vi đe dọa thể diện — yêu cầu thách thức phẩm giá người khác" },
      { en: "indirect request (yêu cầu gián tiếp) — 'It's hot in here' = please open the window", vi: "indirect request = yêu cầu gián tiếp — 'It's hot in here' = xin hãy mở cửa sổ" },
      { en: "conversational maxims (quy tắc hội thoại) — Grice's: be clear, brief, relevant, truthful", vi: "conversational maxims = quy tắc hội thoại — Grice: rõ ràng, ngắn gọn, liên quan, trung thực" },
    ],
    grammar: [
      { en: "Pragmatics = meaning in context. 'Can you pass the salt?' = NOT a question about ability!", vi: "Pragmatics = ý nghĩa trong ngữ cảnh. 'Can you pass the salt?' = không phải câu hỏi về khả năng!" },
      { en: "Indirect = polite: 'I wonder if you could help' is more polite than 'Help me!'", vi: "Gián tiếp = lịch sự: 'I wonder if you could help' lịch sự hơn 'Help me!'" },
    ],
    mini_dialogues: [
      { title: "Hội thoại: Ý nghĩa ẩn trong lời nói (Implied meaning)",
        turns: [
          { speaker: "Boss", en: "Do you think this report is finished? (Bạn có nghĩ báo cáo này xong chưa?)", vi: "Bạn có nghĩ báo cáo này đã xong chưa?" },
          { speaker: "Employee", en: "(Thinking: This is a hint that it's NOT finished!)", vi: "(Nghĩ: Đây là gợi ý rằng nó chưa xong!)" },
          { speaker: "Employee", en: "I understand — I'll revise (chỉnh sửa) it right away.", vi: "Tôi hiểu — tôi sẽ chỉnh sửa lại ngay." },
          { speaker: "Boss", en: "Good. That's what I was hoping (hy vọng) you'd say!", vi: "Tốt. Đó là điều tôi hy vọng bạn sẽ nói!" },
        ]
      },
    ],
    reading_passage: {
      title_en: "The Hidden Meaning in Language", title_vi: "Ý nghĩa ẩn trong ngôn ngữ",
      lines: [
        { en: "Pragmatics (ngữ dụng học) studies how context shapes meaning in communication.", vi: "Ngữ dụng học nghiên cứu cách ngữ cảnh định hình ý nghĩa trong giao tiếp." },
        { en: "When someone says 'It's cold in here', they might be asking you to close the window.", vi: "Khi ai đó nói 'Trời lạnh quá', họ có thể đang yêu cầu bạn đóng cửa sổ." },
        { en: "Knowing pragmatics means understanding implicature (hàm ngôn) — what is meant, not just what is said.", vi: "Biết ngữ dụng học nghĩa là hiểu hàm ngôn — những gì được ngụ ý, không chỉ những gì được nói." },
        { en: "Native speakers constantly interpret indirect (gián tiếp) meaning automatically.", vi: "Người bản ngữ liên tục diễn giải ý nghĩa gián tiếp một cách tự động." },
        { en: "Mastering pragmatics is the final step to true fluency (sự thông thạo thực sự).", vi: "Thành thạo ngữ dụng học là bước cuối cùng để đạt được sự thông thạo thực sự." },
      ]
    }
  },
};

async function main() {
  console.log("🌱 Seeding final 13 missing lessons...");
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
  console.log(`\n✅ Done: ${updated} lessons`);
}

main().catch(e => { console.error(e); process.exit(1); }).finally(() => prisma.$disconnect());
