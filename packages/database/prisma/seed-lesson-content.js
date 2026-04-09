const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// Bilingual lesson content — every item has en + vi
const LESSON_CONTENT = {
  "Greetings": {
    objectives: [
      { en: "Learn basic greetings (hello, goodbye, good morning...)", vi: "Học các câu chào hỏi cơ bản (hello, goodbye, good morning...)" },
      { en: "Introduce yourself by name and age", vi: "Tự giới thiệu bản thân bằng tên và tuổi" },
      { en: "Ask 'How are you?' and give natural responses", vi: "Hỏi 'Bạn có khỏe không?' và trả lời tự nhiên" },
    ],
    vocabulary: [
      { en: "hello — used when meeting someone", vi: "hello — dùng khi gặp ai đó" },
      { en: "goodbye / bye — used when leaving", vi: "goodbye / bye — dùng khi tạm biệt" },
      { en: "good morning — greeting before noon", vi: "good morning — chào buổi sáng (trước 12h)" },
      { en: "good afternoon — greeting after noon", vi: "good afternoon — chào buổi chiều (12h–6h chiều)" },
      { en: "good evening — greeting in the evening", vi: "good evening — chào buổi tối" },
      { en: "nice to meet you — first-time greeting", vi: "nice to meet you — rất vui được gặp bạn (lần đầu gặp)" },
    ],
    dialogues: [
      { en: "A: Good morning! — B: Good morning! How are you? — A: I'm fine, thanks!", vi: "A: Chào buổi sáng! — B: Chào buổi sáng! Bạn có khỏe không? — A: Tôi khỏe, cảm ơn!" },
      { en: "A: Hi, I'm Tom. — B: Nice to meet you, Tom. I'm Anna.", vi: "A: Chào, tôi là Tom. — B: Rất vui được gặp bạn, Tom. Tôi là Anna." },
    ],
    grammar: [
      { en: "I am fine. (I'm fine.) — Use 'am' with I", vi: "I am fine. (I'm fine.) — Dùng 'am' với I" },
      { en: "She is happy. — Use 'is' with he/she/it", vi: "She is happy. — Dùng 'is' với he/she/it" },
      { en: "They are tired. — Use 'are' with we/you/they", vi: "They are tired. — Dùng 'are' với we/you/they" },
    ],
    cultural_note: [
      { en: "'How are you?' is often just a greeting — not a real question about health", vi: "'How are you?' thường chỉ là lời chào — không phải câu hỏi thực sự về sức khỏe" },
      { en: "Expected answer: 'Fine, thanks' or 'Good, and you?'", vi: "Câu trả lời thông thường: 'Fine, thanks' hoặc 'Good, and you?'" },
    ],
  },
  "Numbers": {
    objectives: [
      { en: "Count from 1 to 100 in English", vi: "Đếm từ 1 đến 100 bằng tiếng Anh" },
      { en: "Say your age, phone number, and address", vi: "Nói tuổi, số điện thoại và địa chỉ của bạn" },
      { en: "Use ordinal numbers (first, second, third...)", vi: "Dùng số thứ tự (first, second, third...)" },
    ],
    grammar: [
      { en: "Cardinal: one, two, three → used for counting", vi: "Số đếm: one, two, three → dùng để đếm" },
      { en: "Ordinal: first, second, third → used for order/rank", vi: "Số thứ tự: first, second, third → dùng cho thứ tự/hạng" },
      { en: "Eleven (11) and twelve (12) are irregular — no pattern", vi: "Eleven (11) và twelve (12) không theo quy luật" },
      { en: "13–19: all end in '-teen' (thirteen, fourteen...)", vi: "13–19: đều kết thúc bằng '-teen' (thirteen, fourteen...)" },
      { en: "20, 30, 40...: all end in '-ty' (twenty, thirty, forty...)", vi: "20, 30, 40...: đều kết thúc bằng '-ty' (twenty, thirty, forty...)" },
    ],
    key_patterns: [
      { en: "I am [number] years old. → I am 25 years old.", vi: "Tôi [số] tuổi. → Tôi 25 tuổi." },
      { en: "My phone number is [number].", vi: "Số điện thoại của tôi là [số]." },
      { en: "There are [number] students in my class.", vi: "Có [số] học sinh trong lớp của tôi." },
    ],
  },
  "Colors": {
    objectives: [
      { en: "Name 10+ common colors in English", vi: "Gọi tên 10+ màu sắc phổ biến bằng tiếng Anh" },
      { en: "Describe objects using color + noun combinations", vi: "Mô tả đồ vật bằng kết hợp màu sắc + danh từ" },
      { en: "Ask and answer about favorite colors", vi: "Hỏi và trả lời về màu sắc yêu thích" },
    ],
    vocabulary: [
      { en: "red — màu đỏ (blood, stop light)", vi: "red — màu đỏ (máu, đèn đỏ)" },
      { en: "blue — màu xanh dương (sky, ocean)", vi: "blue — màu xanh dương (bầu trời, đại dương)" },
      { en: "green — màu xanh lá (grass, nature)", vi: "green — màu xanh lá (cỏ, thiên nhiên)" },
      { en: "yellow — màu vàng (sun, banana)", vi: "yellow — màu vàng (mặt trời, chuối)" },
      { en: "white — màu trắng (snow, cloud)", vi: "white — màu trắng (tuyết, mây)" },
      { en: "black — màu đen (night, coal)", vi: "black — màu đen (đêm tối, than)" },
      { en: "orange — màu cam", vi: "orange — màu cam" },
      { en: "purple / violet — màu tím", vi: "purple / violet — màu tím" },
      { en: "pink — màu hồng", vi: "pink — màu hồng" },
      { en: "brown — màu nâu (chocolate, wood)", vi: "brown — màu nâu (socola, gỗ)" },
    ],
    grammar: [
      { en: "Color BEFORE noun: a red apple ✅ / an apple red ❌", vi: "Màu sắc đứng TRƯỚC danh từ: a red apple ✅ / an apple red ❌" },
      { en: "The + noun + is + color: The sky is blue.", vi: "The + danh từ + is + màu: The sky is blue. (Bầu trời màu xanh.)" },
    ],
    key_patterns: [
      { en: "My favorite color is blue.", vi: "Màu yêu thích của tôi là màu xanh dương." },
      { en: "What color is this? — It's red.", vi: "Màu này là gì? — Đó là màu đỏ." },
      { en: "She is wearing a green dress.", vi: "Cô ấy mặc váy màu xanh lá." },
    ],
  },
  "Present Simple": {
    objectives: [
      { en: "Form positive, negative, and question sentences", vi: "Tạo câu khẳng định, phủ định và câu hỏi" },
      { en: "Use Present Simple for habits and daily routines", vi: "Dùng Thì Hiện Tại Đơn cho thói quen và thói quen hàng ngày" },
      { en: "Know when to use vs Present Continuous", vi: "Biết khi nào dùng so với Thì Hiện Tại Tiếp Diễn" },
    ],
    grammar: [
      { en: "✅ Positive: Subject + base verb (+s/es for he/she/it)", vi: "✅ Khẳng định: Chủ ngữ + động từ nguyên thể (+s/es với he/she/it)" },
      { en: "Example: I work. / She works. / They play. / He plays.", vi: "Ví dụ: I work (Tôi làm việc). / She works (Cô ấy làm việc)." },
      { en: "❌ Negative: Subject + don't/doesn't + base verb", vi: "❌ Phủ định: Chủ ngữ + don't/doesn't + động từ nguyên thể" },
      { en: "Example: I don't work. / She doesn't work.", vi: "Ví dụ: I don't work (Tôi không làm). / She doesn't work (Cô ấy không làm)." },
      { en: "❓ Question: Do/Does + subject + base verb?", vi: "❓ Câu hỏi: Do/Does + chủ ngữ + động từ nguyên thể?" },
      { en: "Example: Do you work? / Does she work?", vi: "Ví dụ: Do you work? (Bạn có làm việc không?) / Does she work?" },
    ],
    uses: [
      { en: "Habits & routines: I drink coffee every morning.", vi: "Thói quen hàng ngày: I drink coffee every morning. (Tôi uống cà phê mỗi sáng.)" },
      { en: "Facts: The Earth orbits the Sun.", vi: "Sự thật: The Earth orbits the Sun. (Trái Đất quay quanh Mặt Trời.)" },
      { en: "Schedules: The train leaves at 9.", vi: "Thời gian biểu: The train leaves at 9. (Tàu khởi hành lúc 9h.)" },
    ],
    time_expressions: [
      { en: "always (luôn luôn) — I always eat breakfast.", vi: "always (luôn luôn) — I always eat breakfast. (Tôi luôn ăn sáng.)" },
      { en: "usually (thường thường) — She usually walks to work.", vi: "usually (thường thường) — She usually walks to work." },
      { en: "often (thường xuyên) — They often go out.", vi: "often (thường xuyên) — They often go out. (Họ thường đi ra ngoài.)" },
      { en: "sometimes (đôi khi) — He sometimes cooks.", vi: "sometimes (đôi khi) — He sometimes cooks. (Đôi khi anh ấy nấu ăn.)" },
      { en: "rarely (hiếm khi) — I rarely watch TV.", vi: "rarely (hiếm khi) — I rarely watch TV. (Tôi hiếm khi xem TV.)" },
      { en: "never (không bao giờ) — She never lies.", vi: "never (không bao giờ) — She never lies. (Cô ấy không bao giờ nói dối.)" },
      { en: "every day / week / month / year", vi: "mỗi ngày / tuần / tháng / năm" },
    ],
    common_mistakes: [
      { en: "❌ She work here → ✅ She works here (add -s for he/she/it)", vi: "❌ She work here → ✅ She works here (thêm -s với he/she/it)" },
      { en: "❌ Do she work? → ✅ Does she work? (use 'does' for he/she/it)", vi: "❌ Do she work? → ✅ Does she work? (dùng 'does' với he/she/it)" },
      { en: "❌ I don't likes it → ✅ I don't like it (no -s after don't/doesn't)", vi: "❌ I don't likes it → ✅ I don't like it (không thêm -s sau don't/doesn't)" },
    ],
  },
  "Past Simple": {
    objectives: [
      { en: "Form regular past tense (verb + -ed)", vi: "Tạo thì quá khứ đơn với động từ có quy tắc (thêm -ed)" },
      { en: "Learn 30+ common irregular verbs", vi: "Học 30+ động từ bất quy tắc thông dụng" },
      { en: "Tell stories and talk about past events", vi: "Kể chuyện và nói về các sự kiện trong quá khứ" },
    ],
    grammar: [
      { en: "✅ Regular verbs: verb + -ed (walk→walked, play→played, study→studied)", vi: "✅ Động từ có quy tắc: thêm -ed (walk→walked, play→played, study→studied)" },
      { en: "⚠️ Spelling: stop→stopped (double consonant), try→tried (y→ied)", vi: "⚠️ Chính tả: stop→stopped (gấp đôi phụ âm), try→tried (y→ied)" },
      { en: "✅ Irregular: go→went, eat→ate, see→saw, buy→bought, have→had", vi: "✅ Động từ bất quy tắc: go→went, eat→ate, see→saw, buy→bought, have→had" },
      { en: "❌ Negative: Subject + didn't + BASE verb (not past form!)", vi: "❌ Phủ định: Chủ ngữ + didn't + động từ NGUYÊN THỂ (không dùng dạng quá khứ!)" },
      { en: "Example: I didn't go. (NOT: I didn't went.)", vi: "Ví dụ: I didn't go. (KHÔNG dùng: I didn't went.)" },
      { en: "❓ Question: Did + subject + BASE verb?", vi: "❓ Câu hỏi: Did + chủ ngữ + động từ NGUYÊN THỂ?" },
      { en: "Example: Did you go? (NOT: Did you went?)", vi: "Ví dụ: Did you go? (KHÔNG dùng: Did you went?)" },
    ],
    common_irregular: [
      { en: "be → was/were | have → had | do → did | say → said", vi: "be → was/were | have → had | do → did | say → said" },
      { en: "go → went | get → got | make → made | know → knew", vi: "go → went | get → got | make → made | know → knew" },
      { en: "see → saw | come → came | think → thought | take → took", vi: "see → saw | come → came | think → thought | take → took" },
      { en: "eat → ate | drink → drank | write → wrote | read → read", vi: "eat → ate | drink → drank | write → wrote | read → read (đọc giống nhau, phát âm khác)" },
      { en: "give → gave | find → found | tell → told | buy → bought", vi: "give → gave | find → found | tell → told | buy → bought" },
    ],
    time_expressions: [
      { en: "yesterday (hôm qua) — I went there yesterday.", vi: "yesterday (hôm qua) — I went there yesterday. (Hôm qua tôi đã đến đó.)" },
      { en: "last night/week/month/year (tối qua/tuần trước/tháng trước/năm ngoái)", vi: "last night/week/month/year" },
      { en: "two days/hours ago (hai ngày/giờ trước) — He left 2 hours ago.", vi: "two days/hours ago (hai ngày/giờ trước)" },
      { en: "in 2020 / in January (vào năm 2020 / vào tháng Giêng)", vi: "in 2020 / in January" },
    ],
    common_mistakes: [
      { en: "❌ I goed → ✅ I went", vi: "❌ I goed → ✅ I went (go là động từ bất quy tắc)" },
      { en: "❌ Did you went? → ✅ Did you go?", vi: "❌ Did you went? → ✅ Did you go? (sau Did dùng động từ nguyên thể)" },
      { en: "❌ She didn't went → ✅ She didn't go", vi: "❌ She didn't went → ✅ She didn't go" },
    ],
  },
  "Present Perfect": {
    objectives: [
      { en: "Connect past experiences to the present", vi: "Kết nối kinh nghiệm quá khứ với hiện tại" },
      { en: "Use: ever, never, already, yet, just, since, for", vi: "Dùng: ever, never, already, yet, just, since, for" },
      { en: "Distinguish Present Perfect vs Past Simple", vi: "Phân biệt Hiện Tại Hoàn Thành vs Quá Khứ Đơn" },
    ],
    grammar: [
      { en: "✅ Positive: Subject + have/has + past participle", vi: "✅ Khẳng định: Chủ ngữ + have/has + quá khứ phân từ" },
      { en: "Example: I have eaten. / She has gone. / They have worked.", vi: "Ví dụ: I have eaten. (Tôi đã ăn rồi.) / She has gone. (Cô ấy đã đi rồi.)" },
      { en: "❌ Negative: I haven't eaten. / She hasn't gone.", vi: "❌ Phủ định: I haven't eaten. / She hasn't gone." },
      { en: "❓ Question: Have you eaten? / Has she gone?", vi: "❓ Câu hỏi: Have you eaten? (Bạn đã ăn chưa?) / Has she gone?" },
    ],
    uses: [
      { en: "Experience (no specific time): I have been to France. (no specific when)", vi: "Kinh nghiệm (không có thời gian cụ thể): I have been to France. (Không nói cụ thể khi nào)" },
      { en: "Recent news: The president has resigned.", vi: "Tin tức gần đây: The president has resigned. (Tổng thống vừa từ chức.)" },
      { en: "Unfinished situation: She has worked here since 2010. (still works!)", vi: "Tình huống chưa kết thúc: She has worked here since 2010. (Vẫn đang làm!)" },
      { en: "Result now: I have lost my keys! (can't find them NOW)", vi: "Kết quả hiện tại: I have lost my keys! (Không tìm thấy NGAY BÂY GIỜ)" },
    ],
    key_expressions: [
      { en: "ever / never: Have you ever tried sushi? — I've never been to Japan.", vi: "ever / never: Have you ever tried sushi? (Bạn đã từng ăn sushi chưa?) — I've never been to Japan. (Tôi chưa bao giờ đến Nhật.)" },
      { en: "already (rồi — done before expected): I've already finished.", vi: "already (rồi — đã làm trước khi mong đợi): I've already finished. (Tôi đã xong rồi.)" },
      { en: "yet (chưa — expected but not done): Have you finished yet? — Not yet.", vi: "yet (chưa — được mong đợi nhưng chưa làm): Have you finished yet? — Not yet. (Chưa.)" },
      { en: "just (vừa mới — very recently): She has just arrived.", vi: "just (vừa mới): She has just arrived. (Cô ấy vừa mới đến.)" },
      { en: "for (khoảng thời gian — duration): I've lived here for 5 years.", vi: "for (khoảng thời gian): I've lived here for 5 years. (Tôi sống ở đây được 5 năm.)" },
      { en: "since (từ một mốc thời gian): I've lived here since 2019.", vi: "since (từ một mốc thời gian): I've lived here since 2019. (Tôi sống ở đây từ năm 2019.)" },
    ],
    vs_past_simple: [
      { en: "✅ Past Simple — specific finished time: I ate at 7pm. / She called yesterday.", vi: "✅ Quá Khứ Đơn — có thời gian xác định: I ate at 7pm. / She called yesterday." },
      { en: "✅ Present Perfect — time unknown/unimportant: I've eaten. / She's called.", vi: "✅ Hiện Tại Hoàn Thành — thời gian không rõ/không quan trọng: I've eaten. / She's called." },
    ],
    common_mistakes: [
      { en: "❌ I have went → ✅ I have gone (use past participle, not past simple)", vi: "❌ I have went → ✅ I have gone (dùng quá khứ phân từ, không phải quá khứ đơn)" },
      { en: "❌ Did you have seen it? → ✅ Have you seen it?", vi: "❌ Did you have seen it? → ✅ Have you seen it?" },
      { en: "❌ I have seen it yesterday → ✅ I saw it yesterday (specific time = Past Simple)", vi: "❌ I have seen it yesterday → ✅ I saw it yesterday (thời gian cụ thể = Quá Khứ Đơn)" },
    ],
  },
  "Work and Career": {
    objectives: [
      { en: "Talk about jobs, workplaces, and responsibilities", vi: "Nói về công việc, nơi làm việc và trách nhiệm" },
      { en: "Discuss career goals and aspirations", vi: "Thảo luận về mục tiêu và khát vọng nghề nghiệp" },
      { en: "Use job interview English confidently", vi: "Dùng tiếng Anh phỏng vấn xin việc tự tin" },
    ],
    vocabulary: [
      { en: "career (sự nghiệp) — Her career in medicine is impressive.", vi: "career (sự nghiệp) — Sự nghiệp y tế của cô ấy rất ấn tượng." },
      { en: "employee (nhân viên) — She is a hardworking employee.", vi: "employee (nhân viên) — Cô ấy là nhân viên chăm chỉ." },
      { en: "employer (nhà tuyển dụng / chủ) — My employer is very fair.", vi: "employer (nhà tuyển dụng / chủ) — Chủ của tôi rất công bằng." },
      { en: "salary (lương) — My salary is $2000/month.", vi: "salary (lương) — Lương của tôi là $2000/tháng." },
      { en: "promotion (thăng chức) — She got a promotion!", vi: "promotion (thăng chức) — Cô ấy được thăng chức!" },
      { en: "resign (từ chức / nghỉ việc) — He resigned last month.", vi: "resign (từ chức / nghỉ việc) — Anh ấy nghỉ việc tháng trước." },
      { en: "deadline (hạn chót) — The deadline is Friday.", vi: "deadline (hạn chót) — Hạn chót là thứ Sáu." },
      { en: "overtime (làm thêm giờ) — I worked overtime this week.", vi: "overtime (làm thêm giờ) — Tuần này tôi làm thêm giờ." },
    ],
    key_patterns: [
      { en: "I work as a [job] for [company].", vi: "Tôi làm việc với tư cách là [công việc] cho [công ty]." },
      { en: "My responsibilities include [tasks].", vi: "Trách nhiệm của tôi bao gồm [các nhiệm vụ]." },
      { en: "I have [X] years of experience in [field].", vi: "Tôi có [X] năm kinh nghiệm trong lĩnh vực [...]." },
    ],
    interview_phrases: [
      { en: "Strength: I am good at problem-solving and communication.", vi: "Điểm mạnh: Tôi giỏi giải quyết vấn đề và giao tiếp." },
      { en: "Weakness: I sometimes focus too much on detail, but I'm improving.", vi: "Điểm yếu: Tôi đôi khi quá chú trọng vào chi tiết, nhưng đang cải thiện." },
      { en: "Motivation: I'm passionate about [field] and want to grow.", vi: "Động lực: Tôi đam mê [lĩnh vực] và muốn phát triển." },
    ],
  },
  "Environment": {
    objectives: [
      { en: "Discuss environmental problems and their causes", vi: "Thảo luận về các vấn đề môi trường và nguyên nhân" },
      { en: "Suggest practical solutions", vi: "Đề xuất các giải pháp thực tế" },
      { en: "Use passive voice naturally in environmental topics", vi: "Dùng câu bị động tự nhiên trong chủ đề môi trường" },
    ],
    vocabulary: [
      { en: "climate change (biến đổi khí hậu) — Climate change is a global crisis.", vi: "climate change (biến đổi khí hậu) — Biến đổi khí hậu là cuộc khủng hoảng toàn cầu." },
      { en: "pollution (ô nhiễm) — Air pollution causes lung disease.", vi: "pollution (ô nhiễm) — Ô nhiễm không khí gây bệnh phổi." },
      { en: "greenhouse gas (khí nhà kính) — CO2 is a greenhouse gas.", vi: "greenhouse gas (khí nhà kính) — CO2 là khí nhà kính." },
      { en: "renewable energy (năng lượng tái tạo) — Solar is renewable energy.", vi: "renewable energy (năng lượng tái tạo) — Năng lượng mặt trời là tái tạo." },
      { en: "biodiversity (đa dạng sinh học) — Deforestation reduces biodiversity.", vi: "biodiversity (đa dạng sinh học) — Phá rừng làm giảm đa dạng sinh học." },
      { en: "sustainable (bền vững) — We need sustainable development.", vi: "sustainable (bền vững) — Chúng ta cần phát triển bền vững." },
      { en: "carbon footprint (dấu chân carbon) — Reduce your carbon footprint!", vi: "carbon footprint (dấu chân carbon) — Hãy giảm dấu chân carbon của bạn!" },
    ],
    grammar: [
      { en: "Passive voice — used when the 'doer' is unknown or unimportant", vi: "Câu bị động — dùng khi người thực hiện không biết hoặc không quan trọng" },
      { en: "Active: People destroy forests. → Passive: Forests are destroyed (by people).", vi: "Chủ động: People destroy forests. → Bị động: Forests are destroyed. (Rừng bị phá hủy.)" },
      { en: "Active: Companies pollute rivers. → Passive: Rivers are polluted.", vi: "Chủ động: Companies pollute rivers. → Bị động: Rivers are polluted. (Sông bị ô nhiễm.)" },
      { en: "Future passive: Resources will be wasted if we don't act.", vi: "Bị động tương lai: Resources will be wasted if we don't act. (Tài nguyên sẽ bị lãng phí.)" },
    ],
    key_phrases: [
      { en: "The main cause of global warming is... (burning fossil fuels)", vi: "Nguyên nhân chính của sự nóng lên toàn cầu là... (đốt nhiên liệu hóa thạch)" },
      { en: "One solution would be to... (invest in renewable energy)", vi: "Một giải pháp là... (đầu tư vào năng lượng tái tạo)" },
      { en: "Individuals can help by... (recycling, using public transport)", vi: "Cá nhân có thể giúp bằng cách... (tái chế, dùng giao thông công cộng)" },
      { en: "Governments should invest in... (clean energy infrastructure)", vi: "Chính phủ nên đầu tư vào... (cơ sở hạ tầng năng lượng sạch)" },
    ],
  },
  "Family Vocabulary": {
    objectives: [
      { en: "Name all family members in English", vi: "Gọi tên tất cả các thành viên trong gia đình bằng tiếng Anh" },
      { en: "Describe family relationships", vi: "Mô tả các mối quan hệ gia đình" },
      { en: "Talk about your family in full sentences", vi: "Nói về gia đình bằng câu hoàn chỉnh" },
    ],
    vocabulary: [
      { en: "mother / mom / mum (mẹ)", vi: "mother / mom / mum = mẹ" },
      { en: "father / dad (bố / cha)", vi: "father / dad = bố / cha" },
      { en: "sister (chị / em gái)", vi: "sister = chị / em gái" },
      { en: "brother (anh / em trai)", vi: "brother = anh / em trai" },
      { en: "daughter (con gái)", vi: "daughter = con gái" },
      { en: "son (con trai)", vi: "son = con trai" },
      { en: "grandmother / grandma (bà ngoại / bà nội)", vi: "grandmother / grandma = bà ngoại / bà nội" },
      { en: "grandfather / grandpa (ông ngoại / ông nội)", vi: "grandfather / grandpa = ông ngoại / ông nội" },
      { en: "aunt (cô / dì)", vi: "aunt = cô / dì" },
      { en: "uncle (chú / cậu / bác)", vi: "uncle = chú / cậu / bác" },
      { en: "cousin (anh/chị/em họ)", vi: "cousin = anh/chị/em họ" },
    ],
    key_patterns: [
      { en: "I have [number] brothers and [number] sisters.", vi: "Tôi có [số] anh/em trai và [số] chị/em gái." },
      { en: "My [family member] is [age] years old.", vi: "... của tôi [tuổi] tuổi." },
      { en: "My [family member] works as a [job].", vi: "... của tôi làm việc là [nghề nghiệp]." },
      { en: "I am an only child. (Tôi là con một.)", vi: "I am an only child. = Tôi là con một." },
    ],
  },
  "Food": {
    objectives: [
      { en: "Name 30+ common foods and drinks", vi: "Gọi tên 30+ thức ăn và đồ uống thông dụng" },
      { en: "Express food preferences and dislikes", vi: "Bày tỏ sở thích và điều không thích về thức ăn" },
      { en: "Order food in a restaurant confidently", vi: "Gọi đồ ăn ở nhà hàng một cách tự tin" },
    ],
    vocabulary: [
      { en: "Fruits: apple (táo), banana (chuối), orange (cam), mango (xoài), grape (nho)", vi: "Trái cây: apple (táo), banana (chuối), orange (cam), mango (xoài), grape (nho)" },
      { en: "Vegetables: carrot (cà rốt), potato (khoai), tomato (cà chua), broccoli (bông cải)", vi: "Rau củ: carrot (cà rốt), potato (khoai), tomato (cà chua), broccoli (bông cải xanh)" },
      { en: "Proteins: chicken (gà), beef (thịt bò), fish (cá), egg (trứng), tofu (đậu hũ)", vi: "Protein: chicken (gà), beef (thịt bò), fish (cá), egg (trứng), tofu (đậu hũ)" },
      { en: "Drinks: water (nước), milk (sữa), juice (nước trái cây), coffee (cà phê), tea (trà)", vi: "Đồ uống: water (nước), milk (sữa), juice (nước ép), coffee (cà phê), tea (trà)" },
    ],
    key_patterns: [
      { en: "I love / I like / I enjoy [food]. — bày tỏ thích", vi: "I love / I like / I enjoy [food]. — dùng để bày tỏ yêu thích" },
      { en: "I don't like / I hate [food]. — bày tỏ không thích", vi: "I don't like / I hate [food]. — dùng để bày tỏ không thích" },
      { en: "Can I have [food], please? — gọi món", vi: "Can I have [food], please? — dùng để gọi món" },
      { en: "I am vegetarian / vegan. — ăn chay", vi: "I am vegetarian (ăn chay có trứng sữa) / vegan (thuần chay)." },
    ],
    restaurant_dialogue: [
      { en: "Waiter: What would you like to order?", vi: "Nhân viên: Bạn muốn gọi gì?" },
      { en: "Customer: I'd like a [dish] and a [drink], please.", vi: "Khách: Cho tôi [món ăn] và [đồ uống], làm ơn." },
      { en: "Waiter: Would you like anything else?", vi: "Nhân viên: Bạn có muốn thêm gì không?" },
      { en: "Customer: No, thank you. Just the bill, please.", vi: "Khách: Không, cảm ơn. Cho tôi tính tiền." },
    ],
  },
};

// Generic content for lessons without specific content
function generateGenericContent(lesson) {
  const typeNames = {
    VOCABULARY: { en: "Vocabulary", vi: "Từ vựng" },
    GRAMMAR: { en: "Grammar", vi: "Ngữ pháp" },
    READING: { en: "Reading", vi: "Đọc hiểu" },
    LISTENING: { en: "Listening", vi: "Nghe" },
    WRITING: { en: "Writing", vi: "Viết" },
    SPEAKING: { en: "Speaking", vi: "Nói" },
  };
  const typeInfo = typeNames[lesson.type] || { en: lesson.type, vi: lesson.type };
  const level = lesson.level?.code || "A1";

  return {
    objectives: [
      { en: `Master ${lesson.titleEn} at ${level} level`, vi: `Nắm vững '${lesson.titleVi}' ở cấp độ ${level}` },
      { en: `Practice ${typeInfo.en.toLowerCase()} skills with real examples`, vi: `Luyện tập kỹ năng ${typeInfo.vi.toLowerCase()} với ví dụ thực tế` },
      { en: `Understand and avoid common mistakes`, vi: `Hiểu và tránh các lỗi thường gặp` },
    ],
    key_points: [
      { en: `This lesson focuses on ${typeInfo.en} — an essential skill at ${level}`, vi: `Bài học này tập trung vào ${typeInfo.vi} — kỹ năng thiết yếu ở cấp ${level}` },
      { en: `Regular practice leads to fluency — 15 minutes/day is enough`, vi: `Luyện tập đều đặn dẫn đến thành thạo — 15 phút mỗi ngày là đủ` },
      { en: `Use real-life context to memorize vocabulary and structures`, vi: `Dùng ngữ cảnh thực tế để ghi nhớ từ vựng và cấu trúc` },
    ],
    study_tips: [
      { en: `Review this lesson after 24 hours for spaced repetition effect`, vi: `Ôn lại bài sau 24 giờ để có hiệu ứng lặp lại theo chu kỳ` },
      { en: `Use flashcards for new vocabulary — click 'Flashcard' on vocabulary cards`, vi: `Dùng flashcard cho từ vựng mới — nhấn 'Flashcard' trên thẻ từ vựng` },
      { en: `Write at least 5 sentences using the new structures you learned`, vi: `Viết ít nhất 5 câu sử dụng các cấu trúc mới bạn vừa học` },
      { en: `Practice speaking out loud — don't just read silently`, vi: `Luyện tập nói to — đừng chỉ đọc thầm` },
    ],
    practice_activities: [
      { en: `Complete the quiz below to test your understanding`, vi: `Hoàn thành bài kiểm tra bên dưới để kiểm tra hiểu biết của bạn` },
      { en: `Use the AI Chat feature to practice conversation`, vi: `Dùng tính năng Chat AI để luyện hội thoại` },
      { en: `Review flashcards in the Flashcard section`, vi: `Ôn lại flashcard trong phần Thẻ ghi nhớ` },
    ],
  };
}

async function main() {
  console.log("🌱 Updating lesson content with bilingual (EN/VI) text...");

  const lessons = await prisma.lesson.findMany({ include: { level: true } });
  console.log(`Found ${lessons.length} lessons`);

  let updated = 0;
  for (const lesson of lessons) {
    let richContent = null;

    // Find matching specific content
    for (const [key, val] of Object.entries(LESSON_CONTENT)) {
      if (lesson.titleEn.toLowerCase().includes(key.toLowerCase())) {
        richContent = val;
        break;
      }
    }

    // Use generic content if no specific match
    if (!richContent) {
      richContent = generateGenericContent(lesson);
    }

    await prisma.lesson.update({
      where: { id: lesson.id },
      data: { content: JSON.stringify(richContent) },
    });
    updated++;
  }

  console.log(`✅ Updated ${updated} lessons with bilingual EN/VI content`);
}

main()
  .catch(e => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
