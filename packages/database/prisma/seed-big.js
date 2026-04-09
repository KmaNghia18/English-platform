const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// ── VOCABULARY ───────────────────────────────────────────────────────────────
const VOC = {
  A1: [
    {w:"hello",ph:"/həˈloʊ/",pos:"exclamation",en:"A greeting",vi:"Xin chào",ex_en:"Hello! How are you?",ex_vi:"Xin chào! Bạn khỏe không?"},
    {w:"goodbye",ph:"/ˌɡʊdˈbaɪ/",pos:"exclamation",en:"Said when leaving",vi:"Tạm biệt",ex_en:"Goodbye! See you tomorrow.",ex_vi:"Tạm biệt! Hẹn gặp lại."},
    {w:"please",ph:"/pliːz/",pos:"adverb",en:"Used to make a polite request",vi:"Làm ơn",ex_en:"Can I have water, please?",ex_vi:"Cho tôi nước được không?"},
    {w:"thank you",ph:"/ˈθæŋk juː/",pos:"phrase",en:"Expression of gratitude",vi:"Cảm ơn",ex_en:"Thank you very much!",ex_vi:"Cảm ơn rất nhiều!"},
    {w:"sorry",ph:"/ˈsɒri/",pos:"adjective",en:"Expressing apology",vi:"Xin lỗi",ex_en:"I'm sorry I'm late.",ex_vi:"Tôi xin lỗi vì đến muộn."},
    {w:"yes",ph:"/jes/",pos:"adverb",en:"Positive answer",vi:"Có/Vâng",ex_en:"Yes, I understand.",ex_vi:"Vâng, tôi hiểu."},
    {w:"no",ph:"/noʊ/",pos:"adverb",en:"Negative answer",vi:"Không",ex_en:"No, thank you.",ex_vi:"Không, cảm ơn."},
    {w:"name",ph:"/neɪm/",pos:"noun",en:"What someone is called",vi:"Tên",ex_en:"My name is Anna.",ex_vi:"Tên tôi là Anna."},
    {w:"friend",ph:"/frend/",pos:"noun",en:"A person you like",vi:"Bạn bè",ex_en:"She is my best friend.",ex_vi:"Cô ấy là bạn thân của tôi."},
    {w:"family",ph:"/ˈfæmɪli/",pos:"noun",en:"Parents and children",vi:"Gia đình",ex_en:"I love my family.",ex_vi:"Tôi yêu gia đình mình."},
    {w:"house",ph:"/haʊs/",pos:"noun",en:"A building to live in",vi:"Nhà",ex_en:"We live in a big house.",ex_vi:"Chúng tôi sống trong nhà lớn."},
    {w:"water",ph:"/ˈwɔːtər/",pos:"noun",en:"Clear liquid for drinking",vi:"Nước",ex_en:"Drink water every day.",ex_vi:"Uống nước mỗi ngày."},
    {w:"food",ph:"/fuːd/",pos:"noun",en:"Things we eat",vi:"Thức ăn",ex_en:"This food is delicious.",ex_vi:"Thức ăn này ngon quá."},
    {w:"school",ph:"/skuːl/",pos:"noun",en:"Place where children learn",vi:"Trường học",ex_en:"I go to school daily.",ex_vi:"Tôi đi học mỗi ngày."},
    {w:"book",ph:"/bʊk/",pos:"noun",en:"Printed pages bound together",vi:"Sách",ex_en:"I read a book.",ex_vi:"Tôi đọc sách."},
    {w:"work",ph:"/wɜːrk/",pos:"verb",en:"To do a job",vi:"Làm việc",ex_en:"I work every day.",ex_vi:"Tôi làm việc mỗi ngày."},
    {w:"eat",ph:"/iːt/",pos:"verb",en:"To consume food",vi:"Ăn",ex_en:"We eat lunch at noon.",ex_vi:"Chúng tôi ăn trưa buổi trưa."},
    {w:"drink",ph:"/drɪŋk/",pos:"verb",en:"To consume liquid",vi:"Uống",ex_en:"She drinks coffee.",ex_vi:"Cô ấy uống cà phê."},
    {w:"sleep",ph:"/sliːp/",pos:"verb",en:"To rest with eyes closed",vi:"Ngủ",ex_en:"I sleep 8 hours.",ex_vi:"Tôi ngủ 8 tiếng."},
    {w:"walk",ph:"/wɔːk/",pos:"verb",en:"Move on foot",vi:"Đi bộ",ex_en:"Let's walk to the park.",ex_vi:"Hãy đi bộ đến công viên."},
    {w:"big",ph:"/bɪɡ/",pos:"adjective",en:"Large in size",vi:"To, lớn",ex_en:"This is a big dog.",ex_vi:"Đây là con chó to."},
    {w:"small",ph:"/smɔːl/",pos:"adjective",en:"Little in size",vi:"Nhỏ",ex_en:"It's a small cat.",ex_vi:"Đó là con mèo nhỏ."},
    {w:"good",ph:"/ɡʊd/",pos:"adjective",en:"Of high quality",vi:"Tốt, ngon",ex_en:"Good morning!",ex_vi:"Chào buổi sáng!"},
    {w:"happy",ph:"/ˈhæpi/",pos:"adjective",en:"Feeling pleasure",vi:"Vui, hạnh phúc",ex_en:"I'm happy today.",ex_vi:"Hôm nay tôi vui."},
    {w:"money",ph:"/ˈmʌni/",pos:"noun",en:"Currency used for buying",vi:"Tiền",ex_en:"I need money.",ex_vi:"Tôi cần tiền."},
    {w:"time",ph:"/taɪm/",pos:"noun",en:"The progression of events",vi:"Thời gian",ex_en:"What time is it?",ex_vi:"Mấy giờ rồi?"},
    {w:"day",ph:"/deɪ/",pos:"noun",en:"A 24-hour period",vi:"Ngày",ex_en:"Have a nice day!",ex_vi:"Chúc một ngày tốt lành!"},
    {w:"night",ph:"/naɪt/",pos:"noun",en:"The dark part of the day",vi:"Đêm",ex_en:"Good night!",ex_vi:"Chúc ngủ ngon!"},
    {w:"morning",ph:"/ˈmɔːrnɪŋ/",pos:"noun",en:"Early part of the day",vi:"Buổi sáng",ex_en:"Good morning!",ex_vi:"Chào buổi sáng!"},
    {w:"run",ph:"/rʌn/",pos:"verb",en:"Move fast on foot",vi:"Chạy",ex_en:"He runs every morning.",ex_vi:"Anh ấy chạy mỗi sáng."},
  ],
  A2: [
    {w:"always",ph:"/ˈɔːlweɪz/",pos:"adverb",en:"At all times",vi:"Luôn luôn",ex_en:"She always smiles.",ex_vi:"Cô ấy luôn mỉm cười."},
    {w:"never",ph:"/ˈnevər/",pos:"adverb",en:"At no time",vi:"Không bao giờ",ex_en:"I never eat junk food.",ex_vi:"Tôi không bao giờ ăn đồ ăn vặt."},
    {w:"sometimes",ph:"/ˈsʌmtaɪmz/",pos:"adverb",en:"Occasionally",vi:"Đôi khi",ex_en:"I sometimes go running.",ex_vi:"Đôi khi tôi đi chạy bộ."},
    {w:"weather",ph:"/ˈweðər/",pos:"noun",en:"Atmospheric conditions",vi:"Thời tiết",ex_en:"The weather is nice.",ex_vi:"Thời tiết đẹp quá."},
    {w:"shopping",ph:"/ˈʃɒpɪŋ/",pos:"noun",en:"Buying goods",vi:"Mua sắm",ex_en:"I enjoy shopping.",ex_vi:"Tôi thích mua sắm."},
    {w:"travel",ph:"/ˈtrævəl/",pos:"verb",en:"To make a journey",vi:"Du lịch",ex_en:"I love to travel.",ex_vi:"Tôi thích du lịch."},
    {w:"hobby",ph:"/ˈhɒbi/",pos:"noun",en:"Activity for pleasure",vi:"Sở thích",ex_en:"My hobby is painting.",ex_vi:"Sở thích của tôi là vẽ."},
    {w:"music",ph:"/ˈmjuːzɪk/",pos:"noun",en:"Organized sound",vi:"Âm nhạc",ex_en:"I love music.",ex_vi:"Tôi yêu âm nhạc."},
    {w:"restaurant",ph:"/ˈrestərɒnt/",pos:"noun",en:"Place serving meals",vi:"Nhà hàng",ex_en:"Let's eat at a restaurant.",ex_vi:"Hãy ăn ở nhà hàng nhé."},
    {w:"hospital",ph:"/ˈhɒspɪtl/",pos:"noun",en:"Medical care building",vi:"Bệnh viện",ex_en:"The hospital is nearby.",ex_vi:"Bệnh viện ở gần đây."},
    {w:"city",ph:"/ˈsɪti/",pos:"noun",en:"A large town",vi:"Thành phố",ex_en:"Hanoi is a big city.",ex_vi:"Hà Nội là thành phố lớn."},
    {w:"busy",ph:"/ˈbɪzi/",pos:"adjective",en:"Having many things to do",vi:"Bận rộn",ex_en:"I'm very busy today.",ex_vi:"Hôm nay tôi rất bận."},
    {w:"tired",ph:"/ˈtaɪərd/",pos:"adjective",en:"In need of rest",vi:"Mệt mỏi",ex_en:"I feel tired after work.",ex_vi:"Tôi mệt sau giờ làm."},
    {w:"hungry",ph:"/ˈhʌŋɡri/",pos:"adjective",en:"Feeling the need to eat",vi:"Đói",ex_en:"I'm hungry. Let's eat!",ex_vi:"Tôi đói rồi. Ăn thôi!"},
    {w:"favorite",ph:"/ˈfeɪvərɪt/",pos:"adjective",en:"Most liked",vi:"Yêu thích nhất",ex_en:"Pizza is my favorite food.",ex_vi:"Pizza là món ăn yêu thích của tôi."},
    {w:"visit",ph:"/ˈvɪzɪt/",pos:"verb",en:"Go to see someone",vi:"Thăm, ghé thăm",ex_en:"I visit grandma weekly.",ex_vi:"Tôi thăm bà mỗi tuần."},
    {w:"enjoy",ph:"/ɪnˈdʒɔɪ/",pos:"verb",en:"To take pleasure in",vi:"Thưởng thức, thích",ex_en:"I enjoy reading books.",ex_vi:"Tôi thích đọc sách."},
    {w:"learn",ph:"/lɜːrn/",pos:"verb",en:"To gain knowledge",vi:"Học",ex_en:"I learn English every day.",ex_vi:"Tôi học tiếng Anh mỗi ngày."},
    {w:"remember",ph:"/rɪˈmembər/",pos:"verb",en:"To recall from memory",vi:"Nhớ",ex_en:"I remember her name.",ex_vi:"Tôi nhớ tên cô ấy."},
    {w:"think",ph:"/θɪŋk/",pos:"verb",en:"To use one's mind",vi:"Nghĩ",ex_en:"I think it's right.",ex_vi:"Tôi nghĩ điều đó đúng."},
    {w:"problem",ph:"/ˈprɒbləm/",pos:"noun",en:"A difficulty needing solving",vi:"Vấn đề",ex_en:"We have a problem.",ex_vi:"Chúng ta có vấn đề."},
    {w:"answer",ph:"/ˈɑːnsər/",pos:"noun",en:"A reply or solution",vi:"Câu trả lời",ex_en:"What's the answer?",ex_vi:"Câu trả lời là gì?"},
    {w:"question",ph:"/ˈkwestʃən/",pos:"noun",en:"Something asked",vi:"Câu hỏi",ex_en:"Ask me a question.",ex_vi:"Hãy hỏi tôi một câu."},
    {w:"quickly",ph:"/ˈkwɪkli/",pos:"adverb",en:"At a fast speed",vi:"Nhanh chóng",ex_en:"Please come quickly!",ex_vi:"Đến nhanh đi!"},
    {w:"carefully",ph:"/ˈkeərfəli/",pos:"adverb",en:"With caution",vi:"Cẩn thận",ex_en:"Drive carefully.",ex_vi:"Lái xe cẩn thận."},
  ],
  B1: [
    {w:"accomplish",ph:"/əˈkɒmplɪʃ/",pos:"verb",en:"To succeed in doing something",vi:"Hoàn thành, đạt được",ex_en:"She accomplished her goal.",ex_vi:"Cô ấy đạt được mục tiêu."},
    {w:"challenge",ph:"/ˈtʃælɪndʒ/",pos:"noun",en:"A difficult task",vi:"Thách thức",ex_en:"Learning English is a challenge.",ex_vi:"Học tiếng Anh là thách thức."},
    {w:"improve",ph:"/ɪmˈpruːv/",pos:"verb",en:"To make better",vi:"Cải thiện",ex_en:"I want to improve my English.",ex_vi:"Tôi muốn cải thiện tiếng Anh."},
    {w:"significant",ph:"/sɪɡˈnɪfɪkənt/",pos:"adjective",en:"Important or notable",vi:"Quan trọng, đáng kể",ex_en:"A significant improvement.",ex_vi:"Sự cải thiện đáng kể."},
    {w:"perspective",ph:"/pərˈspektɪv/",pos:"noun",en:"A point of view",vi:"Quan điểm",ex_en:"See it from my perspective.",ex_vi:"Nhìn từ quan điểm của tôi."},
    {w:"encourage",ph:"/ɪnˈkɜːrɪdʒ/",pos:"verb",en:"To give support",vi:"Khuyến khích",ex_en:"Teachers encourage students.",ex_vi:"Giáo viên khuyến khích học sinh."},
    {w:"responsibility",ph:"/rɪˌspɒnsɪˈbɪlɪti/",pos:"noun",en:"A duty to handle something",vi:"Trách nhiệm",ex_en:"It is your responsibility.",ex_vi:"Đó là trách nhiệm của bạn."},
    {w:"efficient",ph:"/ɪˈfɪʃənt/",pos:"adjective",en:"Productive without waste",vi:"Hiệu quả",ex_en:"An efficient method.",ex_vi:"Một phương pháp hiệu quả."},
    {w:"deadline",ph:"/ˈdedlaɪn/",pos:"noun",en:"Latest time to complete",vi:"Thời hạn",ex_en:"The deadline is Friday.",ex_vi:"Thời hạn là thứ Sáu."},
    {w:"feedback",ph:"/ˈfiːdbæk/",pos:"noun",en:"Response or reaction",vi:"Phản hồi",ex_en:"Give me your feedback.",ex_vi:"Hãy cho tôi phản hồi."},
    {w:"opportunity",ph:"/ˌɒpəˈtjuːnɪti/",pos:"noun",en:"A chance to do something",vi:"Cơ hội",ex_en:"This is a great opportunity.",ex_vi:"Đây là cơ hội tuyệt vời."},
    {w:"available",ph:"/əˈveɪləbl/",pos:"adjective",en:"Free to be used",vi:"Có sẵn, rảnh",ex_en:"Are you available tomorrow?",ex_vi:"Bạn rảnh ngày mai không?"},
    {w:"experience",ph:"/ɪkˈspɪəriəns/",pos:"noun",en:"Knowledge from practice",vi:"Kinh nghiệm",ex_en:"I have 5 years of experience.",ex_vi:"Tôi có 5 năm kinh nghiệm."},
    {w:"decision",ph:"/dɪˈsɪʒən/",pos:"noun",en:"A choice made after thought",vi:"Quyết định",ex_en:"It's a big decision.",ex_vi:"Đó là quyết định lớn."},
    {w:"achieve",ph:"/əˈtʃiːv/",pos:"verb",en:"To reach a goal",vi:"Đạt được",ex_en:"You can achieve anything.",ex_vi:"Bạn có thể đạt được mọi thứ."},
    {w:"communicate",ph:"/kəˈmjuːnɪkeɪt/",pos:"verb",en:"To exchange information",vi:"Giao tiếp",ex_en:"We communicate daily.",ex_vi:"Chúng ta giao tiếp hàng ngày."},
    {w:"consider",ph:"/kənˈsɪdər/",pos:"verb",en:"To think carefully about",vi:"Xem xét",ex_en:"Please consider my proposal.",ex_vi:"Hãy xem xét đề xuất của tôi."},
    {w:"situation",ph:"/ˌsɪtʃuˈeɪʃən/",pos:"noun",en:"A set of circumstances",vi:"Tình huống",ex_en:"It's a difficult situation.",ex_vi:"Đó là tình huống khó khăn."},
    {w:"solution",ph:"/səˈluːʃən/",pos:"noun",en:"A way to solve a problem",vi:"Giải pháp",ex_en:"We need a solution now.",ex_vi:"Chúng ta cần giải pháp ngay."},
    {w:"relationship",ph:"/rɪˈleɪʃənʃɪp/",pos:"noun",en:"A connection between people",vi:"Mối quan hệ",ex_en:"A strong relationship.",ex_vi:"Mối quan hệ bền chặt."},
    {w:"professional",ph:"/prəˈfeʃənl/",pos:"adjective",en:"Relating to a profession",vi:"Chuyên nghiệp",ex_en:"A professional attitude.",ex_vi:"Thái độ chuyên nghiệp."},
    {w:"influence",ph:"/ˈɪnfluəns/",pos:"noun",en:"Power to affect others",vi:"Ảnh hưởng",ex_en:"She has great influence.",ex_vi:"Cô ấy có tầm ảnh hưởng lớn."},
  ],
  B2: [
    {w:"ambiguous",ph:"/æmˈbɪɡjuəs/",pos:"adjective",en:"Open to multiple interpretations",vi:"Mơ hồ",ex_en:"The message was ambiguous.",ex_vi:"Tin nhắn đó mơ hồ."},
    {w:"eloquent",ph:"/ˈeləkwənt/",pos:"adjective",en:"Fluent and persuasive",vi:"Hùng hồn",ex_en:"An eloquent speech.",ex_vi:"Bài phát biểu hùng hồn."},
    {w:"pragmatic",ph:"/præɡˈmætɪk/",pos:"adjective",en:"Practical rather than idealistic",vi:"Thực dụng",ex_en:"A pragmatic approach.",ex_vi:"Cách tiếp cận thực dụng."},
    {w:"momentum",ph:"/məˈmentəm/",pos:"noun",en:"Force gained by movement",vi:"Đà, động lực",ex_en:"The project gained momentum.",ex_vi:"Dự án có đà phát triển."},
    {w:"controversial",ph:"/ˌkɒntrəˈvɜːʃəl/",pos:"adjective",en:"Causing public disagreement",vi:"Gây tranh cãi",ex_en:"A controversial topic.",ex_vi:"Chủ đề gây tranh cãi."},
    {w:"anticipate",ph:"/ænˈtɪsɪpeɪt/",pos:"verb",en:"To expect or predict",vi:"Dự đoán",ex_en:"We anticipate growth.",ex_vi:"Chúng tôi dự đoán tăng trưởng."},
    {w:"inevitable",ph:"/ɪnˈevɪtəbl/",pos:"adjective",en:"Impossible to avoid",vi:"Không thể tránh",ex_en:"Change is inevitable.",ex_vi:"Thay đổi là không thể tránh."},
    {w:"mutual",ph:"/ˈmjuːtʃuəl/",pos:"adjective",en:"Shared between two or more",vi:"Lẫn nhau",ex_en:"Mutual respect is key.",ex_vi:"Tôn trọng lẫn nhau là chìa khóa."},
    {w:"demonstrate",ph:"/ˈdemənstreɪt/",pos:"verb",en:"To show clearly",vi:"Chứng minh, thể hiện",ex_en:"Demonstrate your skills.",ex_vi:"Hãy thể hiện kỹ năng của bạn."},
    {w:"diversity",ph:"/daɪˈvɜːrsɪti/",pos:"noun",en:"Variety among a group",vi:"Sự đa dạng",ex_en:"Cultural diversity is rich.",ex_vi:"Sự đa dạng văn hóa rất phong phú."},
    {w:"sustainable",ph:"/səˈsteɪnəbl/",pos:"adjective",en:"Able to continue long-term",vi:"Bền vững",ex_en:"Sustainable energy sources.",ex_vi:"Nguồn năng lượng bền vững."},
    {w:"consequence",ph:"/ˈkɒnsɪkwəns/",pos:"noun",en:"A result of an action",vi:"Hậu quả",ex_en:"Think of the consequences.",ex_vi:"Hãy nghĩ đến hậu quả."},
    {w:"analyze",ph:"/ˈænəlaɪz/",pos:"verb",en:"To examine in detail",vi:"Phân tích",ex_en:"We analyze the data.",ex_vi:"Chúng tôi phân tích dữ liệu."},
    {w:"framework",ph:"/ˈfreɪmwɜːrk/",pos:"noun",en:"A basic structure",vi:"Khung, cấu trúc",ex_en:"A legal framework.",ex_vi:"Một khung pháp lý."},
    {w:"implement",ph:"/ˈɪmplɪment/",pos:"verb",en:"To put into effect",vi:"Thực hiện, triển khai",ex_en:"Implement the plan now.",ex_vi:"Triển khai kế hoạch ngay bây giờ."},
    {w:"acknowledge",ph:"/əkˈnɒlɪdʒ/",pos:"verb",en:"To accept or admit",vi:"Thừa nhận",ex_en:"He acknowledged his fault.",ex_vi:"Anh ấy thừa nhận lỗi của mình."},
    {w:"elaborate",ph:"/ɪˈlæbərɪt/",pos:"adjective",en:"Detailed and complicated",vi:"Chi tiết, phức tạp",ex_en:"An elaborate plan.",ex_vi:"Một kế hoạch chi tiết."},
    {w:"evaluate",ph:"/ɪˈvæljueɪt/",pos:"verb",en:"To judge or assess",vi:"Đánh giá",ex_en:"Evaluate the results.",ex_vi:"Đánh giá kết quả."},
  ],
  C1: [
    {w:"eloquence",ph:"/ˈeləkwəns/",pos:"noun",en:"Fluent and persuasive speaking",vi:"Sự hùng hồn",ex_en:"His eloquence impressed all.",ex_vi:"Sự hùng hồn của anh ấy gây ấn tượng."},
    {w:"paradigm",ph:"/ˈpærədaɪm/",pos:"noun",en:"A typical example or pattern",vi:"Mô hình, khuôn mẫu",ex_en:"A paradigm shift in thinking.",ex_vi:"Sự thay đổi mô hình tư duy."},
    {w:"meticulous",ph:"/məˈtɪkjʊləs/",pos:"adjective",en:"Very careful and precise",vi:"Tỉ mỉ, cẩn thận",ex_en:"Meticulous attention to detail.",ex_vi:"Sự chú ý tỉ mỉ đến từng chi tiết."},
    {w:"ubiquitous",ph:"/juːˈbɪkwɪtəs/",pos:"adjective",en:"Appearing everywhere",vi:"Có mặt khắp nơi",ex_en:"Smartphones are ubiquitous.",ex_vi:"Điện thoại thông minh có mặt khắp nơi."},
    {w:"nuance",ph:"/ˈnjuːɑːns/",pos:"noun",en:"A subtle difference",vi:"Sự tinh tế, sắc thái",ex_en:"The nuance of the language.",ex_vi:"Sắc thái của ngôn ngữ."},
    {w:"innate",ph:"/ɪˈneɪt/",pos:"adjective",en:"Natural, not learned",vi:"Bẩm sinh",ex_en:"An innate talent for music.",ex_vi:"Tài năng âm nhạc bẩm sinh."},
    {w:"compelling",ph:"/kəmˈpelɪŋ/",pos:"adjective",en:"Very interesting and convincing",vi:"Hấp dẫn, thuyết phục",ex_en:"A compelling argument.",ex_vi:"Một lập luận thuyết phục."},
    {w:"skeptical",ph:"/ˈskeptɪkl/",pos:"adjective",en:"Doubtful or uncertain",vi:"Hoài nghi",ex_en:"I'm skeptical about that.",ex_vi:"Tôi hoài nghi về điều đó."},
    {w:"rhetoric",ph:"/ˈretərɪk/",pos:"noun",en:"Persuasive language",vi:"Tu từ, hùng biện",ex_en:"Political rhetoric can mislead.",ex_vi:"Tu từ chính trị có thể gây hiểu nhầm."},
    {w:"pragmatism",ph:"/ˈpræɡmətɪzm/",pos:"noun",en:"Practical approach to problems",vi:"Chủ nghĩa thực dụng",ex_en:"Pragmatism guides good leaders.",ex_vi:"Chủ nghĩa thực dụng dẫn dắt lãnh đạo tốt."},
    {w:"articulate",ph:"/ɑːrˈtɪkjʊlɪt/",pos:"adjective",en:"Able to express clearly",vi:"Rõ ràng, lưu loát",ex_en:"An articulate speaker.",ex_vi:"Một diễn giả lưu loát."},
    {w:"profound",ph:"/prəˈfaʊnd/",pos:"adjective",en:"Very deep or intense",vi:"Sâu sắc",ex_en:"A profound idea.",ex_vi:"Một ý tưởng sâu sắc."},
    {w:"coherent",ph:"/kəʊˈhɪərənt/",pos:"adjective",en:"Logical and consistent",vi:"Mạch lạc, nhất quán",ex_en:"A coherent argument.",ex_vi:"Một lập luận mạch lạc."},
    {w:"initiative",ph:"/ɪˈnɪʃiətɪv/",pos:"noun",en:"The ability to act independently",vi:"Sáng kiến, chủ động",ex_en:"Take the initiative.",ex_vi:"Hãy chủ động đi."},
    {w:"consensus",ph:"/kənˈsensəs/",pos:"noun",en:"General agreement",vi:"Sự đồng thuận",ex_en:"Reach a consensus.",ex_vi:"Đạt được sự đồng thuận."},
  ],
  C2: [
    {w:"perspicacious",ph:"/ˌpɜːspɪˈkeɪʃəs/",pos:"adjective",en:"Having a ready insight",vi:"Sáng suốt, tinh tế",ex_en:"A perspicacious observer.",ex_vi:"Một người quan sát sáng suốt."},
    {w:"ephemeral",ph:"/ɪˈfemərəl/",pos:"adjective",en:"Lasting for a very short time",vi:"Phù du, thoáng qua",ex_en:"Fame is often ephemeral.",ex_vi:"Danh tiếng thường phù du."},
    {w:"equivocate",ph:"/ɪˈkwɪvəkeɪt/",pos:"verb",en:"To use ambiguous language",vi:"Nói nước đôi",ex_en:"Don't equivocate on this.",ex_vi:"Đừng nói nước đôi về điều này."},
    {w:"ineffable",ph:"/ɪnˈefəbl/",pos:"adjective",en:"Too great to be expressed",vi:"Không thể diễn tả",ex_en:"An ineffable beauty.",ex_vi:"Một vẻ đẹp không thể diễn tả."},
    {w:"sycophant",ph:"/ˈsɪkəfænt/",pos:"noun",en:"A person who flatters superiors",vi:"Kẻ nịnh hót",ex_en:"Avoid sycophants in politics.",ex_vi:"Tránh xa kẻ nịnh hót trong chính trường."},
    {w:"solipsism",ph:"/ˈsɒlɪpsɪzm/",pos:"noun",en:"Belief that only one's own mind exists",vi:"Thuyết duy ngã",ex_en:"Solipsism is a philosophical position.",ex_vi:"Thuyết duy ngã là một quan điểm triết học."},
    {w:"verisimilitude",ph:"/ˌverɪsɪˈmɪlɪtjuːd/",pos:"noun",en:"Appearance of being true",vi:"Vẻ chân thực",ex_en:"The novel has verisimilitude.",ex_vi:"Cuốn tiểu thuyết có vẻ chân thực."},
    {w:"magnanimous",ph:"/mæɡˈnænɪməs/",pos:"adjective",en:"Generous and forgiving",vi:"Khoan dung, rộng lượng",ex_en:"A magnanimous leader.",ex_vi:"Một nhà lãnh đạo khoan dung."},
    {w:"equanimity",ph:"/ˌekwəˈnɪmɪti/",pos:"noun",en:"Mental calmness",vi:"Sự bình tĩnh",ex_en:"Face hardship with equanimity.",ex_vi:"Đối mặt khó khăn với sự bình tĩnh."},
    {w:"circumlocution",ph:"/ˌsɜːkəmləˈkjuːʃən/",pos:"noun",en:"Using many words for a simple idea",vi:"Nói vòng vo",ex_en:"Avoid circumlocution in writing.",ex_vi:"Tránh nói vòng vo trong văn viết."},
    {w:"pellucid",ph:"/pəˈluːsɪd/",pos:"adjective",en:"Translucently clear",vi:"Trong suốt, rõ ràng",ex_en:"Pellucid prose style.",ex_vi:"Văn phong rõ ràng trong sáng."},
    {w:"recalcitrant",ph:"/rɪˈkælsɪtrənt/",pos:"adjective",en:"Uncooperative and defiant",vi:"Bướng bỉnh",ex_en:"A recalcitrant student.",ex_vi:"Một học sinh bướng bỉnh."},
  ],
};

// ── LESSONS ──────────────────────────────────────────────────────────────────
const LESSONS = {
  A1: [
    {t:"Greetings & Introductions",tv:"Chào hỏi & Giới thiệu",type:"VOCABULARY",ord:1,dur:10,xp:10,desc:"Learn how to greet and introduce yourself.",descv:"Học cách chào hỏi và giới thiệu bản thân."},
    {t:"Present Simple Tense",tv:"Thì hiện tại đơn",type:"GRAMMAR",ord:2,dur:15,xp:15,desc:"Basic tense for habits and facts.",descv:"Thì cơ bản cho thói quen và sự thật."},
    {t:"Numbers 1-100",tv:"Số đếm 1-100",type:"VOCABULARY",ord:3,dur:10,xp:10,desc:"Count and use numbers.",descv:"Đếm và sử dụng số đếm."},
    {t:"Colors & Descriptions",tv:"Màu sắc & Mô tả",type:"VOCABULARY",ord:4,dur:8,xp:10,desc:"Colors and basic adjectives.",descv:"Màu sắc và tính từ cơ bản."},
    {t:"Family Members",tv:"Thành viên gia đình",type:"VOCABULARY",ord:5,dur:10,xp:10,desc:"Vocabulary for family.",descv:"Từ vựng về gia đình."},
    {t:"Days & Time",tv:"Ngày & Thời gian",type:"VOCABULARY",ord:6,dur:12,xp:12,desc:"Days of the week and telling time.",descv:"Các ngày trong tuần và cách nói giờ."},
    {t:"Basic Questions",tv:"Câu hỏi cơ bản",type:"GRAMMAR",ord:7,dur:12,xp:12,desc:"Asking Who, What, Where, When.",descv:"Hỏi Ai, Cái gì, Ở đâu, Khi nào."},
    {t:"Classroom Objects",tv:"Đồ vật trong lớp học",type:"VOCABULARY",ord:8,dur:8,xp:8,desc:"Objects you see in a classroom.",descv:"Đồ vật bạn thấy trong lớp học."},
    {t:"A1 Listening: Simple Conversations",tv:"Nghe A1: Hội thoại đơn giản",type:"LISTENING",ord:9,dur:15,xp:15,desc:"Listen to simple daily conversations.",descv:"Nghe các cuộc hội thoại hàng ngày đơn giản."},
    {t:"Months & Seasons",tv:"Tháng & Mùa",type:"VOCABULARY",ord:10,dur:10,xp:10,desc:"Learn the months and four seasons.",descv:"Học các tháng và bốn mùa."},
    {t:"Food & Drinks",tv:"Đồ ăn & Đồ uống",type:"VOCABULARY",ord:11,dur:12,xp:12,desc:"Common foods and beverages.",descv:"Các loại thức ăn và đồ uống phổ biến."},
    {t:"Body Parts",tv:"Các bộ phận cơ thể",type:"VOCABULARY",ord:12,dur:10,xp:10,desc:"Parts of the human body.",descv:"Các bộ phận của cơ thể người."},
  ],
  A2: [
    {t:"Past Simple Tense",tv:"Thì quá khứ đơn",type:"GRAMMAR",ord:1,dur:15,xp:15,desc:"Talk about completed past events.",descv:"Nói về các sự kiện đã xảy ra."},
    {t:"Shopping & Prices",tv:"Mua sắm & Giá cả",type:"VOCABULARY",ord:2,dur:12,xp:12,desc:"Vocabulary for shopping.",descv:"Từ vựng mua sắm."},
    {t:"Future: Going To",tv:"Tương lai: Going To",type:"GRAMMAR",ord:3,dur:15,xp:15,desc:"Express future plans.",descv:"Diễn đạt kế hoạch tương lai."},
    {t:"Describing People",tv:"Miêu tả người",type:"VOCABULARY",ord:4,dur:12,xp:12,desc:"Appearance and personality words.",descv:"Từ ngữ về ngoại hình và tính cách."},
    {t:"At the Restaurant",tv:"Ở nhà hàng",type:"SPEAKING",ord:5,dur:15,xp:15,desc:"Order food and pay the bill.",descv:"Gọi món và thanh toán."},
    {t:"Transportation",tv:"Phương tiện đi lại",type:"VOCABULARY",ord:6,dur:10,xp:10,desc:"Types of transport.",descv:"Các phương tiện giao thông."},
    {t:"Talking About the Past",tv:"Nói về quá khứ",type:"SPEAKING",ord:7,dur:15,xp:15,desc:"Share past experiences.",descv:"Chia sẻ kinh nghiệm trong quá khứ."},
    {t:"A2 Listening: Daily Life",tv:"Nghe A2: Cuộc sống hàng ngày",type:"LISTENING",ord:8,dur:15,xp:15,desc:"Understand everyday conversations.",descv:"Hiểu các cuộc hội thoại hàng ngày."},
    {t:"Directions & Locations",tv:"Chỉ đường & Vị trí",type:"VOCABULARY",ord:9,dur:12,xp:12,desc:"Ask for and give directions.",descv:"Hỏi và chỉ đường."},
    {t:"Health & Body",tv:"Sức khỏe & Cơ thể",type:"VOCABULARY",ord:10,dur:12,xp:12,desc:"Health problems and doctor visits.",descv:"Vấn đề sức khỏe và đến bác sĩ."},
    {t:"Comparative Adjectives",tv:"Tính từ so sánh",type:"GRAMMAR",ord:11,dur:15,xp:15,desc:"Compare things using adjectives.",descv:"So sánh sự vật bằng tính từ."},
    {t:"A2 Reading: Short Texts",tv:"Đọc A2: Văn bản ngắn",type:"READING",ord:12,dur:15,xp:15,desc:"Read and understand short texts.",descv:"Đọc và hiểu văn bản ngắn."},
  ],
  B1: [
    {t:"Present Perfect Tense",tv:"Thì hiện tại hoàn thành",type:"GRAMMAR",ord:1,dur:20,xp:20,desc:"Connect past to the present.",descv:"Kết nối quá khứ với hiện tại."},
    {t:"Work & Career Vocabulary",tv:"Từ vựng công việc",type:"VOCABULARY",ord:2,dur:15,xp:15,desc:"Workplace vocabulary.",descv:"Từ vựng tại nơi làm việc."},
    {t:"Describing Trends",tv:"Mô tả xu hướng",type:"WRITING",ord:3,dur:20,xp:20,desc:"Language for graphs and trends.",descv:"Ngôn ngữ cho biểu đồ và xu hướng."},
    {t:"Conditionals",tv:"Câu điều kiện",type:"GRAMMAR",ord:4,dur:20,xp:20,desc:"If clauses and conditions.",descv:"Câu if và điều kiện."},
    {t:"B1 Reading: News Articles",tv:"Đọc B1: Bài báo",type:"READING",ord:5,dur:20,xp:20,desc:"Read and understand news.",descv:"Đọc và hiểu bài báo."},
    {t:"Expressing Opinions",tv:"Bày tỏ quan điểm",type:"SPEAKING",ord:6,dur:15,xp:15,desc:"Give and support opinions.",descv:"Đưa ra và bảo vệ quan điểm."},
    {t:"Passive Voice",tv:"Câu bị động",type:"GRAMMAR",ord:7,dur:20,xp:20,desc:"When focus is on the action.",descv:"Khi tập trung vào hành động."},
    {t:"B1 Listening: Interviews",tv:"Nghe B1: Phỏng vấn",type:"LISTENING",ord:8,dur:20,xp:20,desc:"Listen to interview recordings.",descv:"Nghe các bài phỏng vấn."},
    {t:"Writing Emails",tv:"Viết email",type:"WRITING",ord:9,dur:20,xp:20,desc:"Formal and informal emails.",descv:"Email trang trọng và thân mật."},
    {t:"Travel & Tourism",tv:"Du lịch & Khám phá",type:"VOCABULARY",ord:10,dur:15,xp:15,desc:"Vocabulary for travel.",descv:"Từ vựng du lịch."},
    {t:"Phrasal Verbs I",tv:"Cụm động từ I",type:"VOCABULARY",ord:11,dur:15,xp:15,desc:"Common phrasal verbs.",descv:"Các cụm động từ phổ biến."},
    {t:"B1 Speaking: Discussion",tv:"Nói B1: Thảo luận",type:"SPEAKING",ord:12,dur:20,xp:20,desc:"Discuss topics fluently.",descv:"Thảo luận trôi chảy về các chủ đề."},
  ],
  B2: [
    {t:"Advanced Grammar: Inversion",tv:"Ngữ pháp nâng cao: Đảo ngữ",type:"GRAMMAR",ord:1,dur:25,xp:25,desc:"Inverted sentence structures.",descv:"Cấu trúc câu đảo ngữ."},
    {t:"Academic Vocabulary",tv:"Từ vựng học thuật",type:"VOCABULARY",ord:2,dur:20,xp:20,desc:"Words used in academic writing.",descv:"Từ vựng dùng trong văn viết học thuật."},
    {t:"B2 Reading: Long Texts",tv:"Đọc B2: Văn bản dài",type:"READING",ord:3,dur:25,xp:25,desc:"Read complex articles.",descv:"Đọc các bài báo phức tạp."},
    {t:"Subjunctive Mood",tv:"Lối cầu khẩn",type:"GRAMMAR",ord:4,dur:25,xp:25,desc:"Expressing wishes and hypotheticals.",descv:"Diễn đạt ước muốn và giả định."},
    {t:"B2 Writing: Essays",tv:"Viết B2: Bài luận",type:"WRITING",ord:5,dur:30,xp:30,desc:"Write structured academic essays.",descv:"Viết bài luận học thuật có cấu trúc."},
    {t:"Idioms & Fixed Phrases",tv:"Thành ngữ & Cụm từ cố định",type:"VOCABULARY",ord:6,dur:20,xp:20,desc:"Common English idioms.",descv:"Các thành ngữ tiếng Anh phổ biến."},
    {t:"B2 Listening: Lectures",tv:"Nghe B2: Bài giảng",type:"LISTENING",ord:7,dur:25,xp:25,desc:"Understand academic lectures.",descv:"Hiểu các bài giảng học thuật."},
    {t:"Reported Speech",tv:"Lời nói gián tiếp",type:"GRAMMAR",ord:8,dur:25,xp:25,desc:"Reporting what others said.",descv:"Tường thuật lời nói của người khác."},
    {t:"Critical Writing",tv:"Viết phản biện",type:"WRITING",ord:9,dur:30,xp:30,desc:"Analyze and evaluate arguments.",descv:"Phân tích và đánh giá lập luận."},
    {t:"Collocations & Word Pairs",tv:"Kết hợp từ",type:"VOCABULARY",ord:10,dur:20,xp:20,desc:"Natural word combinations.",descv:"Sự kết hợp từ tự nhiên."},
    {t:"B2 Speaking: Debate",tv:"Nói B2: Tranh luận",type:"SPEAKING",ord:11,dur:25,xp:25,desc:"Participate in a debate.",descv:"Tham gia tranh luận."},
    {t:"Phrasal Verbs II",tv:"Cụm động từ II",type:"VOCABULARY",ord:12,dur:20,xp:20,desc:"Advanced phrasal verbs.",descv:"Cụm động từ nâng cao."},
  ],
  C1: [
    {t:"Discourse Markers",tv:"Từ nối diễn ngôn",type:"GRAMMAR",ord:1,dur:30,xp:30,desc:"Advanced linking language.",descv:"Ngôn ngữ liên kết nâng cao."},
    {t:"C1 Vocabulary: Society",tv:"Từ vựng C1: Xã hội",type:"VOCABULARY",ord:2,dur:25,xp:25,desc:"Words related to society and politics.",descv:"Từ ngữ liên quan đến xã hội và chính trị."},
    {t:"C1 Reading: Literary Texts",tv:"Đọc C1: Văn học",type:"READING",ord:3,dur:30,xp:30,desc:"Interpret literary passages.",descv:"Phân tích đoạn văn văn học."},
    {t:"Hedging Language",tv:"Ngôn ngữ giảm nhẹ",type:"GRAMMAR",ord:4,dur:30,xp:30,desc:"Expressing uncertainty politely.",descv:"Diễn đạt sự không chắc chắn lịch sự."},
    {t:"C1 Writing: Reports",tv:"Viết C1: Báo cáo",type:"WRITING",ord:5,dur:35,xp:35,desc:"Write detailed formal reports.",descv:"Viết báo cáo trang trọng chi tiết."},
    {t:"Advanced Idioms",tv:"Thành ngữ nâng cao",type:"VOCABULARY",ord:6,dur:25,xp:25,desc:"Sophisticated English idioms.",descv:"Thành ngữ tiếng Anh tinh tế."},
    {t:"C1 Listening: Debates",tv:"Nghe C1: Tranh luận",type:"LISTENING",ord:7,dur:30,xp:30,desc:"Follow complex debates.",descv:"Theo dõi các cuộc tranh luận phức tạp."},
    {t:"Complex Conditionals",tv:"Câu điều kiện phức tạp",type:"GRAMMAR",ord:8,dur:30,xp:30,desc:"Mixed and advanced conditionals.",descv:"Câu điều kiện hỗn hợp và nâng cao."},
    {t:"Academic Writing: Abstracts",tv:"Viết học thuật: Tóm tắt",type:"WRITING",ord:9,dur:35,xp:35,desc:"Write research abstracts.",descv:"Viết tóm tắt nghiên cứu."},
    {t:"Euphemisms & Connotation",tv:"Uyển ngữ & Hàm ý",type:"VOCABULARY",ord:10,dur:25,xp:25,desc:"Indirect and implied language.",descv:"Ngôn ngữ gián tiếp và hàm ý."},
  ],
  C2: [
    {t:"Mastery of Nuance",tv:"Làm chủ sắc thái ngôn ngữ",type:"GRAMMAR",ord:1,dur:40,xp:40,desc:"Subtle language distinctions.",descv:"Các phân biệt ngôn ngữ tinh tế."},
    {t:"C2 Vocabulary: Philosophy",tv:"Từ vựng C2: Triết học",type:"VOCABULARY",ord:2,dur:35,xp:35,desc:"Philosophical and abstract terms.",descv:"Thuật ngữ triết học và trừu tượng."},
    {t:"C2 Reading: Academic Papers",tv:"Đọc C2: Bài báo khoa học",type:"READING",ord:3,dur:40,xp:40,desc:"Understand research papers.",descv:"Hiểu bài báo nghiên cứu."},
    {t:"Rhetorical Devices",tv:"Biện pháp tu từ",type:"GRAMMAR",ord:4,dur:40,xp:40,desc:"Persuasion through language.",descv:"Thuyết phục qua ngôn ngữ."},
    {t:"C2 Writing: Dissertations",tv:"Viết C2: Luận văn",type:"WRITING",ord:5,dur:45,xp:45,desc:"Write at dissertation level.",descv:"Viết ở cấp độ luận văn."},
    {t:"Register & Style",tv:"Ngữ điệu & Phong cách",type:"VOCABULARY",ord:6,dur:35,xp:35,desc:"Formal, informal, technical styles.",descv:"Phong cách trang trọng, thân mật, chuyên ngành."},
    {t:"C2 Listening: Native Speed",tv:"Nghe C2: Tốc độ người bản ngữ",type:"LISTENING",ord:7,dur:40,xp:40,desc:"Understand native speaker content.",descv:"Hiểu nội dung người bản ngữ."},
    {t:"Pragmatics & Implicature",tv:"Dụng học & Hàm ngôn",type:"GRAMMAR",ord:8,dur:40,xp:40,desc:"What is implied beyond literal meaning.",descv:"Ý nghĩa ngoài nghĩa đen."},
  ],
};

async function main() {
  console.log("🌱 Seeding full database...");

  // Levels
  const levelData = [
    {code:"A1",nameEn:"Beginner",nameVi:"Sơ cấp",order:1,minXP:0,color:"#22c55e",descriptionEn:"Very basic expressions.",descriptionVi:"Cụm từ rất cơ bản."},
    {code:"A2",nameEn:"Elementary",nameVi:"Tiền trung cấp",order:2,minXP:500,color:"#10b981",descriptionEn:"Simple routine tasks.",descriptionVi:"Các nhiệm vụ đơn giản."},
    {code:"B1",nameEn:"Intermediate",nameVi:"Trung cấp",order:3,minXP:1500,color:"#eab308",descriptionEn:"Main points of standard input.",descriptionVi:"Ý chính của các tình huống phổ biến."},
    {code:"B2",nameEn:"Upper-Intermediate",nameVi:"Trung cao cấp",order:4,minXP:3000,color:"#f97316",descriptionEn:"Complex texts and fluent interaction.",descriptionVi:"Văn bản phức tạp và giao tiếp lưu loát."},
    {code:"C1",nameEn:"Advanced",nameVi:"Cao cấp",order:5,minXP:6000,color:"#ef4444",descriptionEn:"Fluent and spontaneous expression.",descriptionVi:"Diễn đạt trôi chảy và tự nhiên."},
    {code:"C2",nameEn:"Proficient",nameVi:"Thành thạo",order:6,minXP:10000,color:"#8b5cf6",descriptionEn:"Understand virtually everything.",descriptionVi:"Hiểu hầu hết mọi thứ."},
  ];
  const levels = {};
  for (const lvl of levelData) {
    const existing = await prisma.level.findUnique({ where: { code: lvl.code } });
    levels[lvl.code] = existing || await prisma.level.create({ data: lvl });
  }
  console.log("✅ Levels: 6");

  // Vocabulary
  let totalVoc = 0;
  for (const [code, words] of Object.entries(VOC)) {
    const level = levels[code];
    if (!level) continue;
    for (const v of words) {
      const ex = await prisma.vocabulary.findFirst({ where: { word: v.w, levelId: level.id } });
      if (!ex) {
        await prisma.vocabulary.create({
          data: {
            word: v.w, phonetic: v.ph, partOfSpeech: v.pos,
            definitionEn: v.en, definitionVi: v.vi,
            exampleEn: v.ex_en, exampleVi: v.ex_vi,
            levelId: level.id, isPublished: true, tags: "[]",
          },
        });
        totalVoc++;
      }
    }
    console.log(`  ✅ ${code} vocab: ${words.length} words`);
  }
  console.log(`✅ Vocabulary total: ${totalVoc} new words`);

  // Lessons
  let totalLessons = 0;
  for (const [code, llist] of Object.entries(LESSONS)) {
    const level = levels[code];
    if (!level) continue;
    for (const l of llist) {
      const ex = await prisma.lesson.findFirst({ where: { titleEn: l.t, levelId: level.id } });
      if (!ex) {
        await prisma.lesson.create({
          data: {
            titleEn: l.t, titleVi: l.tv, type: l.type, order: l.ord,
            durationMin: l.dur, xpReward: l.xp,
            descriptionEn: l.desc, descriptionVi: l.descv,
            content: { intro: l.desc, sections: [], tips: [] },
            levelId: level.id, isPublished: true,
          },
        });
        totalLessons++;
      }
    }
    console.log(`  ✅ ${code} lessons: ${llist.length}`);
  }
  console.log(`✅ Lessons total: ${totalLessons} new lessons`);

  // Flashcard deck from all vocabulary
  let deck = await prisma.flashcardDeck.findFirst({ where: { name: "Global Vocabulary" } });
  if (!deck) {
    deck = await prisma.flashcardDeck.create({
      data: { name: "Global Vocabulary", description: "All vocabulary for review", isSystem: true },
    });
  }
  const allVocab = await prisma.vocabulary.findMany({ where: { isPublished: true } });
  let fcCount = 0;
  for (const vocab of allVocab) {
    const ex = await prisma.flashcard.findFirst({ where: { vocabularyId: vocab.id } });
    if (!ex) {
      await prisma.flashcard.create({
        data: {
          deckId: deck.id, vocabularyId: vocab.id,
          frontText: vocab.word,
          backText: `${vocab.definitionVi}\n${vocab.phonetic || ""}\n"${vocab.exampleEn || ""}"`,
        },
      });
      fcCount++;
    }
  }
  console.log(`✅ Flashcards: ${fcCount} new cards`);

  // Achievements
  const achs = [
    {type:"STREAK",nameEn:"7-Day Warrior",nameVi:"Chiến binh 7 ngày",descEn:"7-day streak",descVi:"7 ngày học liên tiếp",xpReward:50,condition:JSON.stringify({type:"streak",threshold:7})},
    {type:"STREAK",nameEn:"30-Day Champion",nameVi:"Quán quân 30 ngày",descEn:"30-day streak",descVi:"30 ngày học liên tiếp",xpReward:200,condition:JSON.stringify({type:"streak",threshold:30})},
    {type:"VOCABULARY",nameEn:"Word Collector",nameVi:"Nhà sưu tập từ",descEn:"Learn 100 words",descVi:"Học 100 từ vựng",xpReward:100,condition:JSON.stringify({type:"vocabulary",threshold:100})},
    {type:"LESSON_COMPLETE",nameEn:"Quick Learner",nameVi:"Học nhanh",descEn:"Complete 10 lessons",descVi:"Hoàn thành 10 bài",xpReward:50,condition:JSON.stringify({type:"lessons",threshold:10})},
    {type:"QUIZ_PERFECT",nameEn:"Perfect Score",nameVi:"Điểm tuyệt đối",descEn:"Score 100%",descVi:"Đạt 100%",xpReward:75,condition:JSON.stringify({type:"quiz_score",threshold:100})},
    {type:"LEVEL_UP",nameEn:"Level Up!",nameVi:"Lên cấp!",descEn:"Advance to new level",descVi:"Lên cấp độ mới",xpReward:150,condition:JSON.stringify({type:"level_up",threshold:1})},
  ];
  for (const ach of achs) {
    const ex = await prisma.achievement.findFirst({ where: { nameEn: ach.nameEn } });
    if (!ex) await prisma.achievement.create({ data: ach });
  }
  console.log(`✅ Achievements: ${achs.length}`);

  const totalWords = Object.values(VOC).reduce((s, a) => s + a.length, 0);
  const totalLessonCount = Object.values(LESSONS).reduce((s, a) => s + a.length, 0);
  console.log(`\n🎉 Done! ${totalWords} words | ${totalLessonCount} lessons | ${fcCount} flashcards`);
}

main().catch(console.error).finally(() => prisma.$disconnect());
