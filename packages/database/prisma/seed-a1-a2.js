const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const CONTENT = {
  "Family Members": {
    objectives: [
      { en: "Name all family members in English", vi: "Gọi tên tất cả thành viên gia đình bằng tiếng Anh" },
      { en: "Describe relationships: She is my sister", vi: "Mô tả quan hệ: She is my sister (Cô ấy là chị/em gái tôi)" },
      { en: "Talk about your family in full sentences", vi: "Nói về gia đình bằng câu đầy đủ" },
    ],
    vocabulary: [
      { en: "mother / mom (mẹ) — My mom cooks every day.", vi: "mother/mom = mẹ — Mẹ tôi nấu ăn mỗi ngày." },
      { en: "father / dad (bố) — My dad works at a bank.", vi: "father/dad = bố — Bố tôi làm việc ở ngân hàng." },
      { en: "sister (chị/em gái) — I have one older sister.", vi: "sister = chị/em gái — Tôi có một chị gái." },
      { en: "brother (anh/em trai) — My brother is 15 years old.", vi: "brother = anh/em trai — Em trai tôi 15 tuổi." },
      { en: "grandmother / grandma (bà) — My grandma tells great stories.", vi: "grandmother/grandma = bà — Bà tôi kể chuyện hay lắm." },
      { en: "grandfather / grandpa (ông) — Grandpa is 75 years old.", vi: "grandfather/grandpa = ông — Ông tôi 75 tuổi." },
      { en: "aunt (cô/dì) — My aunt lives in Saigon.", vi: "aunt = cô/dì — Cô tôi sống ở Sài Gòn." },
      { en: "uncle (chú/cậu/bác) — Uncle Nam is very funny.", vi: "uncle = chú/cậu/bác — Chú Nam rất hài hước." },
      { en: "cousin (anh/chị/em họ) — I have five cousins.", vi: "cousin = anh/chị/em họ — Tôi có năm anh chị em họ." },
      { en: "husband (chồng) — Her husband is a doctor.", vi: "husband = chồng — Chồng cô ấy là bác sĩ." },
      { en: "wife (vợ) — His wife is a teacher.", vi: "wife = vợ — Vợ anh ấy là giáo viên." },
      { en: "son (con trai) — They have one son.", vi: "son = con trai — Họ có một con trai." },
      { en: "daughter (con gái) — She is their only daughter.", vi: "daughter = con gái — Cô ấy là con gái duy nhất của họ." },
    ],
    grammar: [
      { en: "Possessive: my mother, your father, his sister, her brother", vi: "Sở hữu cách: my mother (mẹ tôi), your father (bố bạn), his sister (chị anh ấy)" },
      { en: "She is my sister. / He is my uncle. / They are my parents.", vi: "She is my sister. (Cô ấy là chị/em gái tôi.) / He is my uncle. (Ông ấy là chú/cậu tôi.)" },
      { en: "I have + [number] + [family member]: I have two sisters and one brother.", vi: "I have + [số] + [thành viên]: I have two sisters. (Tôi có hai chị em gái.)" },
    ],
    key_patterns: [
      { en: "How many siblings do you have? — I have two brothers and one sister.", vi: "Bạn có bao nhiêu anh chị em? — Tôi có hai anh/em trai và một chị/em gái." },
      { en: "I am an only child. (Tôi là con một.)", vi: "I am an only child. = Tôi là con một." },
      { en: "My family has four members: my parents, my sister, and me.", vi: "Gia đình tôi có bốn thành viên: bố mẹ, chị tôi và tôi." },
    ],
    mini_dialogues: [
      {
        title: "Hội thoại: Giới thiệu gia đình (Introducing your family)",
        turns: [
          { speaker: "Tom", en: "Tell me about your family. (Kể về gia đình bạn cho tôi nghe.)", vi: "Kể về gia đình bạn cho tôi nghe." },
          { speaker: "Lan", en: "I have a big family (gia đình đông người). There are six of us.", vi: "Tôi có gia đình đông người. Có sáu người." },
          { speaker: "Tom", en: "Six? Who are they? (Họ là ai?)", vi: "Sáu người? Họ là ai?" },
          { speaker: "Lan", en: "My parents (bố mẹ), my two brothers (hai anh/em trai), my grandmother (bà) and me.", vi: "Bố mẹ tôi, hai anh em trai, bà tôi và tôi." },
          { speaker: "Tom", en: "That sounds lovely! (Nghe thật tuyệt!)", vi: "Nghe thật tuyệt!" },
        ]
      },
    ],
    reading_passage: {
      title_en: "My Family", title_vi: "Gia đình tôi",
      lines: [
        { en: "My name is Minh. I have a family (gia đình) of four people.", vi: "Tên tôi là Minh. Tôi có gia đình bốn người." },
        { en: "My father (bố) is an engineer (kỹ sư). He is 45 years old.", vi: "Bố tôi là kỹ sư. Ông 45 tuổi." },
        { en: "My mother (mẹ) is a nurse (y tá). She is 43 years old.", vi: "Mẹ tôi là y tá. Bà 43 tuổi." },
        { en: "I have one younger sister (em gái). Her name is Hoa. She is 14.", vi: "Tôi có một em gái tên Hoa. Em 14 tuổi." },
        { en: "We all live together (sống cùng nhau) in Hanoi. We are very close (thân thiết).", vi: "Chúng tôi sống cùng nhau ở Hà Nội. Chúng tôi rất thân thiết." },
      ]
    }
  },

  "Days": {
    objectives: [
      { en: "Name all 7 days of the week in English", vi: "Gọi tên 7 ngày trong tuần bằng tiếng Anh" },
      { en: "Tell the time: It's 3 o'clock / half past two", vi: "Nói giờ: It's 3 o'clock / half past two" },
      { en: "Ask and answer: What time is it? What day is it?", vi: "Hỏi và trả lời: Mấy giờ rồi? Hôm nay thứ mấy?" },
    ],
    vocabulary: [
      { en: "Monday (Thứ Hai) — School starts on Monday.", vi: "Monday = Thứ Hai — Trường bắt đầu vào thứ Hai." },
      { en: "Tuesday (Thứ Ba) — I have English class on Tuesday.", vi: "Tuesday = Thứ Ba — Tôi có tiết tiếng Anh vào thứ Ba." },
      { en: "Wednesday (Thứ Tư) — Wednesday is the middle of the week.", vi: "Wednesday = Thứ Tư — Thứ Tư là giữa tuần." },
      { en: "Thursday (Thứ Năm) — See you on Thursday!", vi: "Thursday = Thứ Năm — Gặp lại vào thứ Năm nhé!" },
      { en: "Friday (Thứ Sáu) — Everyone loves Friday!", vi: "Friday = Thứ Sáu — Ai cũng thích thứ Sáu!" },
      { en: "Saturday (Thứ Bảy) — I sleep late on Saturday.", vi: "Saturday = Thứ Bảy — Tôi ngủ muộn vào thứ Bảy." },
      { en: "Sunday (Chủ Nhật) — Sunday is a rest day.", vi: "Sunday = Chủ Nhật — Chủ Nhật là ngày nghỉ ngơi." },
      { en: "o'clock — 3 o'clock = exactly 3:00", vi: "o'clock — 3 o'clock = đúng 3 giờ" },
      { en: "half past — half past 3 = 3:30", vi: "half past — half past 3 = 3 giờ rưỡi (3:30)" },
      { en: "quarter past — quarter past 2 = 2:15", vi: "quarter past — quarter past 2 = 2 giờ 15 phút" },
      { en: "quarter to — quarter to 4 = 3:45", vi: "quarter to — quarter to 4 = 3 giờ 45 phút" },
      { en: "morning (buổi sáng) / afternoon (chiều) / evening (tối) / night (đêm)", vi: "morning=sáng / afternoon=chiều / evening=tối / night=đêm" },
    ],
    grammar: [
      { en: "What day is it today? — It's Monday.", vi: "Hôm nay thứ mấy? — Hôm nay thứ Hai." },
      { en: "What time is it? — It's three o'clock. / It's half past five.", vi: "Mấy giờ rồi? — Ba giờ đúng. / Năm giờ rưỡi." },
      { en: "On + day: I work on Monday. I rest on Sunday.", vi: "On + ngày: I work on Monday. (Tôi làm việc vào thứ Hai.)" },
      { en: "At + time: I wake up at 6 am. The movie starts at 7 pm.", vi: "At + giờ: I wake up at 6 am. (Tôi dậy lúc 6 giờ sáng.)" },
    ],
    mini_dialogues: [
      {
        title: "Hội thoại: Hẹn gặp (Making an appointment)",
        turns: [
          { speaker: "Ana", en: "What day is it today? (Hôm nay thứ mấy?)", vi: "Hôm nay thứ mấy?" },
          { speaker: "Binh", en: "It's Wednesday (Thứ Tư). Why?", vi: "Thứ Tư. Sao vậy?" },
          { speaker: "Ana", en: "Can we meet on Friday (thứ Sáu)?", vi: "Chúng ta có thể gặp vào thứ Sáu không?" },
          { speaker: "Binh", en: "Sure! What time (mấy giờ)?", vi: "Được! Mấy giờ?" },
          { speaker: "Ana", en: "At half past three (ba giờ rưỡi). Is that OK?", vi: "Lúc ba giờ rưỡi. Được không?" },
          { speaker: "Binh", en: "Perfect! See you then! (Hẹn gặp lại!)", vi: "Tuyệt! Hẹn gặp lại!" },
        ]
      },
    ],
    reading_passage: {
      title_en: "My Weekly Schedule", title_vi: "Lịch hàng tuần của tôi",
      lines: [
        { en: "I have a busy week (tuần bận rộn). Let me tell you my schedule (lịch trình).", vi: "Tôi có một tuần bận rộn. Để tôi kể về lịch trình của tôi." },
        { en: "On Monday and Wednesday (thứ Hai và thứ Tư), I go to English class at 6 pm.", vi: "Vào thứ Hai và thứ Tư, tôi đến lớp tiếng Anh lúc 6 giờ chiều." },
        { en: "On Tuesday and Thursday (thứ Ba và thứ Năm), I exercise (tập thể dục) at 7 am.", vi: "Vào thứ Ba và thứ Năm, tôi tập thể dục lúc 7 giờ sáng." },
        { en: "On Friday (thứ Sáu), I often meet friends (gặp bạn bè) after work.", vi: "Vào thứ Sáu, tôi thường gặp bạn bè sau giờ làm." },
        { en: "On weekends (cuối tuần), I rest (nghỉ ngơi) and spend time with family.", vi: "Vào cuối tuần, tôi nghỉ ngơi và dành thời gian bên gia đình." },
      ]
    }
  },

  "Basic Questions": {
    objectives: [
      { en: "Ask and answer Wh- questions: What, Where, When, Who, Why, How", vi: "Hỏi và trả lời câu hỏi Wh-: What, Where, When, Who, Why, How" },
      { en: "Use Yes/No questions correctly", vi: "Dùng câu hỏi Yes/No đúng cách" },
      { en: "Hold a basic conversation using questions", vi: "Giữ hội thoại cơ bản bằng câu hỏi" },
    ],
    vocabulary: [
      { en: "What? (Cái gì? / Gì?) — What is your name?", vi: "What? = Cái gì? — What is your name? (Tên bạn là gì?)" },
      { en: "Where? (Ở đâu?) — Where do you live?", vi: "Where? = Ở đâu? — Where do you live? (Bạn sống ở đâu?)" },
      { en: "When? (Khi nào?) — When does the class start?", vi: "When? = Khi nào? — When does the class start? (Lớp bắt đầu khi nào?)" },
      { en: "Who? (Ai?) — Who is your teacher?", vi: "Who? = Ai? — Who is your teacher? (Giáo viên của bạn là ai?)" },
      { en: "Why? (Tại sao?) — Why are you late?", vi: "Why? = Tại sao? — Why are you late? (Tại sao bạn trễ?)" },
      { en: "How? (Như thế nào?) — How are you?", vi: "How? = Như thế nào? / Bằng cách nào? — How are you? (Bạn có khỏe không?)" },
      { en: "How much? (Bao nhiêu tiền?) — How much is this?", vi: "How much? = Bao nhiêu tiền? — How much is this? (Cái này giá bao nhiêu?)" },
      { en: "How many? (Bao nhiêu cái?) — How many students are there?", vi: "How many? = Bao nhiêu? — How many students? (Có bao nhiêu học sinh?)" },
      { en: "How old? (Bao nhiêu tuổi?) — How old are you?", vi: "How old? = Bao nhiêu tuổi? — How old are you?" },
      { en: "How long? (Bao lâu?) — How long does it take?", vi: "How long? = Bao lâu? — How long does it take? (Mất bao lâu?)" },
    ],
    grammar: [
      { en: "Wh- + auxiliary + subject + verb? → Where DO you live? When DOES it start?", vi: "Wh- + trợ động từ + chủ ngữ + động từ? → Where do you live? (Bạn sống ở đâu?)" },
      { en: "Yes/No: Do you like coffee? — Yes, I do. / No, I don't.", vi: "Yes/No: Do you like coffee? — Yes, I do. (Có.) / No, I don't. (Không.)" },
      { en: "Is/Are questions: Is she your sister? — Yes, she is. / No, she isn't.", vi: "Is/Are: Is she your sister? — Yes, she is. / No, she isn't." },
    ],
    mini_dialogues: [
      {
        title: "Hội thoại: Gặp người mới (Meeting someone new)",
        turns: [
          { speaker: "Ken", en: "What is your name? (Tên bạn là gì?)", vi: "Tên bạn là gì?" },
          { speaker: "Huong", en: "My name is Huong. And you? (Còn bạn?)", vi: "Tên tôi là Hương. Còn bạn?" },
          { speaker: "Ken", en: "I'm Ken. Where are you from? (Bạn đến từ đâu?)", vi: "Tôi là Ken. Bạn đến từ đâu?" },
          { speaker: "Huong", en: "I'm from Hanoi (Hà Nội). How about you?", vi: "Tôi đến từ Hà Nội. Còn bạn?" },
          { speaker: "Ken", en: "I'm from Japan (Nhật Bản). How old are you? (Bạn bao nhiêu tuổi?)", vi: "Tôi đến từ Nhật Bản. Bạn bao nhiêu tuổi?" },
          { speaker: "Huong", en: "I'm twenty-two. (Tôi hai mươi hai tuổi.)", vi: "Tôi hai mươi hai tuổi." },
        ]
      },
    ],
    reading_passage: {
      title_en: "An Interview", title_vi: "Một buổi phỏng vấn",
      lines: [
        { en: "Reporter: What is your job? (Công việc của bạn là gì?)", vi: "Phóng viên: Công việc của bạn là gì?" },
        { en: "Nam: I am a chef (đầu bếp). I cook at a restaurant (nhà hàng).", vi: "Nam: Tôi là đầu bếp. Tôi nấu ăn ở nhà hàng." },
        { en: "Reporter: Where is the restaurant? (Nhà hàng ở đâu?)", vi: "Phóng viên: Nhà hàng ở đâu?" },
        { en: "Nam: It's in the city center (trung tâm thành phố). Very busy!", vi: "Nam: Ở trung tâm thành phố. Rất bận rộn!" },
        { en: "Reporter: Why do you love cooking? (Tại sao bạn thích nấu ăn?)", vi: "Phóng viên: Tại sao bạn thích nấu ăn?" },
        { en: "Nam: Because food makes people happy (thức ăn làm người ta hạnh phúc)!", vi: "Nam: Vì thức ăn làm người ta hạnh phúc!" },
      ]
    }
  },

  "Classroom": {
    objectives: [
      { en: "Name classroom objects in English", vi: "Gọi tên các đồ vật trong lớp học bằng tiếng Anh" },
      { en: "Use classroom phrases: Can I borrow...? / Open your book", vi: "Dùng câu lệnh trong lớp: Can I borrow...? / Open your book" },
      { en: "Describe location: on the desk, under the chair", vi: "Mô tả vị trí: on the desk (trên bàn), under the chair (dưới ghế)" },
    ],
    vocabulary: [
      { en: "book (sách) — Open your book to page 5.", vi: "book = sách — Mở sách trang 5." },
      { en: "notebook (vở) — Write in your notebook.", vi: "notebook = vở — Viết vào vở của bạn." },
      { en: "pencil (bút chì) — Do you have a pencil?", vi: "pencil = bút chì — Bạn có bút chì không?" },
      { en: "pen (bút bi) — Use a pen, not a pencil.", vi: "pen = bút bi — Dùng bút bi, không phải bút chì." },
      { en: "ruler (thước kẻ) — Draw a line with a ruler.", vi: "ruler = thước kẻ — Kẻ đường thẳng bằng thước." },
      { en: "eraser (tẩy) — Erase your mistake.", vi: "eraser = tẩy — Tẩy lỗi sai của bạn." },
      { en: "desk (bàn học) — Put your bag under the desk.", vi: "desk = bàn học — Để túi dưới gầm bàn." },
      { en: "chair (ghế) — Sit on your chair.", vi: "chair = ghế — Ngồi vào ghế của bạn." },
      { en: "board / whiteboard (bảng) — Look at the board.", vi: "board/whiteboard = bảng — Nhìn lên bảng." },
      { en: "teacher (giáo viên) — The teacher explains the lesson.", vi: "teacher = giáo viên — Giáo viên giải thích bài học." },
      { en: "student (học sinh) — The students listen carefully.", vi: "student = học sinh — Học sinh lắng nghe cẩn thận." },
      { en: "backpack / bag (ba lô/túi) — My backpack is heavy today.", vi: "backpack/bag = ba lô/túi xách — Ba lô của tôi nặng hôm nay." },
    ],
    grammar: [
      { en: "Prepositions of place: ON (trên), IN (trong), UNDER (dưới), NEXT TO (bên cạnh)", vi: "Giới từ chỉ nơi chốn: ON=trên, IN=trong, UNDER=dưới, NEXT TO=bên cạnh" },
      { en: "The pen is ON the desk. / The bag is UNDER the chair.", vi: "The pen is ON the desk. (Bút bi ở TRÊN bàn.) / The bag is UNDER the chair. (Túi dưới GHẾ.)" },
      { en: "Classroom commands: Open / Close / Listen / Repeat / Write / Read", vi: "Lệnh trong lớp: Open (mở) / Close (đóng) / Listen (nghe) / Repeat (lặp lại)" },
      { en: "Can I borrow your pencil? — Sure! / Sorry, I'm using it.", vi: "Can I borrow your pencil? (Tôi mượn bút chì được không?) — Sure! (Được!) / Sorry. (Xin lỗi.)" },
    ],
    mini_dialogues: [
      {
        title: "Hội thoại: Trong lớp học (In the classroom)",
        turns: [
          { speaker: "Student", en: "Excuse me, can I borrow (mượn) a pen?", vi: "Xin lỗi, tôi có thể mượn một cái bút không?" },
          { speaker: "Teacher", en: "Of course! There's one on my desk (trên bàn của tôi).", vi: "Được chứ! Có cái trên bàn của tôi." },
          { speaker: "Student", en: "Thank you! Where is my notebook (vở)?", vi: "Cảm ơn! Vở của tôi đâu rồi?" },
          { speaker: "Teacher", en: "It's under your chair (dưới ghế của bạn).", vi: "Nó ở dưới ghế của bạn." },
        ]
      },
    ],
    reading_passage: {
      title_en: "My Classroom", title_vi: "Phòng học của tôi",
      lines: [
        { en: "My classroom (phòng học) is big and bright (sáng sủa).", vi: "Phòng học của tôi rộng và sáng sủa." },
        { en: "There are 30 desks (bàn) and 30 chairs (ghế) for the students.", vi: "Có 30 bàn và 30 ghế cho học sinh." },
        { en: "The whiteboard (bảng trắng) is at the front. The teacher writes on it.", vi: "Bảng trắng ở phía trước. Giáo viên viết lên đó." },
        { en: "On my desk, I have a book (sách), a notebook (vở), and two pens (bút).", vi: "Trên bàn tôi có một quyển sách, một quyển vở và hai cây bút." },
        { en: "I keep my bag (túi) under my desk to save space (tiết kiệm chỗ).", vi: "Tôi để túi dưới gầm bàn để tiết kiệm chỗ." },
      ]
    }
  },

  "Months": {
    objectives: [
      { en: "Name all 12 months in English", vi: "Gọi tên 12 tháng bằng tiếng Anh" },
      { en: "Name the 4 seasons and their weather", vi: "Nói tên 4 mùa và thời tiết của chúng" },
      { en: "Say dates: My birthday is on March 15th", vi: "Nói ngày tháng: My birthday is on March 15th" },
    ],
    vocabulary: [
      { en: "January (tháng Một) — January is the first month.", vi: "January = tháng Một — Tháng Một là tháng đầu tiên." },
      { en: "February (tháng Hai) — Valentine's Day is in February.", vi: "February = tháng Hai — Ngày Valentine vào tháng Hai." },
      { en: "March (tháng Ba) — Spring starts in March.", vi: "March = tháng Ba — Mùa xuân bắt đầu vào tháng Ba." },
      { en: "April (tháng Tư) — April showers bring May flowers.", vi: "April = tháng Tư — Mưa tháng Tư mang đến hoa tháng Năm." },
      { en: "May (tháng Năm) — The weather is warm in May.", vi: "May = tháng Năm — Thời tiết ấm áp vào tháng Năm." },
      { en: "June (tháng Sáu) — Summer begins in June.", vi: "June = tháng Sáu — Mùa hè bắt đầu vào tháng Sáu." },
      { en: "July (tháng Bảy) — July is the hottest month.", vi: "July = tháng Bảy — Tháng Bảy là tháng nóng nhất." },
      { en: "August (tháng Tám) — We go on vacation in August.", vi: "August = tháng Tám — Chúng tôi đi nghỉ vào tháng Tám." },
      { en: "September (tháng Chín) — School starts in September.", vi: "September = tháng Chín — Trường học bắt đầu vào tháng Chín." },
      { en: "October (tháng Mười) — Halloween is in October.", vi: "October = tháng Mười — Halloween vào tháng Mười." },
      { en: "November (tháng Mười Một) — It's cool in November.", vi: "November = tháng Mười Một — Tháng Mười Một mát mẻ." },
      { en: "December (tháng Mười Hai) — Christmas is in December.", vi: "December = tháng Mười Hai — Giáng Sinh vào tháng Mười Hai." },
    ],
    grammar: [
      { en: "Use IN for months/seasons: in January, in summer, in 2024", vi: "Dùng IN cho tháng/mùa: in January (vào tháng Một), in summer (vào mùa hè)" },
      { en: "Use ON for specific dates: on March 15th, on my birthday", vi: "Dùng ON cho ngày cụ thể: on March 15th (vào ngày 15 tháng Ba)" },
      { en: "Seasons: spring (xuân) / summer (hạ) / autumn/fall (thu) / winter (đông)", vi: "Mùa: spring=xuân, summer=hạ, autumn/fall=thu, winter=đông" },
    ],
    mini_dialogues: [
      {
        title: "Hội thoại: Sinh nhật (Birthdays)",
        turns: [
          { speaker: "Lisa", en: "When is your birthday? (Sinh nhật bạn khi nào?)", vi: "Sinh nhật bạn khi nào?" },
          { speaker: "Hung", en: "My birthday is on July 20th (ngày 20 tháng Bảy). And yours?", vi: "Sinh nhật tôi vào ngày 20 tháng Bảy. Còn bạn?" },
          { speaker: "Lisa", en: "Mine is in December (tháng Mười Hai) — on December 5th.", vi: "Của tôi vào tháng Mười Hai — ngày 5 tháng Mười Hai." },
          { speaker: "Hung", en: "Oh, so close to Christmas (Giáng Sinh)! Do you get extra presents (quà)?", vi: "Ồ, gần Giáng Sinh quá! Bạn có nhận được nhiều quà hơn không?" },
        ]
      },
    ],
    reading_passage: {
      title_en: "The Four Seasons", title_vi: "Bốn mùa trong năm",
      lines: [
        { en: "A year (một năm) has twelve months (mười hai tháng) and four seasons (bốn mùa).", vi: "Một năm có mười hai tháng và bốn mùa." },
        { en: "Spring (mùa xuân) is in March, April, May. The weather is warm (ấm) and flowers bloom (nở).", vi: "Mùa xuân là tháng Ba, Tư, Năm. Thời tiết ấm và hoa nở." },
        { en: "Summer (mùa hè) is in June, July, August. It is hot (nóng) and sunny (nắng).", vi: "Mùa hè là tháng Sáu, Bảy, Tám. Trời nóng và nắng." },
        { en: "Autumn (mùa thu) is in September, October, November. Leaves (lá) turn red and orange.", vi: "Mùa thu là tháng Chín, Mười, Mười Một. Lá chuyển sang đỏ và cam." },
        { en: "Winter (mùa đông) is in December, January, February. It is cold (lạnh) and sometimes snowy (có tuyết).", vi: "Mùa đông là tháng Mười Hai, Một, Hai. Trời lạnh và đôi khi có tuyết." },
      ]
    }
  },

  "Shopping": {
    objectives: [
      { en: "Ask for prices and compare items", vi: "Hỏi giá và so sánh đồ vật" },
      { en: "Use: How much is...? / It's cheaper / more expensive", vi: "Dùng: How much is...? / It's cheaper (rẻ hơn) / more expensive (đắt hơn)" },
      { en: "Complete a shopping transaction in English", vi: "Hoàn thành giao dịch mua sắm bằng tiếng Anh" },
    ],
    vocabulary: [
      { en: "price (giá) — What's the price of this?", vi: "price = giá — Cái này giá bao nhiêu?" },
      { en: "cheap (rẻ) — This market is very cheap.", vi: "cheap = rẻ — Chợ này rất rẻ." },
      { en: "expensive (đắt) — That restaurant is too expensive.", vi: "expensive = đắt — Nhà hàng đó đắt quá." },
      { en: "discount (giảm giá) — Is there a discount?", vi: "discount = giảm giá — Có giảm giá không?" },
      { en: "sale (bán hạ giá) — Everything is on sale today!", vi: "sale = bán hạ giá — Hôm nay mọi thứ đều giảm giá!" },
      { en: "receipt (hóa đơn) — Can I have the receipt?", vi: "receipt = hóa đơn — Tôi có thể có hóa đơn không?" },
      { en: "cash (tiền mặt) — Do you pay by cash or card?", vi: "cash = tiền mặt — Bạn trả tiền mặt hay thẻ?" },
      { en: "change (tiền thối) — Here's your change.", vi: "change = tiền thối — Đây là tiền thối của bạn." },
      { en: "size (kích cỡ) — What size do you wear?", vi: "size = kích cỡ — Bạn mặc cỡ nào?" },
    ],
    grammar: [
      { en: "How much is this? — It's 50,000 dong.", vi: "How much is this? (Cái này giá bao nhiêu?) — It's 50,000 dong. (50 nghìn đồng.)" },
      { en: "Comparative: cheaper than (rẻ hơn), more expensive than (đắt hơn)", vi: "So sánh: cheaper than (rẻ hơn), more expensive than (đắt hơn)" },
      { en: "I'd like to buy... / Can I have...? / I'll take this one.", vi: "I'd like to buy... (Tôi muốn mua...) / I'll take this one. (Tôi lấy cái này.)" },
    ],
    mini_dialogues: [
      {
        title: "Hội thoại: Tại cửa hàng (At the shop)",
        turns: [
          { speaker: "Customer", en: "How much is this T-shirt (áo phông)?", vi: "Cái áo phông này giá bao nhiêu?" },
          { speaker: "Seller", en: "It's 150,000 dong (một trăm năm mươi nghìn đồng).", vi: "150.000 đồng." },
          { speaker: "Customer", en: "That's expensive (đắt quá)! Can you give me a discount (giảm giá)?", vi: "Đắt quá! Bạn có thể giảm giá không?" },
          { speaker: "Seller", en: "OK, 120,000 (một trăm hai mươi nghìn). Final price (giá cuối)!", vi: "Được, 120.000. Giá cuối rồi đó!" },
          { speaker: "Customer", en: "Deal! (Đồng ý!) I'll pay by cash (tiền mặt).", vi: "Đồng ý! Tôi trả tiền mặt." },
        ]
      },
    ],
    reading_passage: {
      title_en: "A Day at the Market", title_vi: "Một ngày ở chợ",
      lines: [
        { en: "Every Saturday, my mother and I go to the local market (chợ địa phương).", vi: "Mỗi thứ Bảy, mẹ và tôi đi chợ địa phương." },
        { en: "The market sells (bán) vegetables (rau), fruits (trái cây), meat (thịt) and clothes (quần áo).", vi: "Chợ bán rau, trái cây, thịt và quần áo." },
        { en: "My mother always asks (hỏi): 'How much is this?' (Cái này giá bao nhiêu?)", vi: "Mẹ tôi luôn hỏi: 'Cái này giá bao nhiêu?'" },
        { en: "She is a great bargainer (người mặc cả giỏi). She always gets a discount (giảm giá)!", vi: "Bà rất giỏi mặc cả. Bà luôn mua được giá giảm!" },
        { en: "We pay in cash (trả tiền mặt) and carry our goods home in bags.", vi: "Chúng tôi trả tiền mặt và mang đồ về nhà trong túi." },
      ]
    }
  },

  "Transportation": {
    objectives: [
      { en: "Name common types of transport", vi: "Gọi tên các phương tiện giao thông thông dụng" },
      { en: "Ask for and give directions", vi: "Hỏi và chỉ đường" },
      { en: "Buy tickets and use public transport", vi: "Mua vé và dùng giao thông công cộng" },
    ],
    vocabulary: [
      { en: "car (ô tô) — I go to work by car.", vi: "car = ô tô — Tôi đi làm bằng ô tô." },
      { en: "bus (xe buýt) — Take bus number 32.", vi: "bus = xe buýt — Đi xe buýt số 32." },
      { en: "motorbike (xe máy) — Most Vietnamese use motorbikes.", vi: "motorbike = xe máy — Hầu hết người Việt dùng xe máy." },
      { en: "bicycle (xe đạp) — Cycling is healthy.", vi: "bicycle = xe đạp — Đi xe đạp rất tốt cho sức khỏe." },
      { en: "train (tàu hỏa) — The train is faster than the bus.", vi: "train = tàu hỏa — Tàu hỏa nhanh hơn xe buýt." },
      { en: "plane (máy bay) — We flew by plane to Đà Nẵng.", vi: "plane = máy bay — Chúng tôi đi máy bay đến Đà Nẵng." },
      { en: "taxi (taxi) — Call a taxi to the airport.", vi: "taxi = taxi — Gọi taxi đến sân bay." },
      { en: "subway / metro (tàu điện ngầm) — The metro is fast.", vi: "subway/metro = tàu điện ngầm — Metro rất nhanh." },
      { en: "station (trạm/nhà ga) — Meet me at the bus station.", vi: "station = trạm/nhà ga — Gặp tôi ở trạm xe buýt." },
      { en: "ticket (vé) — Buy a round-trip ticket.", vi: "ticket = vé — Mua vé khứ hồi." },
    ],
    grammar: [
      { en: "Go BY + transport: I go to school BY bus / BY motorbike / BY car.", vi: "Go BY + phương tiện: I go to school BY bus. (Tôi đi học bằng xe buýt.)" },
      { en: "ON FOOT = walk: I go ON FOOT when the weather is good.", vi: "ON FOOT = đi bộ: I go ON FOOT. (Tôi đi bộ.)" },
      { en: "How do you get to...? — I take the bus / I drive / I walk.", vi: "How do you get to...? (Bạn đến... bằng cách nào?) — I take the bus. (Tôi đi xe buýt.)" },
    ],
    mini_dialogues: [
      {
        title: "Hội thoại: Hỏi đường (Asking for directions)",
        turns: [
          { speaker: "Tourist", en: "Excuse me! How do I get to (đến) the train station (ga tàu)?", vi: "Xin lỗi! Tôi đến ga tàu bằng cách nào?" },
          { speaker: "Local", en: "Take bus number 5 (xe buýt số 5). Get off (xuống) at City Hall stop.", vi: "Đi xe buýt số 5. Xuống ở trạm Tòa Thị Chính." },
          { speaker: "Tourist", en: "How long does it take? (Mất bao lâu?)", vi: "Mất bao lâu?" },
          { speaker: "Local", en: "About 20 minutes (khoảng hai mươi phút). It's not far (không xa).", vi: "Khoảng hai mươi phút. Không xa lắm." },
          { speaker: "Tourist", en: "Thank you so much! (Cảm ơn rất nhiều!)", vi: "Cảm ơn rất nhiều!" },
        ]
      },
    ],
    reading_passage: {
      title_en: "Getting Around in Vietnam", title_vi: "Di chuyển ở Việt Nam",
      lines: [
        { en: "Vietnam has many types of transport (phương tiện giao thông).", vi: "Việt Nam có nhiều loại phương tiện giao thông." },
        { en: "The most popular (phổ biến nhất) is the motorbike (xe máy).", vi: "Phổ biến nhất là xe máy." },
        { en: "In big cities, there are buses (xe buýt) and taxis (taxi). Hanoi now has a metro (tàu điện ngầm).", vi: "Ở thành phố lớn có xe buýt và taxi. Hà Nội nay có tàu điện ngầm." },
        { en: "For long distances (khoảng cách xa), people take trains (tàu hỏa) or planes (máy bay).", vi: "Để đi xa, người ta đi tàu hỏa hoặc máy bay." },
        { en: "Traffic jams (tắc đường) are common in big cities during rush hour (giờ cao điểm).", vi: "Tắc đường rất phổ biến ở thành phố lớn vào giờ cao điểm." },
      ]
    }
  },

  "Directions": {
    objectives: [
      { en: "Give directions: turn left, go straight, turn right", vi: "Chỉ đường: turn left (rẽ trái), go straight (đi thẳng), turn right (rẽ phải)" },
      { en: "Describe locations: next to, behind, opposite", vi: "Mô tả vị trí: next to (cạnh), behind (sau), opposite (đối diện)" },
      { en: "Ask for and understand directions", vi: "Hỏi và hiểu chỉ đường" },
    ],
    vocabulary: [
      { en: "left (trái) — Turn left at the traffic light.", vi: "left = trái — Rẽ trái ở đèn giao thông." },
      { en: "right (phải) — Turn right at the corner.", vi: "right = phải — Rẽ phải ở góc đường." },
      { en: "straight ahead (đi thẳng) — Go straight for 200 meters.", vi: "straight ahead = đi thẳng — Đi thẳng 200 mét." },
      { en: "next to (cạnh) — The bank is next to the post office.", vi: "next to = cạnh — Ngân hàng ở cạnh bưu điện." },
      { en: "opposite / across from (đối diện) — The school is opposite the park.", vi: "opposite = đối diện — Trường học đối diện công viên." },
      { en: "behind (phía sau) — The car park is behind the mall.", vi: "behind = phía sau — Bãi đỗ xe ở sau trung tâm mua sắm." },
      { en: "in front of (phía trước) — Wait in front of the hotel.", vi: "in front of = phía trước — Đợi ở phía trước khách sạn." },
      { en: "corner (góc đường) — Turn at the corner.", vi: "corner = góc đường — Rẽ ở góc đường." },
      { en: "traffic light (đèn giao thông) — Stop at the red light.", vi: "traffic light = đèn giao thông — Dừng ở đèn đỏ." },
    ],
    grammar: [
      { en: "Imperative for directions: Turn left. / Go straight. / Take the first right.", vi: "Câu mệnh lệnh khi chỉ đường: Turn left. (Rẽ trái.) / Go straight. (Đi thẳng.)" },
      { en: "Prepositions: next to, in front of, behind, opposite, between", vi: "Giới từ: next to (cạnh), in front of (trước), behind (sau), opposite (đối diện)" },
      { en: "How far is it? — It's 500 meters / about 10 minutes on foot.", vi: "How far is it? (Bao xa?) — It's 500 meters. / About 10 minutes on foot." },
    ],
    mini_dialogues: [
      {
        title: "Hội thoại: Hỏi đường đến ngân hàng (Finding the bank)",
        turns: [
          { speaker: "Tourist", en: "Excuse me, is there a bank (ngân hàng) near here?", vi: "Xin lỗi, gần đây có ngân hàng không?" },
          { speaker: "Local", en: "Yes! Go straight (đi thẳng) for two blocks, then turn left (rẽ trái).", vi: "Có! Đi thẳng hai khu nhà, rồi rẽ trái." },
          { speaker: "Tourist", en: "Is it far? (Có xa không?)", vi: "Có xa không?" },
          { speaker: "Local", en: "No, only 5 minutes on foot (đi bộ). It's opposite (đối diện) the supermarket.", vi: "Không, chỉ 5 phút đi bộ. Nó đối diện siêu thị." },
          { speaker: "Tourist", en: "Thank you very much! (Cảm ơn nhiều!)", vi: "Cảm ơn nhiều!" },
        ]
      },
    ],
    reading_passage: {
      title_en: "How to Get to My House", title_vi: "Cách đến nhà tôi",
      lines: [
        { en: "My house is easy to find (dễ tìm). Let me give you directions (chỉ đường).", vi: "Nhà tôi dễ tìm. Để tôi chỉ đường cho bạn." },
        { en: "From the city center (trung tâm thành phố), go straight (đi thẳng) on Main Street.", vi: "Từ trung tâm thành phố, đi thẳng theo Phố Chính." },
        { en: "At the traffic light (đèn giao thông), turn right (rẽ phải).", vi: "Ở đèn giao thông, rẽ phải." },
        { en: "My house is the blue one, next to (cạnh) the park.", vi: "Nhà tôi là ngôi nhà màu xanh, cạnh công viên." },
        { en: "It takes about 15 minutes by motorbike (bằng xe máy) from the center.", vi: "Mất khoảng 15 phút bằng xe máy từ trung tâm." },
      ]
    }
  },

  "Comparative": {
    objectives: [
      { en: "Form comparative adjectives: bigger, more beautiful", vi: "Tạo tính từ so sánh: bigger (to hơn), more beautiful (đẹp hơn)" },
      { en: "Form superlatives: the biggest, the most beautiful", vi: "Tạo cấp độ nhất: the biggest (to nhất), the most beautiful (đẹp nhất)" },
      { en: "Compare two or more things naturally", vi: "So sánh hai hoặc nhiều thứ một cách tự nhiên" },
    ],
    vocabulary: [
      { en: "big → bigger → the biggest (to → to hơn → to nhất)", vi: "big → bigger → the biggest (to → to hơn → to nhất)" },
      { en: "small → smaller → the smallest (nhỏ → nhỏ hơn → nhỏ nhất)", vi: "small → smaller → the smallest" },
      { en: "fast → faster → the fastest (nhanh → nhanh hơn → nhanh nhất)", vi: "fast → faster → the fastest" },
      { en: "good → better → the best (tốt → tốt hơn → tốt nhất) — IRREGULAR!", vi: "good → better → the best — BẤT QUY TẮC!" },
      { en: "bad → worse → the worst (tệ → tệ hơn → tệ nhất) — IRREGULAR!", vi: "bad → worse → the worst — BẤT QUY TẮC!" },
      { en: "beautiful → more beautiful → the most beautiful (đẹp → đẹp hơn → đẹp nhất)", vi: "beautiful → more beautiful → the most beautiful" },
      { en: "expensive → more expensive → the most expensive (đắt → đắt hơn → đắt nhất)", vi: "expensive → more expensive → the most expensive" },
    ],
    grammar: [
      { en: "Short adjectives (1-2 syllables): add -er/-est: big→bigger, fast→fastest", vi: "Tính từ ngắn (1-2 âm tiết): thêm -er/-est: big→bigger, fast→fastest" },
      { en: "Long adjectives (3+ syllables): more/most + adjective: more beautiful, most expensive", vi: "Tính từ dài (3+ âm tiết): more/most: more beautiful (đẹp hơn), most expensive (đắt nhất)" },
      { en: "Comparison: A is [adj]-er THAN B. / A is MORE [adj] THAN B.", vi: "So sánh: A is bigger THAN B. (A to hơn B.) / A is more beautiful THAN B." },
      { en: "Superlative: This is THE [adj]-est. / THE MOST [adj].", vi: "Cấp độ nhất: This is THE biggest. (Đây là cái to nhất.) / THE most expensive." },
    ],
    mini_dialogues: [
      {
        title: "Hội thoại: So sánh điện thoại (Comparing phones)",
        turns: [
          { speaker: "Lan", en: "Which phone is better (tốt hơn), this one or that one?", vi: "Điện thoại nào tốt hơn, cái này hay cái đó?" },
          { speaker: "Staff", en: "This one is faster (nhanh hơn) and has a bigger (to hơn) screen.", vi: "Cái này nhanh hơn và có màn hình to hơn." },
          { speaker: "Lan", en: "But is it more expensive (đắt hơn)?", vi: "Nhưng nó có đắt hơn không?" },
          { speaker: "Staff", en: "Yes, but it's the best (tốt nhất) model we have!", vi: "Có, nhưng nó là mẫu tốt nhất chúng tôi có!" },
        ]
      },
    ],
    reading_passage: {
      title_en: "Comparing Cities", title_vi: "So sánh các thành phố",
      lines: [
        { en: "Hanoi is older (cũ hơn) than Ho Chi Minh City, but HCMC is bigger (lớn hơn).", vi: "Hà Nội cũ hơn TP.HCM, nhưng TP.HCM lớn hơn." },
        { en: "HCMC has the most (nhiều nhất) people and the busiest (nhộn nhịp nhất) streets.", vi: "TP.HCM có nhiều người nhất và đường phố nhộn nhịp nhất." },
        { en: "Da Nang is smaller (nhỏ hơn) than both cities, but it has the most beautiful (đẹp nhất) beaches.", vi: "Đà Nẵng nhỏ hơn cả hai, nhưng có những bãi biển đẹp nhất." },
        { en: "Which city is the best (tốt nhất) to live in? Everyone has a different answer!", vi: "Thành phố nào tốt nhất để sống? Mỗi người có câu trả lời khác nhau!" },
      ]
    }
  },
};

async function main() {
  console.log("🌱 Seeding A1/A2 missing lessons...");
  const lessons = await prisma.lesson.findMany({ include: { level: true } });
  let updated = 0;

  for (const lesson of lessons) {
    let match = null;
    for (const [key, val] of Object.entries(CONTENT)) {
      if (lesson.titleEn.toLowerCase().includes(key.toLowerCase())) {
        // Check if already has rich content
        let existing = {};
        try { existing = JSON.parse(lesson.content || "{}"); } catch {}
        if (existing.vocabulary && existing.vocabulary.length > 0) continue;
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
