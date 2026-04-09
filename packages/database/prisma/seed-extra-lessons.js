const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// Content for lessons that don't have specific content yet
const EXTRA_CONTENT = {
  "Body": {
    objectives: [
      { en: "Name 20+ body parts in English", vi: "Gọi tên 20+ bộ phận cơ thể bằng tiếng Anh" },
      { en: "Describe aches and pains at the doctor", vi: "Mô tả chỗ đau khi đi khám bác sĩ" },
      { en: "Use 'have' and 'my' with body parts", vi: "Dùng 'have' và 'my' với bộ phận cơ thể" },
    ],
    vocabulary: [
      { en: "head (đầu) — My head hurts.", vi: "head = đầu — Đầu tôi đau." },
      { en: "hair (tóc) — She has long hair.", vi: "hair = tóc — Cô ấy có mái tóc dài." },
      { en: "face (mặt) — He has a round face.", vi: "face = mặt — Anh ấy có khuôn mặt tròn." },
      { en: "eye (mắt) — I have brown eyes.", vi: "eye = mắt — Tôi có đôi mắt nâu." },
      { en: "ear (tai) — The dog has big ears.", vi: "ear = tai — Con chó có đôi tai to." },
      { en: "nose (mũi) — My nose is cold.", vi: "nose = mũi — Mũi tôi lạnh." },
      { en: "mouth (miệng) — Open your mouth.", vi: "mouth = miệng — Mở miệng ra." },
      { en: "tooth / teeth (răng) — Brush your teeth twice a day.", vi: "tooth/teeth = răng — Đánh răng hai lần một ngày." },
      { en: "lip (môi) — She has red lips.", vi: "lip = môi — Cô ấy có đôi môi đỏ." },
      { en: "chin (cằm) — He has a strong chin.", vi: "chin = cằm — Anh ấy có cằm chắc." },
      { en: "neck (cổ) — My neck is stiff.", vi: "neck = cổ — Cổ tôi bị cứng." },
      { en: "shoulder (vai) — Carry it on your shoulder.", vi: "shoulder = vai — Mang nó trên vai." },
      { en: "arm (cánh tay) — She broke her arm.", vi: "arm = cánh tay — Cô ấy gãy tay." },
      { en: "elbow (khuỷu tay) — Don't put your elbow on the table.", vi: "elbow = khuỷu tay — Đừng để khuỷu tay lên bàn." },
      { en: "hand (bàn tay) — Wash your hands before eating.", vi: "hand = bàn tay — Rửa tay trước khi ăn." },
      { en: "finger (ngón tay) — I have ten fingers.", vi: "finger = ngón tay — Tôi có mười ngón tay." },
      { en: "chest (ngực) — He has chest pain.", vi: "chest = ngực — Anh ấy đau ngực." },
      { en: "stomach (bụng) — My stomach is full.", vi: "stomach = bụng — Bụng tôi no rồi." },
      { en: "back (lưng) — My back hurts from sitting too long.", vi: "back = lưng — Lưng tôi đau vì ngồi quá lâu." },
      { en: "leg (chân) — She runs fast with her strong legs.", vi: "leg = chân — Cô ấy chạy nhanh với đôi chân khỏe." },
      { en: "knee (đầu gối) — My knee hurts when I walk.", vi: "knee = đầu gối — Đầu gối tôi đau khi đi bộ." },
      { en: "foot / feet (bàn chân) — My feet are tired.", vi: "foot/feet = bàn chân — Bàn chân tôi mỏi." },
      { en: "toe (ngón chân) — I have ten toes.", vi: "toe = ngón chân — Tôi có mười ngón chân." },
      { en: "skin (da) — She has smooth skin.", vi: "skin = da — Cô ấy có làn da mịn màng." },
    ],
    grammar: [
      { en: "Use 'my / your / his / her' before body parts: my hand, your head, his leg", vi: "Dùng 'my/your/his/her' trước bộ phận cơ thể: my hand (tay tôi), your head (đầu bạn)" },
      { en: "Singular vs plural: one eye (một mắt) → two eyes (hai mắt)", vi: "Số ít vs số nhiều: one eye (một mắt) → two eyes (hai mắt)" },
      { en: "Irregular plurals: foot → feet | tooth → teeth | person → people", vi: "Số nhiều bất quy tắc: foot → feet | tooth → teeth" },
      { en: "Aches: My [body part] HURTS. / I have a [body part]ache.", vi: "Đau: My head hurts. (Đầu tôi đau.) / I have a headache. (Tôi bị đau đầu.)" },
      { en: "Common aches: headache (đau đầu), stomachache (đau bụng), toothache (đau răng), backache (đau lưng)", vi: "Đau thông thường: headache (đau đầu), stomachache (đau bụng), toothache (đau răng), backache (đau lưng)" },
    ],
    key_patterns: [
      { en: "I have a headache. (Tôi bị đau đầu.)", vi: "Tôi bị đau đầu." },
      { en: "My stomach hurts. (Bụng tôi đau.)", vi: "Bụng tôi đau." },
      { en: "Touch your nose! / Raise your hand! — commands", vi: "Touch your nose! (Chạm vào mũi!) / Raise your hand! (Giơ tay lên!) — mệnh lệnh" },
      { en: "She has blue eyes and brown hair.", vi: "Cô ấy có đôi mắt xanh và mái tóc nâu." },
      { en: "How many fingers do you have? — Ten.", vi: "Bạn có bao nhiêu ngón tay? — Mười." },
    ],
    mini_dialogues: [
      {
        title: "Hội thoại 1: Tại phòng khám (At the doctor's office)",
        turns: [
          { speaker: "Doctor", en: "What's wrong? (Bạn bị gì vậy?)", vi: "Bạn bị gì vậy?" },
          { speaker: "Patient", en: "I have a headache (đau đầu) and my throat (họng) hurts.", vi: "Tôi bị đau đầu và họng tôi đau." },
          { speaker: "Doctor", en: "Let me check. Open your mouth (miệng), please.", vi: "Để tôi kiểm tra. Mở miệng ra, làm ơn." },
          { speaker: "Patient", en: "My neck (cổ) is also stiff (cứng).", vi: "Cổ tôi cũng bị cứng." },
          { speaker: "Doctor", en: "I see. You need to rest (nghỉ ngơi) and drink water (uống nước).", vi: "Tôi hiểu. Bạn cần nghỉ ngơi và uống nhiều nước." },
        ]
      },
      {
        title: "Hội thoại 2: Mô tả ngoại hình (Describing appearance)",
        turns: [
          { speaker: "Anna", en: "What does your brother look like? (Anh trai bạn trông như thế nào?)", vi: "Anh trai bạn trông như thế nào?" },
          { speaker: "Minh", en: "He has short black hair (tóc đen ngắn) and big brown eyes (mắt nâu to).", vi: "Anh ấy có mái tóc đen ngắn và đôi mắt nâu to." },
          { speaker: "Anna", en: "Is he tall (cao)?", vi: "Anh ấy có cao không?" },
          { speaker: "Minh", en: "Yes, he is very tall. And he has broad shoulders (vai rộng).", vi: "Có, anh ấy rất cao. Và anh ấy có vai rộng." },
        ]
      },
      {
        title: "Hội thoại 3: Simon Says (Trò chơi Simon nói)",
        turns: [
          { speaker: "Teacher", en: "Simon says: Touch your head! (Chạm vào đầu!)", vi: "Simon nói: Chạm vào đầu!" },
          { speaker: "Students", en: "(touch their heads) ✓", vi: "(học sinh chạm vào đầu) ✓" },
          { speaker: "Teacher", en: "Simon says: Point to your nose! (Chỉ vào mũi!)", vi: "Simon nói: Chỉ vào mũi!" },
          { speaker: "Students", en: "(point to their noses) ✓", vi: "(học sinh chỉ vào mũi) ✓" },
          { speaker: "Teacher", en: "Touch your ears! — No 'Simon says'! Don't move!", vi: "Chạm vào tai! — Không có 'Simon nói'! Đừng cử động!" },
        ]
      },
    ],
    reading_passage: {
      title_en: "Going to the Doctor",
      title_vi: "Đi khám bác sĩ",
      lines: [
        { en: "Yesterday, Tom felt sick (cảm thấy ốm). He had a bad headache (đau đầu nặng).", vi: "Hôm qua, Tom cảm thấy ốm. Anh ấy bị đau đầu nặng." },
        { en: "His stomach (bụng) also hurt and his legs (chân) felt weak (yếu).", vi: "Bụng anh ấy cũng đau và chân cảm thấy yếu." },
        { en: "His mother said: 'You need to see (cần đi gặp) a doctor!'", vi: "Mẹ anh nói: 'Con cần đi gặp bác sĩ!'" },
        { en: "At the clinic (phòng khám), the doctor checked his throat (họng) and ears (tai).", vi: "Tại phòng khám, bác sĩ kiểm tra họng và tai của anh." },
        { en: "The doctor said: 'Open your mouth (miệng) and say Ahh!'", vi: "Bác sĩ nói: 'Mở miệng ra và nói Ahh!'" },
        { en: "Tom was diagnosed with (được chẩn đoán là) a fever (sốt) and a sore throat (viêm họng).", vi: "Tom được chẩn đoán là bị sốt và viêm họng." },
        { en: "He got medicine (thuốc) and went home to rest (nghỉ ngơi).", vi: "Anh ấy được cho thuốc và về nhà nghỉ ngơi." },
        { en: "After two days, his body (cơ thể) felt much better (khỏe hơn nhiều)!", vi: "Sau hai ngày, cơ thể anh ấy cảm thấy khỏe hơn nhiều!" },
      ]
    },
    cultural_note: [
      { en: "In English, we say 'I have a headache' — NOT 'my head aches' (informal)", vi: "Trong tiếng Anh, ta nói 'I have a headache' — không nói 'my head aches' (quá trang trọng)" },
      { en: "'Ache' words: headache, stomachache, toothache, backache, heartache", vi: "Các từ ghép với 'ache': headache (đau đầu), stomachache (đau bụng), toothache (đau răng)" },
      { en: "For general pain: 'My [part] hurts' is the most natural expression", vi: "Để nói đau chung: 'My [bộ phận] hurts' là cách tự nhiên nhất" },
    ],
    study_tips: [
      { en: "Point to each body part and say the English word out loud", vi: "Chỉ vào từng bộ phận và nói to từ tiếng Anh" },
      { en: "Draw a body outline and label each part in English", vi: "Vẽ hình người và ghi nhãn từng bộ phận bằng tiếng Anh" },
      { en: "Play 'Simon Says' with friends — great for body parts!", vi: "Chơi 'Simon Says' với bạn bè — rất hay để học bộ phận cơ thể!" },
      { en: "Sing 'Head, Shoulders, Knees and Toes' — a classic English song", vi: "Hát bài 'Head, Shoulders, Knees and Toes' — bài hát tiếng Anh kinh điển" },
    ],
  },

  "Weather": {
    objectives: [
      { en: "Describe weather conditions in English", vi: "Mô tả thời tiết bằng tiếng Anh" },
      { en: "Use 'It is' for weather: It's hot, It's raining", vi: "Dùng 'It is' cho thời tiết: It's hot, It's raining" },
      { en: "Talk about weather preferences and seasons", vi: "Nói về sở thích thời tiết và các mùa" },
    ],
    vocabulary: [
      { en: "sunny (nắng) — It's a sunny day.", vi: "sunny = nắng — Hôm nay trời nắng." },
      { en: "cloudy (nhiều mây) — The sky is cloudy today.", vi: "cloudy = nhiều mây — Trời hôm nay nhiều mây." },
      { en: "rainy (mưa) — Bring an umbrella! It's rainy.", vi: "rainy = mưa — Mang ô đi! Trời đang mưa." },
      { en: "windy (nhiều gió) — It's very windy today.", vi: "windy = nhiều gió — Hôm nay gió to." },
      { en: "hot (nóng) — Summer is very hot in Vietnam.", vi: "hot = nóng — Mùa hè rất nóng ở Việt Nam." },
      { en: "cold (lạnh) — It's cold in winter.", vi: "cold = lạnh — Mùa đông lạnh." },
      { en: "warm (ấm áp) — Spring is warm.", vi: "warm = ấm áp — Mùa xuân ấm áp." },
      { en: "cool (mát mẻ) — October is cool in the north.", vi: "cool = mát mẻ — Tháng Mười mát mẻ ở miền Bắc." },
      { en: "foggy (sương mù) — Drive carefully — it's foggy.", vi: "foggy = sương mù — Lái xe cẩn thận — có sương mù." },
      { en: "stormy (giông bão) — A stormy night is dangerous.", vi: "stormy = giông bão — Đêm giông bão nguy hiểm." },
      { en: "typhoon (bão, lốc) — Typhoon season is in autumn.", vi: "typhoon = bão — Mùa bão là mùa thu." },
      { en: "temperature (nhiệt độ) — The temperature is 35 degrees.", vi: "temperature = nhiệt độ — Nhiệt độ là 35 độ." },
      { en: "umbrella (ô/dù) — Don't forget your umbrella!", vi: "umbrella = ô/dù — Đừng quên mang ô!" },
      { en: "raincoat (áo mưa) — Wear your raincoat!", vi: "raincoat = áo mưa — Mặc áo mưa vào!" },
    ],
    grammar: [
      { en: "Use 'It + is/was' for weather: It is hot. / It was cold yesterday.", vi: "Dùng 'It + is/was' cho thời tiết: It is hot. (Trời nóng.) / It was cold. (Trời lạnh.)" },
      { en: "Weather adjectives: hot, cold, warm, cool, foggy, windy, sunny, cloudy", vi: "Tính từ thời tiết: hot (nóng), cold (lạnh), warm (ấm), cool (mát)" },
      { en: "Continuous for actions: It is raining. / It was snowing.", vi: "Tiếp diễn cho hành động đang xảy ra: It is raining. (Trời đang mưa.)" },
      { en: "Asking: What's the weather like? / How's the weather?", vi: "Hỏi: What's the weather like? (Thời tiết thế nào?)" },
    ],
    key_patterns: [
      { en: "What's the weather like today? — It's sunny and hot.", vi: "Hôm nay thời tiết thế nào? — Trời nắng và nóng." },
      { en: "It is raining heavily (mưa to). Bring your umbrella!", vi: "Trời đang mưa to. Mang ô đi!" },
      { en: "The temperature is about 30 degrees Celsius (độ C).", vi: "Nhiệt độ khoảng 30 độ Celsius." },
      { en: "I love (thích) sunny weather! I hate (ghét) rain.", vi: "Tôi thích trời nắng! Tôi ghét mưa." },
    ],
    mini_dialogues: [
      {
        title: "Hội thoại 1: Nói về thời tiết hôm nay",
        turns: [
          { speaker: "Hoa", en: "What's the weather like today? (Hôm nay thời tiết thế nào?)", vi: "Hôm nay thời tiết thế nào?" },
          { speaker: "Nam", en: "It's very hot (nóng) and sunny (nắng). About 35 degrees!", vi: "Trời rất nóng và nắng. Khoảng 35 độ!" },
          { speaker: "Hoa", en: "Oh no! I don't like hot weather (thời tiết nóng). I prefer (thích hơn) rain.", vi: "Ồ không! Tôi không thích thời tiết nóng. Tôi thích mưa hơn." },
          { speaker: "Nam", en: "Really? I love (yêu) sunny days! Perfect for the beach (bãi biển)!", vi: "Thật không? Tôi thích ngày nắng! Tuyệt cho việc đi biển!" },
        ]
      },
      {
        title: "Hội thoại 2: Lên kế hoạch vì thời tiết",
        turns: [
          { speaker: "Linh", en: "Is it going to rain (sẽ mưa) tomorrow?", vi: "Ngày mai có mưa không?" },
          { speaker: "Tuan", en: "Yes! The forecast (dự báo) says heavy rain (mưa nặng).", vi: "Có! Dự báo nói mưa to." },
          { speaker: "Linh", en: "Then let's cancel (hủy) the picnic and stay home (ở nhà).", vi: "Vậy thì hãy hủy buổi dã ngoại và ở nhà." },
          { speaker: "Tuan", en: "Good idea. We can watch movies (xem phim) instead.", vi: "Ý hay. Chúng ta có thể xem phim thay vì đó." },
        ]
      },
    ],
    reading_passage: {
      title_en: "The Four Seasons in Vietnam",
      title_vi: "Bốn mùa ở Việt Nam",
      lines: [
        { en: "Vietnam has a tropical climate (khí hậu nhiệt đới) with two main seasons (hai mùa chính).", vi: "Việt Nam có khí hậu nhiệt đới với hai mùa chính." },
        { en: "In the south, there is a wet season (mùa mưa) and a dry season (mùa khô).", vi: "Ở miền Nam, có mùa mưa và mùa khô." },
        { en: "The north has four seasons (bốn mùa): spring (xuân), summer (hạ), autumn (thu), winter (đông).", vi: "Miền Bắc có bốn mùa: xuân, hạ, thu, đông." },
        { en: "Summer (mùa hè) is hot (nóng) and humid. Temperatures reach 38–40 degrees.", vi: "Mùa hè nóng và ẩm. Nhiệt độ lên đến 38–40 độ." },
        { en: "Winter (mùa đông) in Hanoi can be cold (lạnh) — sometimes below 15 degrees!", vi: "Mùa đông ở Hà Nội có thể lạnh — đôi khi dưới 15 độ!" },
        { en: "Vietnamese people always check the weather (kiểm tra thời tiết) before going out.", vi: "Người Việt luôn kiểm tra thời tiết trước khi ra ngoài." },
      ]
    }
  },

  "Clothes": {
    objectives: [
      { en: "Name common clothes and accessories", vi: "Gọi tên quần áo và phụ kiện thông dụng" },
      { en: "Describe what someone is wearing", vi: "Mô tả người nào đó đang mặc gì" },
      { en: "Shop for clothes using English phrases", vi: "Mua sắm quần áo bằng tiếng Anh" },
    ],
    vocabulary: [
      { en: "shirt (áo sơ mi) — He wears a white shirt.", vi: "shirt = áo sơ mi — Anh ấy mặc áo sơ mi trắng." },
      { en: "T-shirt (áo phông) — I love wearing T-shirts.", vi: "T-shirt = áo phông — Tôi thích mặc áo phông." },
      { en: "dress (váy đầm) — She is wearing a red dress.", vi: "dress = váy đầm — Cô ấy đang mặc váy đỏ." },
      { en: "pants / trousers (quần dài) — These pants are too long.", vi: "pants/trousers = quần dài — Cái quần này dài quá." },
      { en: "shorts (quần đùi/short) — I wear shorts at home.", vi: "shorts = quần đùi — Tôi mặc quần đùi ở nhà." },
      { en: "skirt (váy) — She wears a skirt to work.", vi: "skirt = váy — Cô ấy mặc váy đi làm." },
      { en: "jacket (áo khoác) — Wear a jacket — it's cold!", vi: "jacket = áo khoác — Mặc áo khoác vào — trời lạnh!" },
      { en: "coat (áo khoác dài) — A winter coat keeps you warm.", vi: "coat = áo khoác dài — Áo khoác mùa đông giữ ấm." },
      { en: "shoes (giày) — These shoes are comfortable.", vi: "shoes = giày — Đôi giày này thoải mái." },
      { en: "sneakers (giày thể thao) — I run in sneakers.", vi: "sneakers = giày thể thao — Tôi chạy bộ với giày thể thao." },
      { en: "sandals (dép/sandal) — Sandals are good in summer.", vi: "sandals = dép/sandal — Dép tốt cho mùa hè." },
      { en: "hat (mũ) — Wear a hat to protect from the sun.", vi: "hat = mũ — Đội mũ để chắn nắng." },
      { en: "glasses (kính mắt) — She wears glasses for reading.", vi: "glasses = kính mắt — Cô ấy đeo kính để đọc sách." },
      { en: "bag (túi xách) — Don't forget your bag!", vi: "bag = túi xách — Đừng quên túi của bạn!" },
    ],
    grammar: [
      { en: "Wear (mặc/đội/đeo): I wear a shirt. / She is wearing a hat.", vi: "Wear: I wear a shirt. (Tôi mặc áo.) / She is wearing a hat. (Cô ấy đang đội mũ.)" },
      { en: "Put on (mặc vào): Put on your jacket! — Give the action of starting to wear", vi: "Put on (mặc vào): Put on your jacket! (Mặc áo khoác vào!) — hành động bắt đầu mặc" },
      { en: "Take off (cởi ra): Take off your shoes at the door.", vi: "Take off (cởi ra): Take off your shoes at the door. (Cởi giày ở cửa.)" },
      { en: "Describing: color + clothes: a blue dress, red shoes, white shirt", vi: "Mô tả: màu + quần áo: a blue dress (váy xanh), red shoes (giày đỏ)" },
    ],
    key_patterns: [
      { en: "What are you wearing? — I'm wearing jeans and a T-shirt.", vi: "Bạn đang mặc gì? — Tôi đang mặc quần jeans và áo phông." },
      { en: "Do you have this in size [S/M/L/XL]?", vi: "Bạn có cái này size [S/M/L/XL] không?" },
      { en: "How much does this cost? — It's 200,000 VND.", vi: "Cái này giá bao nhiêu? — 200.000 đồng." },
      { en: "Can I try this on? (Tôi có thể thử mặc thử không?)", vi: "Can I try this on? = Tôi có thể mặc thử không?" },
    ],
    mini_dialogues: [
      {
        title: "Hội thoại 1: Mua quần áo (Shopping for clothes)",
        turns: [
          { speaker: "Customer", en: "Excuse me, how much is this dress (váy)? (Xin lỗi, cái váy này giá bao nhiêu?)", vi: "Xin lỗi, cái váy này giá bao nhiêu?" },
          { speaker: "Staff", en: "It's 350,000 VND. Would you like to try it on? (Bạn có muốn thử không?)", vi: "350.000 đồng. Bạn có muốn mặc thử không?" },
          { speaker: "Customer", en: "Yes, please. Do you have it in size M? (Bạn có size M không?)", vi: "Vâng, làm ơn. Bạn có size M không?" },
          { speaker: "Staff", en: "Yes! The fitting room (phòng thử đồ) is over there.", vi: "Có! Phòng thử đồ ở đằng kia." },
          { speaker: "Customer", en: "Thank you! I'll take it. (Cảm ơn! Tôi sẽ lấy cái đó.)", vi: "Cảm ơn! Tôi sẽ mua cái đó." },
        ]
      },
      {
        title: "Hội thoại 2: Mô tả quần áo (Describing clothes)",
        turns: [
          { speaker: "Tom", en: "What is Linh wearing (đang mặc) today?", vi: "Hôm nay Linh đang mặc gì?" },
          { speaker: "Mary", en: "She's wearing (đang mặc) a white blouse (áo trắng) and blue jeans (quần jeans xanh).", vi: "Cô ấy mặc áo trắng và quần jeans xanh." },
          { speaker: "Tom", en: "And what shoes (giày) is she wearing?", vi: "Cô ấy mang giày gì?" },
          { speaker: "Mary", en: "White sneakers (giày thể thao trắng). She looks great! (Cô ấy trông tuyệt lắm!)", vi: "Giày thể thao trắng. Cô ấy trông tuyệt lắm!" },
        ]
      },
    ],
    reading_passage: {
      title_en: "Getting Dressed for School",
      title_vi: "Mặc đồ đi học",
      lines: [
        { en: "Every morning, Lan gets dressed (mặc quần áo) quickly for school.", vi: "Mỗi sáng, Lan nhanh chóng mặc quần áo để đi học." },
        { en: "Today, she puts on (mặc vào) her school uniform (đồng phục): a white shirt (áo trắng) and dark pants (quần tối màu).", vi: "Hôm nay, cô ấy mặc đồng phục: áo trắng và quần tối màu." },
        { en: "She puts on her black shoes (giày đen) and her backpack (ba lô).", vi: "Cô ấy xỏ giày đen và khoác ba lô vào." },
        { en: "It's raining, so she takes her raincoat (áo mưa) and an umbrella (ô).", vi: "Trời đang mưa, nên cô ấy mang áo mưa và ô." },
        { en: "Her mother says: 'Don't forget (đừng quên) your hat (mũ)!'", vi: "Mẹ cô nói: 'Đừng quên mũ của con!'" },
        { en: "Lan laughs (cười) and runs out the door. She looks ready (sẵn sàng) for school!", vi: "Lan cười và chạy ra cửa. Cô ấy trông đã sẵn sàng đến trường!" },
      ]
    }
  },

  "Animals": {
    objectives: [
      { en: "Name 20+ common animals in English", vi: "Gọi tên 20+ con vật thông dụng bằng tiếng Anh" },
      { en: "Describe animals and their characteristics", vi: "Mô tả con vật và đặc điểm của chúng" },
      { en: "Use 'It has' and 'It can' with animals", vi: "Dùng 'It has' và 'It can' với con vật" },
    ],
    vocabulary: [
      { en: "dog (chó) — Dogs are loyal animals.", vi: "dog = chó — Chó là loài vật trung thành." },
      { en: "cat (mèo) — My cat sleeps all day.", vi: "cat = mèo — Con mèo của tôi ngủ cả ngày." },
      { en: "bird (chim) — Birds can fly.", vi: "bird = chim — Chim có thể bay." },
      { en: "fish (cá) — Fish live in water.", vi: "fish = cá — Cá sống dưới nước." },
      { en: "horse (ngựa) — Horses run fast.", vi: "horse = ngựa — Ngựa chạy nhanh." },
      { en: "cow (bò) — Cows give us milk.", vi: "cow = bò — Bò cho chúng ta sữa." },
      { en: "pig (lợn/heo) — Pigs are actually smart animals.", vi: "pig = lợn/heo — Lợn thực ra rất thông minh." },
      { en: "chicken (gà) — Chickens lay eggs.", vi: "chicken = gà — Gà đẻ trứng." },
      { en: "duck (vịt) — Ducks can swim and fly.", vi: "duck = vịt — Vịt có thể bơi và bay." },
      { en: "rabbit (thỏ) — Rabbits have long ears.", vi: "rabbit = thỏ — Thỏ có đôi tai dài." },
      { en: "elephant (voi) — Elephants are the largest land animals.", vi: "elephant = voi — Voi là loài động vật trên cạn lớn nhất." },
      { en: "tiger (hổ) — Tigers are dangerous.", vi: "tiger = hổ — Hổ nguy hiểm." },
      { en: "monkey (khỉ) — Monkeys are very clever.", vi: "monkey = khỉ — Khỉ rất thông minh." },
      { en: "snake (rắn) — Some snakes are poisonous.", vi: "snake = rắn — Một số loài rắn có độc." },
      { en: "frog (ếch) — Frogs live near water.", vi: "frog = ếch — Ếch sống gần nước." },
    ],
    grammar: [
      { en: "Animals with 'have': A rabbit HAS long ears. An elephant HAS a long nose (trunk).", vi: "Con vật với 'have': A rabbit HAS long ears. (Thỏ có đôi tai dài.)" },
      { en: "Animals with 'can': A bird CAN fly. A fish CAN swim. A dog CAN run.", vi: "Con vật với 'can': A bird CAN fly. (Chim có thể bay.) A fish CAN swim. (Cá có thể bơi.)" },
      { en: "Animal sounds: A dog barks (sủa). A cat meows (kêu meo). A cow moos (kêu mô ô).", vi: "Tiếng kêu của con vật: chó sủa (bark), mèo kêu meo (meow), bò kêu mô (moo)" },
      { en: "Plural animals: one fish → two fish (không đổi!) | one sheep → two sheep", vi: "Số nhiều đặc biệt: one fish → two fish (không đổi!) | one sheep → two sheep" },
    ],
    key_patterns: [
      { en: "What animal is this? — It's a tiger.", vi: "Con vật này là con gì? — Đó là con hổ." },
      { en: "A dog has four legs (bốn chân) and a tail (đuôi).", vi: "Con chó có bốn chân và một cái đuôi." },
      { en: "My favorite animal is the dolphin (cá heo). It's very intelligent.", vi: "Con vật yêu thích của tôi là cá heo. Nó rất thông minh." },
      { en: "Is this animal dangerous? (Con vật này có nguy hiểm không?)", vi: "Is this animal dangerous? = Con vật này có nguy hiểm không?" },
    ],
    mini_dialogues: [
      {
        title: "Hội thoại 1: Nói về thú cưng (Talking about pets)",
        turns: [
          { speaker: "Leo", en: "Do you have a pet (thú cưng)?", vi: "Bạn có thú cưng không?" },
          { speaker: "Nhi", en: "Yes! I have two cats (mèo) and one dog (chó). What about you?", vi: "Có! Tôi có hai con mèo và một con chó. Còn bạn?" },
          { speaker: "Leo", en: "I have a fish (cá). It's small but beautiful (đẹp).", vi: "Tôi có một con cá. Nó nhỏ nhưng đẹp." },
          { speaker: "Nhi", en: "I love fish! (Tôi thích cá!) Do you know its name?", vi: "Tôi thích cá! Bạn có biết tên nó không?" },
          { speaker: "Leo", en: "Yes — its name is Nemo! (Tên nó là Nemo!)", vi: "Có — tên nó là Nemo!" },
        ]
      },
      {
        title: "Hội thoại 2: Tại vườn thú (At the zoo)",
        turns: [
          { speaker: "Child", en: "Mom! Look! What is that animal? (Đó là con vật gì?)", vi: "Mẹ ơi! Nhìn kìa! Đó là con vật gì?" },
          { speaker: "Mom", en: "That's an elephant (voi). It's the biggest (lớn nhất) land animal!", vi: "Đó là con voi. Nó là loài động vật trên cạn lớn nhất!" },
          { speaker: "Child", en: "Wow! It has a very long nose (mũi dài)!", vi: "Ồ! Nó có cái mũi rất dài!" },
          { speaker: "Mom", en: "That's called a trunk (vòi). Elephants use it to drink (uống nước) and eat!", vi: "Đó gọi là vòi. Voi dùng vòi để uống và ăn!" },
        ]
      },
    ],
    reading_passage: {
      title_en: "My Favorite Animal — The Dog",
      title_vi: "Con vật yêu thích của tôi — Con chó",
      lines: [
        { en: "My favorite animal (con vật yêu thích) is the dog.", vi: "Con vật yêu thích của tôi là con chó." },
        { en: "Dogs are loyal (trung thành) and friendly (thân thiện).", vi: "Chó trung thành và thân thiện." },
        { en: "A dog has four legs (bốn chân), two ears (hai tai), and a tail (một cái đuôi).", vi: "Chó có bốn chân, hai tai và một cái đuôi." },
        { en: "Dogs can run fast (chạy nhanh), swim (bơi), and learn many tricks (nhiều trò).", vi: "Chó có thể chạy nhanh, bơi và học nhiều trò." },
        { en: "My dog is named Bông (white = trắng in Vietnamese). She is two years old.", vi: "Con chó của tôi tên là Bông. Nó được hai tuổi." },
        { en: "Every day, I feed (cho ăn) her and take (dẫn) her for a walk (đi dạo).", vi: "Mỗi ngày, tôi cho nó ăn và dẫn nó đi dạo." },
        { en: "Dogs are called 'man's best friend' (người bạn tốt nhất của con người).", vi: "Chó được gọi là 'người bạn tốt nhất của con người'." },
      ]
    }
  },
};

async function main() {
  console.log("🌱 Adding content to multiple A1 lessons...");

  const lessons = await prisma.lesson.findMany({ include: { level: true } });
  let updated = 0;

  for (const lesson of lessons) {
    let addData = null;
    for (const [key, val] of Object.entries(EXTRA_CONTENT)) {
      if (lesson.titleEn.toLowerCase().includes(key.toLowerCase())) {
        addData = val;
        break;
      }
    }
    if (!addData) continue;

    await prisma.lesson.update({
      where: { id: lesson.id },
      data: { content: JSON.stringify(addData) },
    });
    updated++;
    console.log(`  ✓ ${lesson.titleEn}`);
  }

  console.log(`\n✅ Updated ${updated} lessons`);
}

main()
  .catch(e => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
