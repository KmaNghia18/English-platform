const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// Mini dialogues: each turn = { speaker, en, vi }
// Reading passages: { title_en, title_vi, lines: [{en, vi}] }
const DIALOGUE_DATA = {
  "Greetings": {
    mini_dialogues: [
      {
        title: "Hội thoại 1: Gặp nhau lần đầu (Meeting for the first time)",
        turns: [
          { speaker: "Anna", en: "Hello! (Xin chào!)", vi: "Xin chào!" },
          { speaker: "Tom", en: "Hi! I'm Tom. (Xin chào! Tôi là Tom.)", vi: "Xin chào! Tôi là Tom." },
          { speaker: "Anna", en: "Nice to meet you, Tom. I'm Anna. (Rất vui được gặp bạn, Tom. Tôi là Anna.)", vi: "Rất vui được gặp bạn, Tom. Tôi là Anna." },
          { speaker: "Tom", en: "Nice to meet you too! (Tôi cũng rất vui!)", vi: "Tôi cũng rất vui!" },
        ]
      },
      {
        title: "Hội thoại 2: Hỏi thăm sức khoẻ (Asking how someone is)",
        turns: [
          { speaker: "Lan", en: "Good morning, David! (Chào buổi sáng, David!)", vi: "Chào buổi sáng, David!" },
          { speaker: "David", en: "Good morning, Lan! How are you? (Chào buổi sáng, Lan! Bạn có khỏe không?)", vi: "Chào buổi sáng, Lan! Bạn có khỏe không?" },
          { speaker: "Lan", en: "I'm fine, thank you! And you? (Tôi khỏe, cảm ơn! Còn bạn?)", vi: "Tôi khỏe, cảm ơn! Còn bạn?" },
          { speaker: "David", en: "I'm great, thanks! (Tôi rất tốt, cảm ơn!)", vi: "Tôi rất tốt, cảm ơn!" },
        ]
      },
      {
        title: "Hội thoại 3: Tạm biệt (Saying goodbye)",
        turns: [
          { speaker: "Mai", en: "I have to go now. Goodbye! (Tôi phải đi rồi. Tạm biệt!)", vi: "Tôi phải đi rồi. Tạm biệt!" },
          { speaker: "John", en: "Goodbye, Mai! See you tomorrow! (Tạm biệt, Mai! Hẹn gặp lại ngày mai!)", vi: "Tạm biệt, Mai! Hẹn gặp lại ngày mai!" },
          { speaker: "Mai", en: "See you! Take care! (Hẹn gặp lại! Bảo trọng nhé!)", vi: "Hẹn gặp lại! Bảo trọng nhé!" },
        ]
      },
    ],
    reading_passage: {
      title_en: "My First Day at School",
      title_vi: "Ngày đầu tiên đến trường",
      lines: [
        { en: "Today is my first day at a new school. (Hôm nay là ngày đầu tiên của tôi ở trường mới.)", vi: "Hôm nay là ngày đầu tiên của tôi ở trường mới." },
        { en: "I meet a girl named Lisa. (Tôi gặp một cô bé tên Lisa.)", vi: "Tôi gặp một cô bé tên Lisa." },
        { en: "I say: \"Hello! (Xin chào!) My name is Tom. (Tôi tên là Tom.)\"", vi: "Tôi nói: \"Xin chào! Tôi tên là Tom.\"" },
        { en: "Lisa smiles and says: \"Nice to meet you! (Rất vui được gặp bạn!)\"", vi: "Lisa mỉm cười và nói: \"Rất vui được gặp bạn!\"" },
        { en: "We shake hands (bắt tay) and become friends (trở thành bạn bè).", vi: "Chúng tôi bắt tay và trở thành bạn bè." },
        { en: "At the end of the day, I say: \"Goodbye, Lisa! (Tạm biệt, Lisa!) See you tomorrow! (Hẹn gặp ngày mai!)\"", vi: "Cuối ngày, tôi nói: \"Tạm biệt, Lisa! Hẹn gặp ngày mai!\"" },
      ]
    }
  },

  "Numbers": {
    mini_dialogues: [
      {
        title: "Hội thoại 1: Hỏi tuổi (Asking someone's age)",
        turns: [
          { speaker: "Nam", en: "How old are you? (Bạn bao nhiêu tuổi?)", vi: "Bạn bao nhiêu tuổi?" },
          { speaker: "Hoa", en: "I am twenty-two years old. (Tôi hai mươi hai tuổi.) And you?", vi: "Tôi hai mươi hai tuổi. Còn bạn?" },
          { speaker: "Nam", en: "I am twenty-five. (Tôi hai mươi lăm tuổi.)", vi: "Tôi hai mươi lăm tuổi." },
        ]
      },
      {
        title: "Hội thoại 2: Số điện thoại (Phone numbers)",
        turns: [
          { speaker: "Amy", en: "What is your phone number? (Số điện thoại của bạn là bao nhiêu?)", vi: "Số điện thoại của bạn là bao nhiêu?" },
          { speaker: "Ben", en: "It's zero-nine-one-two, three-four-five, six-seven-eight. (0912-345-678)", vi: "Đó là 0912-345-678." },
          { speaker: "Amy", en: "Thank you! (Cảm ơn bạn!)", vi: "Cảm ơn bạn!" },
        ]
      },
    ],
    reading_passage: {
      title_en: "Numbers in Everyday Life",
      title_vi: "Số đếm trong cuộc sống hàng ngày",
      lines: [
        { en: "I wake up at seven o'clock (bảy giờ) every morning.", vi: "Tôi thức dậy lúc bảy giờ mỗi buổi sáng." },
        { en: "I take bus number forty-two (bốn mươi hai) to work.", vi: "Tôi đi xe buýt số bốn mươi hai đến chỗ làm." },
        { en: "My office is on the fifteenth floor (tầng mười lăm).", vi: "Văn phòng của tôi ở tầng mười lăm." },
        { en: "There are thirty (ba mươi) people in my department.", vi: "Có ba mươi người trong phòng của tôi." },
        { en: "I finish work at five thirty (năm giờ rưỡi).", vi: "Tôi tan làm lúc năm giờ rưỡi." },
      ]
    }
  },

  "Colors": {
    mini_dialogues: [
      {
        title: "Hội thoại 1: Mua sắm quần áo (Shopping for clothes)",
        turns: [
          { speaker: "Customer", en: "Excuse me, do you have this shirt in blue? (Xin lỗi, bạn có áo này màu xanh không?)", vi: "Xin lỗi, bạn có áo này màu xanh không?" },
          { speaker: "Staff", en: "Yes, we have blue (xanh), red (đỏ), and green (xanh lá). Which do you prefer?", vi: "Có, chúng tôi có màu xanh dương, đỏ và xanh lá. Bạn thích màu nào?" },
          { speaker: "Customer", en: "I'll take the blue one, please. (Cho tôi cái màu xanh, làm ơn.)", vi: "Cho tôi cái màu xanh, làm ơn." },
        ]
      },
      {
        title: "Hội thoại 2: Màu sắc yêu thích (Favorite colors)",
        turns: [
          { speaker: "Minh", en: "What is your favorite color? (Màu yêu thích của bạn là gì?)", vi: "Màu yêu thích của bạn là gì?" },
          { speaker: "Sara", en: "My favorite color is purple. (Màu yêu thích của tôi là tím.) What about you?", vi: "Màu yêu thích của tôi là tím. Còn bạn?" },
          { speaker: "Minh", en: "I love blue! (Tôi thích màu xanh!) It's the color of the sky (bầu trời).", vi: "Tôi thích màu xanh! Đó là màu của bầu trời." },
        ]
      },
    ],
    reading_passage: {
      title_en: "A Colorful Market",
      title_vi: "Một khu chợ đầy màu sắc",
      lines: [
        { en: "Every weekend, I go to the local market (chợ địa phương).", vi: "Mỗi cuối tuần, tôi đi chợ địa phương." },
        { en: "I see red (đỏ) apples and yellow (vàng) bananas at the fruit stall.", vi: "Tôi thấy táo đỏ và chuối vàng ở quầy trái cây." },
        { en: "The vegetables are green (xanh lá) — broccoli, spinach, and beans.", vi: "Rau củ màu xanh lá — bông cải, rau bina và đậu." },
        { en: "I buy an orange (cam) dress and a white (trắng) hat.", vi: "Tôi mua một cái váy màu cam và một cái mũ màu trắng." },
        { en: "The market is so colorful (rực rỡ màu sắc) and lively (sôi động)!", vi: "Khu chợ thật rực rỡ và sôi động!" },
      ]
    }
  },

  "Present Simple": {
    mini_dialogues: [
      {
        title: "Hội thoại 1: Hỏi về thói quen (Daily routine)",
        turns: [
          { speaker: "Linh", en: "What time do you wake up? (Bạn thức dậy mấy giờ?)", vi: "Bạn thức dậy mấy giờ?" },
          { speaker: "Jack", en: "I wake up (thức dậy) at six every morning. What about you?", vi: "Tôi thức dậy lúc sáu giờ mỗi sáng. Còn bạn?" },
          { speaker: "Linh", en: "I usually wake up at seven. (Tôi thường thức dậy lúc bảy giờ.) I don't wake up early. (Tôi không thức dậy sớm.)", vi: "Tôi thường thức dậy lúc bảy giờ. Tôi không thức dậy sớm." },
          { speaker: "Jack", en: "Do you exercise (tập thể dục) in the morning?", vi: "Bạn có tập thể dục vào buổi sáng không?" },
          { speaker: "Linh", en: "Yes, I always exercise for thirty minutes. (Có, tôi luôn tập ba mươi phút.)", vi: "Có, tôi luôn tập ba mươi phút." },
        ]
      },
      {
        title: "Hội thoại 2: Công việc hàng ngày (Work routine)",
        turns: [
          { speaker: "Mike", en: "Where do you work? (Bạn làm việc ở đâu?)", vi: "Bạn làm việc ở đâu?" },
          { speaker: "Hana", en: "I work (làm việc) at a hospital (bệnh viện). I'm a nurse (y tá).", vi: "Tôi làm việc ở bệnh viện. Tôi là y tá." },
          { speaker: "Mike", en: "Do you work on weekends? (Bạn có làm vào cuối tuần không?)", vi: "Bạn có làm vào cuối tuần không?" },
          { speaker: "Hana", en: "Yes, I sometimes work on Saturdays. (Có, đôi khi tôi làm vào thứ Bảy.) But I never work on Sundays. (Nhưng tôi không bao giờ làm vào Chủ Nhật.)", vi: "Có, đôi khi tôi làm vào thứ Bảy. Nhưng tôi không bao giờ làm vào Chủ Nhật." },
        ]
      },
    ],
    reading_passage: {
      title_en: "A Typical Day in My Life",
      title_vi: "Một ngày bình thường của tôi",
      lines: [
        { en: "I wake up (thức dậy) at 6:30 every morning.", vi: "Tôi thức dậy lúc 6:30 mỗi sáng." },
        { en: "First, I brush (đánh) my teeth and wash (rửa) my face.", vi: "Đầu tiên, tôi đánh răng và rửa mặt." },
        { en: "Then I eat (ăn) breakfast — usually rice (cơm) or bread (bánh mì).", vi: "Sau đó tôi ăn sáng — thường là cơm hoặc bánh mì." },
        { en: "I go to work (đi làm) by motorbike (xe máy) at 7:30.", vi: "Tôi đi làm bằng xe máy lúc 7:30." },
        { en: "At work, I often drink (uống) coffee and read (đọc) emails first.", vi: "Ở nơi làm việc, tôi thường uống cà phê và đọc email trước." },
        { en: "I finish work (xong việc) at 5 pm and come home (về nhà) at 6.", vi: "Tôi xong việc lúc 5 giờ chiều và về nhà lúc 6 giờ." },
        { en: "In the evening, I usually watch TV (xem TV) or read books (đọc sách).", vi: "Buổi tối, tôi thường xem TV hoặc đọc sách." },
        { en: "I go to bed (đi ngủ) at 11 pm. I never sleep (ngủ) late on weekdays.", vi: "Tôi đi ngủ lúc 11 giờ đêm. Tôi không bao giờ ngủ muộn vào ngày thường." },
      ]
    }
  },

  "Past Simple": {
    mini_dialogues: [
      {
        title: "Hội thoại 1: Kể về kỳ nghỉ (Talking about a holiday)",
        turns: [
          { speaker: "Trang", en: "How was your weekend? (Cuối tuần của bạn thế nào?)", vi: "Cuối tuần của bạn thế nào?" },
          { speaker: "Peter", en: "It was great! (Tuyệt lắm!) I went (đã đi) to Da Nang.", vi: "Tuyệt lắm! Tôi đã đến Đà Nẵng." },
          { speaker: "Trang", en: "Really? What did you do (đã làm gì) there?", vi: "Thật không? Bạn đã làm gì ở đó?" },
          { speaker: "Peter", en: "I swam (bơi) in the sea and ate (ăn) a lot of seafood (hải sản).", vi: "Tôi đã bơi lội ở biển và ăn rất nhiều hải sản." },
          { speaker: "Trang", en: "That sounds amazing! (Nghe có vẻ tuyệt vời!)", vi: "Nghe có vẻ tuyệt vời thật!" },
        ]
      },
      {
        title: "Hội thoại 2: Hỏi về hôm qua (Yesterday's activities)",
        turns: [
          { speaker: "Bao", en: "Did you watch (có xem không) the football match last night?", vi: "Bạn có xem trận bóng tối qua không?" },
          { speaker: "Ryan", en: "No, I didn't. (Không, tôi không xem.) I worked (đã làm việc) late.", vi: "Không, tôi không xem. Tôi đã làm việc muộn." },
          { speaker: "Bao", en: "Oh no! Vietnam won (đã thắng)! Three-one (3-1)!", vi: "Ôi không! Việt Nam đã thắng! Ba - một!" },
          { speaker: "Ryan", en: "Wow! I missed (đã bỏ lỡ) it. So sad!", vi: "Ồ! Tôi đã bỏ lỡ. Buồn quá!" },
        ]
      },
    ],
    reading_passage: {
      title_en: "My Memorable Trip to Hội An",
      title_vi: "Chuyến đi đáng nhớ của tôi đến Hội An",
      lines: [
        { en: "Last month (tháng trước), I visited (đã thăm) Hội An with my friends.", vi: "Tháng trước, tôi đã đến thăm Hội An cùng bạn bè." },
        { en: "We took (đã đi) a bus from Hà Nội. The journey (hành trình) took ten hours.", vi: "Chúng tôi đi xe buýt từ Hà Nội. Hành trình mất mười tiếng." },
        { en: "We arrived (đã đến nơi) at night and checked in (nhận phòng) at a small hotel.", vi: "Chúng tôi đến nơi vào ban đêm và nhận phòng ở một khách sạn nhỏ." },
        { en: "The next day, we walked (đi bộ) through the ancient town (phố cổ).", vi: "Ngày hôm sau, chúng tôi đi bộ qua phố cổ." },
        { en: "We ate (đã ăn) Cao Lầu and drank (đã uống) local coffee. It was delicious (ngon tuyệt)!", vi: "Chúng tôi ăn Cao Lầu và uống cà phê địa phương. Ngon tuyệt!" },
        { en: "Before we left (rời đi), we bought (đã mua) lanterns (đèn lồng) as souvenirs (quà lưu niệm).", vi: "Trước khi rời đi, chúng tôi đã mua đèn lồng làm quà lưu niệm." },
      ]
    }
  },

  "Present Perfect": {
    mini_dialogues: [
      {
        title: "Hội thoại 1: Hỏi về kinh nghiệm (Asking about experiences)",
        turns: [
          { speaker: "Kai", en: "Have you ever tried (đã từng thử chưa) Vietnamese food?", vi: "Bạn đã từng thử ăn đồ ăn Việt Nam chưa?" },
          { speaker: "Emma", en: "Yes! I've tried (đã thử) phở and bánh mì. They're amazing!", vi: "Có! Tôi đã thử phở và bánh mì. Chúng tuyệt lắm!" },
          { speaker: "Kai", en: "Have you ever been (đã từng đến) to Vietnam?", vi: "Bạn đã từng đến Việt Nam chưa?" },
          { speaker: "Emma", en: "Not yet. (Chưa.) I've always wanted to go! (Tôi luôn muốn đến!)", vi: "Chưa. Tôi luôn muốn đến!" },
        ]
      },
      {
        title: "Hội thoại 2: Từ 'already' và 'yet' (Already and yet)",
        turns: [
          { speaker: "Mom", en: "Have you done (đã làm chưa) your homework yet?", vi: "Con đã làm bài tập về nhà chưa?" },
          { speaker: "Child", en: "Yes, I've already done (đã làm rồi) it. I finished an hour ago.", vi: "Rồi, con đã làm xong rồi. Con làm xong một tiếng trước." },
          { speaker: "Mom", en: "Have you eaten (đã ăn chưa) lunch yet?", vi: "Con đã ăn trưa chưa?" },
          { speaker: "Child", en: "No, not yet. (Chưa ạ.) I'll eat soon. (Con sẽ ăn ngay.)", vi: "Chưa ạ. Con sẽ ăn ngay." },
        ]
      },
    ],
    reading_passage: {
      title_en: "Things I Have Done This Year",
      title_vi: "Những điều tôi đã làm trong năm nay",
      lines: [
        { en: "This year has been (đã là) a great year for me.", vi: "Năm nay là một năm tuyệt vời đối với tôi." },
        { en: "I have learned (đã học) a lot of new English words.", vi: "Tôi đã học được nhiều từ tiếng Anh mới." },
        { en: "I have visited (đã đến thăm) three new cities in Vietnam.", vi: "Tôi đã đến thăm ba thành phố mới ở Việt Nam." },
        { en: "I have never tried (chưa từng thử) skydiving, but I want to!", vi: "Tôi chưa từng thử nhảy dù, nhưng tôi muốn thử!" },
        { en: "I have just started (vừa bắt đầu) learning to play guitar.", vi: "Tôi vừa mới bắt đầu học chơi guitar." },
        { en: "The year isn't finished yet — there's still so much to do! (vẫn còn nhiều thứ để làm)", vi: "Năm nay chưa kết thúc — vẫn còn nhiều thứ để làm!" },
      ]
    }
  },

  "Family Vocabulary": {
    mini_dialogues: [
      {
        title: "Hội thoại 1: Giới thiệu gia đình (Introducing family)",
        turns: [
          { speaker: "Lan", en: "This is my mother (mẹ). Her name is Huong.", vi: "Đây là mẹ tôi. Bà tên là Hương." },
          { speaker: "Jake", en: "Nice to meet you, Mrs Huong! (Rất vui được gặp bà Hương!)", vi: "Rất vui được gặp bà Hương!" },
          { speaker: "Lan", en: "And this is my younger brother (em trai). He is twelve years old.", vi: "Và đây là em trai tôi. Nó mười hai tuổi." },
          { speaker: "Jake", en: "What a lovely family! (Gia đình thật dễ thương!)", vi: "Gia đình thật dễ thương!" },
        ]
      },
      {
        title: "Hội thoại 2: Hỏi về gia đình (Asking about family)",
        turns: [
          { speaker: "Tom", en: "Do you have any siblings? (Bạn có anh chị em không?)", vi: "Bạn có anh chị em không?" },
          { speaker: "Mai", en: "Yes, I have one older sister (chị gái) and two younger brothers (hai em trai).", vi: "Có, tôi có một chị gái và hai em trai." },
          { speaker: "Tom", en: "Are you close to your family? (Bạn có thân thiết với gia đình không?)", vi: "Bạn có thân thiết với gia đình không?" },
          { speaker: "Mai", en: "Very close! (Rất thân thiết!) We have dinner together every Sunday. (Chúng tôi ăn tối cùng nhau mỗi Chủ Nhật.)", vi: "Rất thân thiết! Chúng tôi ăn tối cùng nhau mỗi Chủ Nhật." },
        ]
      },
    ],
    reading_passage: {
      title_en: "My Family",
      title_vi: "Gia đình tôi",
      lines: [
        { en: "I have a small but happy family (gia đình nhỏ nhưng hạnh phúc).", vi: "Tôi có một gia đình nhỏ nhưng hạnh phúc." },
        { en: "My father (bố) is a doctor (bác sĩ) and my mother (mẹ) is a teacher (giáo viên).", vi: "Bố tôi là bác sĩ và mẹ tôi là giáo viên." },
        { en: "I have one younger sister (em gái). Her name is Linh and she is fifteen.", vi: "Tôi có một em gái. Tên em là Linh và em ấy mười lăm tuổi." },
        { en: "My grandmother (bà) lives with us. She is seventy years old but still very active (năng động).", vi: "Bà tôi sống cùng chúng tôi. Bà bảy mươi tuổi nhưng vẫn rất năng động." },
        { en: "We love each other (yêu thương nhau) and always support (ủng hộ) each other.", vi: "Chúng tôi yêu thương nhau và luôn ủng hộ nhau." },
      ]
    }
  },

  "Food": {
    mini_dialogues: [
      {
        title: "Hội thoại 1: Gọi món tại nhà hàng (Ordering at a restaurant)",
        turns: [
          { speaker: "Waiter", en: "Good evening! Are you ready to order? (Chào buổi tối! Bạn đã sẵn sàng gọi món chưa?)", vi: "Chào buổi tối! Bạn đã sẵn sàng gọi món chưa?" },
          { speaker: "Customer", en: "Yes. I'd like (tôi muốn) a bowl of phở and a glass of iced tea (trà đá), please.", vi: "Rồi. Tôi muốn một tô phở và một ly trà đá, làm ơn." },
          { speaker: "Waiter", en: "Would you like (bạn có muốn) beef (thịt bò) or chicken (gà) phở?", vi: "Bạn muốn phở bò hay phở gà?" },
          { speaker: "Customer", en: "Beef, please. And not too spicy (không quá cay), thank you.", vi: "Phở bò ạ. Và không quá cay, cảm ơn." },
          { speaker: "Waiter", en: "Of course! Anything else? (Còn gì nữa không?)", vi: "Được ạ! Còn gì nữa không?" },
          { speaker: "Customer", en: "No, that's all. Thank you! (Không, vậy thôi. Cảm ơn!)", vi: "Không, vậy thôi. Cảm ơn!" },
        ]
      },
      {
        title: "Hội thoại 2: Nói về sở thích ăn uống (Food preferences)",
        turns: [
          { speaker: "Alex", en: "Do you like spicy food? (Bạn có thích đồ ăn cay không?)", vi: "Bạn có thích đồ ăn cay không?" },
          { speaker: "Hoa", en: "Yes, I love (tôi rất thích) spicy food! Especially chili (ớt). What about you?", vi: "Có, tôi rất thích đồ ăn cay! Đặc biệt là ớt. Còn bạn?" },
          { speaker: "Alex", en: "I don't like (tôi không thích) spicy food. I prefer (thích hơn) sweet (ngọt) food!", vi: "Tôi không thích đồ ăn cay. Tôi thích đồ ngọt hơn!" },
          { speaker: "Hoa", en: "Interesting! My favorite food is mango (xoài) — it's sweet and sour (ngọt chua).", vi: "Thú vị! Món ăn yêu thích của tôi là xoài — vừa ngọt vừa chua." },
        ]
      },
    ],
    reading_passage: {
      title_en: "Vietnamese Street Food",
      title_vi: "Đồ ăn đường phố Việt Nam",
      lines: [
        { en: "Vietnam is famous for (nổi tiếng về) its delicious street food (đồ ăn đường phố).", vi: "Việt Nam nổi tiếng về đồ ăn đường phố ngon miệng." },
        { en: "Phở is a noodle soup (súp mì) with beef (thịt bò) or chicken (gà). It is eaten (ăn) for breakfast.", vi: "Phở là súp mì với thịt bò hoặc gà. Nó được ăn vào bữa sáng." },
        { en: "Bánh mì is a sandwich (bánh sandwich) with meat (thịt), vegetables (rau), and sauce (nước sốt).", vi: "Bánh mì là bánh sandwich với thịt, rau và nước sốt." },
        { en: "Bún bò Huế is spicy (cay) noodle soup from Huế. It is very popular (phổ biến).", vi: "Bún bò Huế là súp mì cay từ Huế. Nó rất phổ biến." },
        { en: "Vietnamese food uses many fresh herbs (rau thơm) like mint (húng) and basil (húng quế).", vi: "Đồ ăn Việt Nam dùng nhiều rau thơm tươi như húng và húng quế." },
        { en: "Try (thử) Vietnamese food — you will love (sẽ thích) it!", vi: "Hãy thử đồ ăn Việt Nam — bạn sẽ thích đó!" },
      ]
    }
  },

  "Work and Career": {
    mini_dialogues: [
      {
        title: "Hội thoại 1: Phỏng vấn xin việc (Job interview)",
        turns: [
          { speaker: "Interviewer", en: "Tell me about yourself. (Hãy giới thiệu về bản thân bạn.)", vi: "Hãy giới thiệu về bản thân bạn." },
          { speaker: "Candidate", en: "I'm Minh. I have five years of experience (năm năm kinh nghiệm) in marketing (tiếp thị).", vi: "Tôi là Minh. Tôi có năm năm kinh nghiệm trong lĩnh vực tiếp thị." },
          { speaker: "Interviewer", en: "Why do you want (muốn) this job?", vi: "Tại sao bạn muốn công việc này?" },
          { speaker: "Candidate", en: "I want to grow (phát triển) and learn new skills (kỹ năng). Your company is a leader (dẫn đầu) in the industry.", vi: "Tôi muốn phát triển và học kỹ năng mới. Công ty của bạn dẫn đầu trong ngành." },
        ]
      },
      {
        title: "Hội thoại 2: Nói về công việc (Talking about work)",
        turns: [
          { speaker: "Nga", en: "What do you do for work? (Bạn làm nghề gì?)", vi: "Bạn làm nghề gì?" },
          { speaker: "James", en: "I'm a software engineer (kỹ sư phần mềm). I work (làm việc) for a tech company.", vi: "Tôi là kỹ sư phần mềm. Tôi làm cho một công ty công nghệ." },
          { speaker: "Nga", en: "Do you enjoy (thích) your job?", vi: "Bạn có thích công việc của mình không?" },
          { speaker: "James", en: "Yes! I love solving problems (giải quyết vấn đề) and building new things. The salary (lương) is also good!", vi: "Có! Tôi thích giải quyết vấn đề và tạo ra những thứ mới. Lương cũng tốt nữa!" },
        ]
      },
    ],
    reading_passage: {
      title_en: "Starting a New Job",
      title_vi: "Bắt đầu công việc mới",
      lines: [
        { en: "Today is my first day (ngày đầu tiên) at my new company (công ty mới).", vi: "Hôm nay là ngày đầu tiên của tôi ở công ty mới." },
        { en: "I wake up early (dậy sớm) and wear (mặc) my best suit (bộ vest đẹp nhất).", vi: "Tôi dậy sớm và mặc bộ vest đẹp nhất của mình." },
        { en: "My manager (quản lý) welcomes (chào đón) me and introduces (giới thiệu) me to the team.", vi: "Người quản lý chào đón tôi và giới thiệu tôi với cả nhóm." },
        { en: "My colleagues (đồng nghiệp) are friendly (thân thiện) and helpful (nhiệt tình).", vi: "Các đồng nghiệp của tôi thân thiện và nhiệt tình." },
        { en: "I have a lot to learn (nhiều thứ cần học), but I feel excited (hào hứng) and motivated (có động lực).", vi: "Tôi có nhiều thứ cần học, nhưng tôi cảm thấy hào hứng và có động lực." },
        { en: "I believe (tin tưởng) this job will be a great opportunity (cơ hội) for my career (sự nghiệp).", vi: "Tôi tin rằng công việc này sẽ là cơ hội tuyệt vời cho sự nghiệp của tôi." },
      ]
    }
  },

  "Environment": {
    mini_dialogues: [
      {
        title: "Hội thoại 1: Nói về môi trường (Discussing the environment)",
        turns: [
          { speaker: "Green", en: "I'm worried about climate change (biến đổi khí hậu). What can we do?", vi: "Tôi lo lắng về biến đổi khí hậu. Chúng ta có thể làm gì?" },
          { speaker: "Max", en: "We can start small. I recycle (tái chế) everything at home.", vi: "Chúng ta có thể bắt đầu từ những điều nhỏ. Tôi tái chế mọi thứ ở nhà." },
          { speaker: "Green", en: "Good idea! I also use (sử dụng) public transport (giao thông công cộng) to reduce (giảm) pollution.", vi: "Ý tưởng hay! Tôi cũng dùng giao thông công cộng để giảm ô nhiễm." },
          { speaker: "Max", en: "Together we can protect (bảo vệ) our planet (hành tinh)!", vi: "Cùng nhau chúng ta có thể bảo vệ hành tinh của mình!" },
        ]
      },
    ],
    reading_passage: {
      title_en: "Protecting Our Planet",
      title_vi: "Bảo vệ hành tinh của chúng ta",
      lines: [
        { en: "Our planet Earth (Trái Đất) is in danger (nguy hiểm) because of pollution (ô nhiễm).", vi: "Hành tinh Trái Đất của chúng ta đang trong nguy hiểm vì ô nhiễm." },
        { en: "Every year, millions of trees (hàng triệu cây) are cut down (bị chặt).", vi: "Mỗi năm, hàng triệu cây bị chặt hạ." },
        { en: "This causes global warming (sự nóng lên toàn cầu) and extreme weather (thời tiết cực đoan).", vi: "Điều này gây ra sự nóng lên toàn cầu và thời tiết cực đoan." },
        { en: "We must reduce (giảm) plastic waste (rác nhựa) and use (dùng) renewable energy (năng lượng tái tạo).", vi: "Chúng ta phải giảm rác thải nhựa và sử dụng năng lượng tái tạo." },
        { en: "Small actions (hành động nhỏ) like turning off lights (tắt đèn) and saving water (tiết kiệm nước) help a lot.", vi: "Những hành động nhỏ như tắt đèn và tiết kiệm nước giúp ích rất nhiều." },
        { en: "Remember (hãy nhớ): we don't inherit (thừa hưởng) the Earth from our parents — we borrow (vay mượn) it from our children.", vi: "Hãy nhớ: chúng ta không thừa hưởng Trái Đất từ cha mẹ — chúng ta vay mượn nó từ con cháu." },
      ]
    }
  },
};

async function main() {
  console.log("🌱 Adding dialogues & reading passages...");

  const lessons = await prisma.lesson.findMany({ include: { level: true } });

  let updated = 0;
  for (const lesson of lessons) {
    let addData = null;
    for (const [key, val] of Object.entries(DIALOGUE_DATA)) {
      if (lesson.titleEn.toLowerCase().includes(key.toLowerCase())) {
        addData = val;
        break;
      }
    }
    if (!addData) continue;

    // Merge with existing content
    let existing = {};
    try { existing = JSON.parse(lesson.content || "{}"); } catch {}

    const merged = {
      ...existing,
      mini_dialogues: addData.mini_dialogues,
      reading_passage: addData.reading_passage,
    };

    await prisma.lesson.update({
      where: { id: lesson.id },
      data: { content: JSON.stringify(merged) },
    });
    updated++;
    console.log(`  ✓ ${lesson.titleEn}`);
  }

  console.log(`\n✅ Added dialogues & passages to ${updated} lessons`);
}

main()
  .catch(e => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
