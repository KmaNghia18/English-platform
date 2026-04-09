// seed.js - Plain Node.js seed script (no TypeScript needed)
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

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

const VOCABULARY_A2 = [
  { word: "always", phonetic: "/ˈɔːlweɪz/", pos: "adverb", en: "At all times; on every occasion", vi: "Luôn luôn", ex_en: "She always smiles.", ex_vi: "Cô ấy luôn luôn mỉm cười." },
  { word: "never", phonetic: "/ˈnevər/", pos: "adverb", en: "At no time", vi: "Không bao giờ", ex_en: "I never eat fast food.", ex_vi: "Tôi không bao giờ ăn đồ ăn nhanh." },
  { word: "sometimes", phonetic: "/ˈsʌmtaɪmz/", pos: "adverb", en: "Occasionally, but not always", vi: "Đôi khi", ex_en: "I sometimes go for a run.", ex_vi: "Đôi khi tôi đi chạy bộ." },
  { word: "weather", phonetic: "/ˈweðər/", pos: "noun", en: "The state of the atmosphere", vi: "Thời tiết", ex_en: "The weather is nice today.", ex_vi: "Hôm nay thời tiết đẹp." },
  { word: "shopping", phonetic: "/ˈʃɒpɪŋ/", pos: "noun", en: "The activity of buying goods", vi: "Mua sắm", ex_en: "I enjoy shopping on weekends.", ex_vi: "Tôi thích mua sắm vào cuối tuần." },
  { word: "travel", phonetic: "/ˈtrævəl/", pos: "verb", en: "To make a journey", vi: "Đi du lịch", ex_en: "I love to travel the world.", ex_vi: "Tôi thích đi du lịch khắp thế giới." },
  { word: "hobby", phonetic: "/ˈhɒbi/", pos: "noun", en: "An activity done for pleasure", vi: "Sở thích", ex_en: "My hobby is painting.", ex_vi: "Sở thích của tôi là vẽ tranh." },
  { word: "sports", phonetic: "/spɔːrts/", pos: "noun", en: "Physical activities or games", vi: "Thể thao", ex_en: "He plays sports every day.", ex_vi: "Anh ấy chơi thể thao mỗi ngày." },
  { word: "music", phonetic: "/ˈmjuːzɪk/", pos: "noun", en: "Organized sound for listening", vi: "Âm nhạc", ex_en: "I listen to music when I study.", ex_vi: "Tôi nghe nhạc khi học bài." },
  { word: "market", phonetic: "/ˈmɑːrkɪt/", pos: "noun", en: "A place for buying and selling", vi: "Chợ, thị trường", ex_en: "We go to the market on Sunday.", ex_vi: "Chúng tôi đi chợ vào chủ nhật." },
  { word: "restaurant", phonetic: "/ˈrestərɒnt/", pos: "noun", en: "A place serving meals", vi: "Nhà hàng", ex_en: "Let's eat at that restaurant.", ex_vi: "Hãy ăn ở nhà hàng đó nhé." },
  { word: "hospital", phonetic: "/ˈhɒspɪtl/", pos: "noun", en: "A building where sick people are treated", vi: "Bệnh viện", ex_en: "The hospital is near my house.", ex_vi: "Bệnh viện gần nhà tôi." },
  { word: "city", phonetic: "/ˈsɪti/", pos: "noun", en: "A large town", vi: "Thành phố", ex_en: "Ho Chi Minh City is very busy.", ex_vi: "Thành phố Hồ Chí Minh rất náo nhiệt." },
  { word: "help", phonetic: "/help/", pos: "verb", en: "To make things easier for someone", vi: "Giúp đỡ", ex_en: "Can you help me with this?", ex_vi: "Bạn có thể giúp tôi với việc này không?" },
  { word: "busy", phonetic: "/ˈbɪzi/", pos: "adjective", en: "Having many things to do", vi: "Bận rộn", ex_en: "I am very busy today.", ex_vi: "Hôm nay tôi rất bận." },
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
  { word: "deadline", phonetic: "/ˈdedlaɪn/", pos: "noun", en: "The latest time to complete something", vi: "Thời hạn hoàn thành", ex_en: "The deadline is Friday.", ex_vi: "Thời hạn là thứ Sáu." },
  { word: "feedback", phonetic: "/ˈfiːdbæk/", pos: "noun", en: "Information about reactions to work", vi: "Phản hồi, nhận xét", ex_en: "Please give me your feedback.", ex_vi: "Hãy cho tôi phản hồi của bạn." },
  { word: "opportunity", phonetic: "/ˌɒpəˈtjuːnɪti/", pos: "noun", en: "A chance to do something", vi: "Cơ hội", ex_en: "Don't miss this opportunity!", ex_vi: "Đừng bỏ lỡ cơ hội này!" },
  { word: "available", phonetic: "/əˈveɪləbl/", pos: "adjective", en: "Free or able to be used", vi: "Có sẵn, rảnh", ex_en: "Are you available tomorrow?", ex_vi: "Bạn có rảnh ngày mai không?" },
  { word: "improve", phonetic: "/ɪmˈpruːv/", pos: "verb", en: "To make or become better", vi: "Cải thiện", ex_en: "I want to improve my English.", ex_vi: "Tôi muốn cải thiện tiếng Anh của mình." },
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

const LESSONS_A1 = [
  { titleEn: "Greetings & Introductions", titleVi: "Chào hỏi & Giới thiệu bản thân", type: "VOCABULARY", order: 1, durationMin: 10, xpReward: 10, descriptionEn: "Learn how to greet people and introduce yourself.", descriptionVi: "Học cách chào hỏi và giới thiệu bản thân.", content: { intro: "Greetings are the first thing you learn in any language.", sections: [{ title: "Basic Greetings", icon: "👋", items: [{ en: "Hello / Hi", vi: "Xin chào", note: "Most common greeting" }, { en: "Good morning", vi: "Chào buổi sáng", note: "Before 12pm" }, { en: "Good evening", vi: "Chào buổi tối", note: "After 6pm" }] }], tips: ["'Hi' is more casual than 'Hello'", "Always smile when greeting"], exercises: [{ q: "How do you say 'xin chào'?", options: ["Hello", "Goodbye", "Thanks", "Sorry"], answer: 0 }] } },
  { titleEn: "Present Simple Tense", titleVi: "Thì hiện tại đơn", type: "GRAMMAR", order: 2, durationMin: 15, xpReward: 15, descriptionEn: "The most basic tense for habits and facts.", descriptionVi: "Thì cơ bản nhất dùng cho thói quen và sự thật.", content: { intro: "Present simple is used for habits, routines, and general facts.", sections: [{ title: "Positive Form", icon: "✅", items: [{ en: "I/You/We/They + base verb", vi: "Tôi/Bạn + động từ gốc", note: "No change" }, { en: "He/She/It + verb + s/es", vi: "Anh ấy/Cô ấy + động từ + s/es", note: "Add -s/-es" }] }], tips: ["He/She/It always adds -s", "Use 'don't' for negatives with I/you/we/they"], exercises: [{ q: "She ___ (work) at a bank.", options: ["work", "works", "working", "worked"], answer: 1 }] } },
  { titleEn: "Numbers 1-100", titleVi: "Số đếm từ 1 đến 100", type: "VOCABULARY", order: 3, durationMin: 10, xpReward: 10, descriptionEn: "Learn to count and use numbers.", descriptionVi: "Học đếm số và sử dụng số trong hội thoại.", content: { intro: "Numbers are essential for daily communication.", sections: [{ title: "Basic Numbers", icon: "🔢", items: [{ en: "one, two, three, four, five", vi: "một, hai, ba, bốn, năm", note: "1-5" }, { en: "six, seven, eight, nine, ten", vi: "sáu, bảy, tám, chín, mười", note: "6-10" }, { en: "twenty, thirty, forty, fifty", vi: "hai mươi, ba mươi, bốn mươi, năm mươi", note: "Tens" }] }], tips: ["Teens: thirteen = thir + teen", "Compound: twenty-one, thirty-five"], exercises: [{ q: "How do you say '25'?", options: ["twenty-five", "two-five", "five-twenty", "fifty-two"], answer: 0 }] } },
  { titleEn: "Colors & Descriptions", titleVi: "Màu sắc & Mô tả", type: "VOCABULARY", order: 4, durationMin: 8, xpReward: 10, descriptionEn: "Learn colors and basic adjectives.", descriptionVi: "Học màu sắc và tính từ cơ bản.", content: { intro: "Colors and adjectives help you describe the world.", sections: [{ title: "Basic Colors", icon: "🎨", items: [{ en: "red, blue, green, yellow", vi: "đỏ, xanh dương, xanh lá, vàng", note: "Primary colors" }, { en: "white, black, orange, purple", vi: "trắng, đen, cam, tím", note: "More colors" }] }], tips: ["Adjectives come before nouns: a red car", "Colors can be used as adjectives: the sky is blue"], exercises: [{ q: "What color is the sky?", options: ["red", "blue", "green", "yellow"], answer: 1 }] } },
  { titleEn: "Family Members", titleVi: "Các thành viên gia đình", type: "VOCABULARY", order: 5, durationMin: 10, xpReward: 10, descriptionEn: "Learn vocabulary for family relationships.", descriptionVi: "Học từ vựng về các mối quan hệ gia đình.", content: { intro: "Family is an important topic in everyday English.", sections: [{ title: "Immediate Family", icon: "👨‍👩‍👧‍👦", items: [{ en: "mother / mom / mum", vi: "mẹ", note: "Female parent" }, { en: "father / dad", vi: "bố/cha", note: "Male parent" }, { en: "brother / sister", vi: "anh/em trai / chị/em gái", note: "Siblings" }] }], tips: ["'Mom' is American, 'Mum' is British", "'Sibling' means brother or sister"], exercises: [{ q: "What is 'anh trai' in English?", options: ["sister", "brother", "father", "uncle"], answer: 1 }] } },
  { titleEn: "Days & Time", titleVi: "Các ngày & Thời gian", type: "VOCABULARY", order: 6, durationMin: 12, xpReward: 12, descriptionEn: "Learn days of the week and telling time.", descriptionVi: "Học các ngày trong tuần và cách nói giờ.", content: { intro: "Knowing days and time is essential for making plans.", sections: [{ title: "Days of the Week", icon: "📅", items: [{ en: "Monday, Tuesday, Wednesday", vi: "Thứ Hai, Thứ Ba, Thứ Tư", note: "First three days" }, { en: "Thursday, Friday", vi: "Thứ Năm, Thứ Sáu", note: "Workdays" }, { en: "Saturday, Sunday", vi: "Thứ Bảy, Chủ Nhật", note: "Weekend" }] }], tips: ["Days start with capital letters", "The week starts on Monday in Vietnam, Sunday in USA"], exercises: [{ q: "What comes after Friday?", options: ["Thursday", "Saturday", "Sunday", "Monday"], answer: 1 }] } },
];

const LESSONS_A2 = [
  { titleEn: "Past Simple Tense", titleVi: "Thì quá khứ đơn", type: "GRAMMAR", order: 1, durationMin: 15, xpReward: 15, descriptionEn: "Talk about completed past events.", descriptionVi: "Nói về các sự kiện đã hoàn thành trong quá khứ.", content: { intro: "Past simple is used for completed actions in the past.", sections: [{ title: "Regular Verbs", icon: "✅", items: [{ en: "work → worked", vi: "làm việc → đã làm việc", note: "Add -ed" }, { en: "play → played", vi: "chơi → đã chơi", note: "Add -ed" }] }, { title: "Irregular Verbs", icon: "⚠️", items: [{ en: "go → went", vi: "đi → đã đi", note: "Irregular" }, { en: "eat → ate", vi: "ăn → đã ăn", note: "Irregular" }, { en: "see → saw", vi: "thấy → đã thấy", note: "Irregular" }] }], tips: ["Common irregulars: go/went, eat/ate, have/had", "Use 'did not' for negatives"], exercises: [{ q: "She ___ (go) to school yesterday.", options: ["go", "goes", "went", "gone"], answer: 2 }] } },
  { titleEn: "Shopping & Prices", titleVi: "Mua sắm & Giá cả", type: "VOCABULARY", order: 2, durationMin: 12, xpReward: 12, descriptionEn: "Vocabulary for shopping situations.", descriptionVi: "Từ vựng cho các tình huống mua sắm.", content: { intro: "Shopping requires specific language for prices and requests.", sections: [{ title: "Shopping Phrases", icon: "🛒", items: [{ en: "How much is this?", vi: "Cái này giá bao nhiêu?", note: "Asking price" }, { en: "That's too expensive.", vi: "Đắt quá.", note: "Negotiating" }, { en: "I'll take it.", vi: "Tôi lấy cái này.", note: "Buying" }] }], tips: ["Use 'How much' for prices", "Be polite: 'Could I have...' is more polite than 'Give me'"], exercises: [{ q: "How do you ask about price?", options: ["How many?", "How much?", "What is?", "How big?"], answer: 1 }] } },
  { titleEn: "Future Plans: Going To", titleVi: "Kế hoạch tương lai: Going To", type: "GRAMMAR", order: 3, durationMin: 15, xpReward: 15, descriptionEn: "Express future plans and intentions.", descriptionVi: "Diễn đạt kế hoạch và ý định trong tương lai.", content: { intro: "'Going to' is used for planned future actions and predictions.", sections: [{ title: "Structure", icon: "🔮", items: [{ en: "am/is/are + going to + verb", vi: "am/is/are + going to + động từ", note: "Basic structure" }, { en: "I'm going to study tonight.", vi: "Tối nay tôi sẽ học bài.", note: "Example" }] }], tips: ["Use 'going to' for plans already decided", "'Will' is for spontaneous decisions"], exercises: [{ q: "She ___ going to call tomorrow.", options: ["am", "is", "are", "be"], answer: 1 }] } },
];

const LESSONS_B1 = [
  { titleEn: "Present Perfect Tense", titleVi: "Thì hiện tại hoàn thành", type: "GRAMMAR", order: 1, durationMin: 20, xpReward: 20, descriptionEn: "Connect past experiences to the present.", descriptionVi: "Kết nối kinh nghiệm quá khứ với hiện tại.", content: { intro: "Present perfect connects the past to the present moment.", sections: [{ title: "Structure", icon: "⏰", items: [{ en: "have/has + past participle", vi: "have/has + quá khứ phân từ", note: "Basic form" }, { en: "I have been to Japan.", vi: "Tôi đã từng đến Nhật.", note: "Experience" }, { en: "She has just finished.", vi: "Cô ấy vừa mới xong.", note: "Just/already" }] }], tips: ["Use with: just, already, yet, ever, never", "With 'for' and 'since' for duration"], exercises: [{ q: "I ___ (visit) London three times.", options: ["visit", "visited", "have visited", "am visiting"], answer: 2 }] } },
  { titleEn: "Work & Career Vocabulary", titleVi: "Từ vựng công việc & sự nghiệp", type: "VOCABULARY", order: 2, durationMin: 15, xpReward: 15, descriptionEn: "Essential vocabulary for the workplace.", descriptionVi: "Từ vựng cần thiết cho môi trường công sở.", content: { intro: "Work vocabulary helps you communicate professionally.", sections: [{ title: "Job Roles", icon: "💼", items: [{ en: "manager, employee, colleague", vi: "quản lý, nhân viên, đồng nghiệp", note: "People" }, { en: "client, customer, supplier", vi: "khách hàng, người mua, nhà cung cấp", note: "External" }] }, { title: "Work Actions", icon: "⚡", items: [{ en: "collaborate, delegate, report to", vi: "cộng tác, ủy quyền, báo cáo cho", note: "Verbs" }, { en: "meet a deadline, go on leave", vi: "hoàn thành đúng hạn, đi nghỉ phép", note: "Phrases" }] }], tips: ["'Colleague' = coworker (American English)", "Use formal language in work emails"], exercises: [{ q: "What does 'deadline' mean?", options: ["Thời gian rảnh", "Thời hạn hoàn thành", "Ngày nghỉ", "Cuộc họp"], answer: 1 }] } },
  { titleEn: "Describing Trends & Changes", titleVi: "Mô tả xu hướng và thay đổi", type: "WRITING", order: 3, durationMin: 20, xpReward: 20, descriptionEn: "Language to describe graphs and trends.", descriptionVi: "Ngôn ngữ để mô tả biểu đồ và xu hướng.", content: { intro: "Trend language is essential for academic and business writing.", sections: [{ title: "Rise Vocabulary", icon: "📈", items: [{ en: "increase, rise, climb, grow, go up", vi: "tăng, leo thang, phát triển", note: "Upward" }] }, { title: "Fall Vocabulary", icon: "📉", items: [{ en: "decrease, fall, drop, decline", vi: "giảm, sụt giảm, suy giảm", note: "Downward" }] }], tips: ["Use adverbs: dramatically, gradually, slightly", "sharply = dramatically = rapidly"], exercises: [{ q: "Sales ___ by 20% last month.", options: ["risen", "increased", "grow", "climbed up"], answer: 1 }] } },
  { titleEn: "Conditionals: If Clauses", titleVi: "Câu điều kiện", type: "GRAMMAR", order: 4, durationMin: 20, xpReward: 20, descriptionEn: "Learn to express conditions and results.", descriptionVi: "Học cách diễn đạt điều kiện và kết quả.", content: { intro: "Conditionals express what will or would happen under certain conditions.", sections: [{ title: "Zero Conditional", icon: "0️⃣", items: [{ en: "If + present, present", vi: "Nếu + hiện tại, hiện tại", note: "General truth" }, { en: "If you heat water, it boils.", vi: "Nếu bạn đun nước, nó sẽ sôi.", note: "Example" }] }, { title: "First Conditional", icon: "1️⃣", items: [{ en: "If + present, will + verb", vi: "Nếu + hiện tại, will + động từ", note: "Real possibility" }, { en: "If it rains, I will stay home.", vi: "Nếu trời mưa, tôi sẽ ở nhà.", note: "Example" }] }], tips: ["Zero = facts/habits, First = real future possibilities", "Second = unreal/hypothetical situations"], exercises: [{ q: "If she studies hard, she ___ pass.", options: ["will", "would", "should", "might"], answer: 0 }] } },
];

async function main() {
  console.log("🌱 Seeding database...");

  // Levels
  const levelData = [
    { code: "A1", nameEn: "Beginner", nameVi: "Sơ cấp", order: 1, minXP: 0, color: "#22c55e", descriptionEn: "Can understand very basic expressions.", descriptionVi: "Có thể hiểu các cụm từ rất cơ bản." },
    { code: "A2", nameEn: "Elementary", nameVi: "Tiền trung cấp", order: 2, minXP: 500, color: "#10b981", descriptionEn: "Can communicate in simple and routine tasks.", descriptionVi: "Có thể giao tiếp trong các tình huống đơn giản." },
    { code: "B1", nameEn: "Intermediate", nameVi: "Trung cấp", order: 3, minXP: 1500, color: "#eab308", descriptionEn: "Can understand main points of standard input.", descriptionVi: "Có thể hiểu các điểm chính của các tình huống phổ biến." },
    { code: "B2", nameEn: "Upper-Intermediate", nameVi: "Trung cao cấp", order: 4, minXP: 3000, color: "#f97316", descriptionEn: "Can understand complex texts and interact fluently.", descriptionVi: "Có thể hiểu văn bản phức tạp." },
    { code: "C1", nameEn: "Advanced", nameVi: "Cao cấp", order: 5, minXP: 6000, color: "#ef4444", descriptionEn: "Can express ideas fluently.", descriptionVi: "Có thể diễn đạt ý tưởng một cách trôi chảy." },
    { code: "C2", nameEn: "Proficient", nameVi: "Thành thạo", order: 6, minXP: 10000, color: "#8b5cf6", descriptionEn: "Can understand virtually everything.", descriptionVi: "Có thể hiểu hầu hết mọi thứ." },
  ];

  const levels = {};
  for (const lvl of levelData) {
    const existing = await prisma.level.findUnique({ where: { code: lvl.code } });
    if (!existing) {
      levels[lvl.code] = await prisma.level.create({ data: lvl });
    } else {
      levels[lvl.code] = existing;
    }
  }
  console.log("✅ Levels seeded (6)");

  // Vocabulary
  const vocabGroups = [
    { data: VOCABULARY_A1, code: "A1" },
    { data: VOCABULARY_A2, code: "A2" },
    { data: VOCABULARY_B1, code: "B1" },
    { data: VOCABULARY_B2, code: "B2" },
  ];

  for (const { data, code } of vocabGroups) {
    const level = levels[code];
    if (!level) continue;
    let count = 0;
    for (const v of data) {
      const existing = await prisma.vocabulary.findFirst({ where: { word: v.word, levelId: level.id } });
      if (!existing) {
        await prisma.vocabulary.create({
          data: {
            word: v.word, phonetic: v.phonetic, partOfSpeech: v.pos,
            definitionEn: v.en, definitionVi: v.vi,
            exampleEn: v.ex_en, exampleVi: v.ex_vi,
            levelId: level.id, isPublished: true, tags: "[]",
          },
        });
        count++;
      }
    }
    console.log(`✅ ${code} vocabulary seeded (${count} new words)`);
  }

  // Lessons
  const lessonGroups = [
    { data: LESSONS_A1, code: "A1" },
    { data: LESSONS_A2, code: "A2" },
    { data: LESSONS_B1, code: "B1" },
  ];

  for (const { data, code } of lessonGroups) {
    const level = levels[code];
    if (!level) continue;
    let count = 0;
    for (const lesson of data) {
      const existing = await prisma.lesson.findFirst({ where: { titleEn: lesson.titleEn, levelId: level.id } });
      if (!existing) {
        await prisma.lesson.create({
          data: {
            titleEn: lesson.titleEn, titleVi: lesson.titleVi,
            type: lesson.type, order: lesson.order,
            durationMin: lesson.durationMin, xpReward: lesson.xpReward,
            descriptionEn: lesson.descriptionEn, descriptionVi: lesson.descriptionVi,
            content: lesson.content, levelId: level.id, isPublished: true,
          },
        });
        count++;
      }
    }
    console.log(`✅ ${code} lessons seeded (${count} lessons)`);
  }

  // Flashcard deck + cards from vocabulary
  let deck = await prisma.flashcardDeck.findFirst({ where: { name: "Global Vocabulary" } });
  if (!deck) {
    deck = await prisma.flashcardDeck.create({
      data: { name: "Global Vocabulary", description: "All vocabulary words for review", isSystem: true },
    });
  }

  const allVocab = await prisma.vocabulary.findMany({ where: { isPublished: true } });
  let fcCount = 0;
  for (const vocab of allVocab) {
    const existing = await prisma.flashcard.findFirst({ where: { vocabularyId: vocab.id } });
    if (!existing) {
      await prisma.flashcard.create({
        data: {
          deckId: deck.id, vocabularyId: vocab.id,
          frontText: vocab.word,
          backText: `${vocab.definitionVi}\n${vocab.phonetic || ""} — ${vocab.partOfSpeech || ""}\n"${vocab.exampleEn || ""}"`,
        },
      });
      fcCount++;
    }
  }
  console.log(`✅ Flashcards seeded (${fcCount} cards)`);

  // Achievements
  const achievements = [
    { type: "STREAK", nameEn: "7-Day Warrior", nameVi: "Chiến binh 7 ngày", descEn: "7-day streak", descVi: "7 ngày học liên tiếp", xpReward: 50, condition: JSON.stringify({ type: "streak", threshold: 7 }) },
    { type: "VOCABULARY", nameEn: "Word Collector", nameVi: "Nhà sưu tập từ", descEn: "Learn 100 words", descVi: "Học 100 từ vựng", xpReward: 100, condition: JSON.stringify({ type: "vocabulary", threshold: 100 }) },
    { type: "LESSON_COMPLETE", nameEn: "Quick Learner", nameVi: "Học nhanh", descEn: "Complete 10 lessons", descVi: "Hoàn thành 10 bài học", xpReward: 50, condition: JSON.stringify({ type: "lessons", threshold: 10 }) },
    { type: "QUIZ_PERFECT", nameEn: "Perfect Score", nameVi: "Điểm tuyệt đối", descEn: "Score 100%", descVi: "Đạt 100%", xpReward: 75, condition: JSON.stringify({ type: "quiz_score", threshold: 100 }) },
  ];

  for (const ach of achievements) {
    const existing = await prisma.achievement.findFirst({ where: { nameEn: ach.nameEn } });
    if (!existing) await prisma.achievement.create({ data: ach });
  }
  console.log(`✅ Achievements seeded (${achievements.length})`);

  const totalWords = VOCABULARY_A1.length + VOCABULARY_A2.length + VOCABULARY_B1.length + VOCABULARY_B2.length;
  const totalLessons = LESSONS_A1.length + LESSONS_A2.length + LESSONS_B1.length;
  console.log(`\n🎉 Seed complete! ${totalWords} words | ${totalLessons} lessons | ${fcCount} flashcards`);
}

main().catch(console.error).finally(() => prisma.$disconnect());
