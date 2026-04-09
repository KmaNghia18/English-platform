"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { CheckCircle, XCircle, Clock, Star, ArrowRight, RotateCcw, Target, BookOpen } from "lucide-react";

const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"] as const;
type Level = typeof LEVELS[number];

const LEVEL_COLORS: Record<string, { badge: string; color: string; bg: string }> = {
  A1: { badge: "badge-a1", color: "hsl(var(--level-a1))", bg: "hsl(var(--level-a1) / 0.12)" },
  A2: { badge: "badge-a2", color: "hsl(var(--level-a2))", bg: "hsl(var(--level-a2) / 0.12)" },
  B1: { badge: "badge-b1", color: "hsl(var(--level-b1))", bg: "hsl(var(--level-b1) / 0.12)" },
  B2: { badge: "badge-b2", color: "hsl(var(--level-b2))", bg: "hsl(var(--level-b2) / 0.12)" },
  C1: { badge: "badge-c1", color: "hsl(var(--level-c1))", bg: "hsl(var(--level-c1) / 0.12)" },
  C2: { badge: "badge-c2", color: "hsl(var(--level-c2))", bg: "hsl(var(--level-c2) / 0.12)" },
};

interface Question {
  id: string;
  questionEn: string;
  options: { id: string; text: string }[];
  correctAnswer: string;
  explanationEn: string;
  explanationVi: string;
}

interface Quiz {
  titleEn: string;
  titleVi: string;
  description: string;
  xpReward: number;
  passingScore: number;
  questions: Question[];
}

const QUIZZES: Record<Level, Quiz> = {
  A1: {
    titleEn: "A1 Basics: Greetings & Simple Sentences",
    titleVi: "A1 Cơ bản: Chào hỏi & Câu đơn giản",
    description: "Kiểm tra kiến thức cơ bản nhất: chào hỏi, số đếm, màu sắc và câu be/have.",
    xpReward: 15,
    passingScore: 60,
    questions: [
      {
        id: "1",
        questionEn: "My name ___ Lan. I am 20 years old.",
        options: [{ id: "a", text: "am" }, { id: "b", text: "is" }, { id: "c", text: "are" }, { id: "d", text: "be" }],
        correctAnswer: "b",
        explanationEn: "'My name' is third person singular (it/he/she), so we use 'is'.",
        explanationVi: "'My name' là ngôi thứ ba số ít, dùng 'is'. — 'My name is Lan.'",
      },
      {
        id: "2",
        questionEn: "How ___ you? — I am fine, thank you!",
        options: [{ id: "a", text: "is" }, { id: "b", text: "are" }, { id: "c", text: "am" }, { id: "d", text: "do" }],
        correctAnswer: "b",
        explanationEn: "'How are you?' is the standard greeting. 'You' always takes 'are'.",
        explanationVi: "'How are you?' là câu chào hỏi chuẩn. 'You' luôn đi với 'are'.",
      },
      {
        id: "3",
        questionEn: "There ___ three apples on the table.",
        options: [{ id: "a", text: "is" }, { id: "b", text: "am" }, { id: "c", text: "are" }, { id: "d", text: "be" }],
        correctAnswer: "c",
        explanationEn: "'There are' is used with plural nouns. Three apples = plural.",
        explanationVi: "'There are' dùng với danh từ số nhiều. Ba quả táo = số nhiều.",
      },
      {
        id: "4",
        questionEn: "What color is the sky? The sky is ___.",
        options: [{ id: "a", text: "red" }, { id: "b", text: "green" }, { id: "c", text: "blue" }, { id: "d", text: "yellow" }],
        correctAnswer: "c",
        explanationEn: "The sky is blue (màu xanh dương). This is a basic fact/color vocabulary.",
        explanationVi: "Bầu trời màu xanh dương (blue). Đây là từ vựng màu sắc cơ bản.",
      },
      {
        id: "5",
        questionEn: "I ___ a student. I study English every day.",
        options: [{ id: "a", text: "is" }, { id: "b", text: "are" }, { id: "c", text: "am" }, { id: "d", text: "be" }],
        correctAnswer: "c",
        explanationEn: "'I' always goes with 'am'. This is the first rule of the verb 'to be'.",
        explanationVi: "'I' luôn đi với 'am'. Đây là quy tắc đầu tiên của động từ 'to be'.",
      },
      {
        id: "6",
        questionEn: "She ___ a dog and a cat at home.",
        options: [{ id: "a", text: "have" }, { id: "b", text: "has" }, { id: "c", text: "is" }, { id: "d", text: "are" }],
        correctAnswer: "b",
        explanationEn: "'She' (3rd person singular) takes 'has', not 'have'.",
        explanationVi: "'She' (ngôi 3 số ít) dùng 'has', không phải 'have'.",
      },
      {
        id: "7",
        questionEn: "___ is your name? — My name is Minh.",
        options: [{ id: "a", text: "How" }, { id: "b", text: "Where" }, { id: "c", text: "What" }, { id: "d", text: "Who" }],
        correctAnswer: "c",
        explanationEn: "'What is your name?' asks for the name. 'What' = cái gì / tên gì.",
        explanationVi: "'What is your name?' hỏi tên. 'What' = cái gì / tên gì.",
      },
      {
        id: "8",
        questionEn: "How many brothers do you have? I have ___.",
        options: [{ id: "a", text: "two brother" }, { id: "b", text: "two brothers" }, { id: "c", text: "two the brothers" }, { id: "d", text: "twos brothers" }],
        correctAnswer: "b",
        explanationEn: "Countable nouns take plural -s when the number is more than 1. 'Two brothers' is correct.",
        explanationVi: "Danh từ đếm được thêm -s khi số lớn hơn 1. 'Two brothers' đúng.",
      },
    ],
  },

  A2: {
    titleEn: "A2 Elementary: Past Simple & Daily Life",
    titleVi: "A2 Sơ cấp: Quá Khứ Đơn & Cuộc sống hàng ngày",
    description: "Kiểm tra thì quá khứ đơn, từ vựng cuộc sống hàng ngày và giới từ.",
    xpReward: 18,
    passingScore: 65,
    questions: [
      {
        id: "1",
        questionEn: "Yesterday, I ___ to the market and ___ some vegetables.",
        options: [{ id: "a", text: "go / buy" }, { id: "b", text: "went / bought" }, { id: "c", text: "gone / buyed" }, { id: "d", text: "goes / buys" }],
        correctAnswer: "b",
        explanationEn: "Past simple uses irregular forms: go → went, buy → bought.",
        explanationVi: "Quá khứ đơn dùng dạng bất quy tắc: go → went, buy → bought.",
      },
      {
        id: "2",
        questionEn: "She ___ TV for two hours last night.",
        options: [{ id: "a", text: "watch" }, { id: "b", text: "watches" }, { id: "c", text: "watched" }, { id: "d", text: "was watch" }],
        correctAnswer: "c",
        explanationEn: "'Last night' signals past simple. Regular verb: watch → watched.",
        explanationVi: "'Last night' là dấu hiệu quá khứ đơn. Động từ thường: watch → watched.",
      },
      {
        id: "3",
        questionEn: "I wake up ___ 6 o'clock every morning.",
        options: [{ id: "a", text: "in" }, { id: "b", text: "on" }, { id: "c", text: "at" }, { id: "d", text: "by" }],
        correctAnswer: "c",
        explanationEn: "Use 'at' with specific times: at 6 o'clock, at midnight, at noon.",
        explanationVi: "Dùng 'at' với giờ cụ thể: at 6 o'clock, at midnight, at noon.",
      },
      {
        id: "4",
        questionEn: "___ they go to school yesterday?",
        options: [{ id: "a", text: "Were" }, { id: "b", text: "Did" }, { id: "c", text: "Do" }, { id: "d", text: "Have" }],
        correctAnswer: "b",
        explanationEn: "Past simple question: Did + subject + base verb. 'Did they go?'",
        explanationVi: "Câu hỏi quá khứ đơn: Did + chủ ngữ + động từ nguyên thể. 'Did they go?'",
      },
      {
        id: "5",
        questionEn: "I didn't ___ breakfast this morning. I was late.",
        options: [{ id: "a", text: "ate" }, { id: "b", text: "eating" }, { id: "c", text: "eat" }, { id: "d", text: "eats" }],
        correctAnswer: "c",
        explanationEn: "After 'didn't', always use the base form of the verb (eat, not ate).",
        explanationVi: "Sau 'didn't', luôn dùng động từ nguyên thể (eat, không phải ate).",
      },
      {
        id: "6",
        questionEn: "I live ___ Ha Noi. I was born ___ 2000.",
        options: [{ id: "a", text: "in / on" }, { id: "b", text: "at / in" }, { id: "c", text: "in / in" }, { id: "d", text: "on / in" }],
        correctAnswer: "c",
        explanationEn: "Live IN a city. Born IN a year. Both use 'in'.",
        explanationVi: "Live IN thành phố. Born IN năm. Cả hai đều dùng 'in'.",
      },
      {
        id: "7",
        questionEn: "What ___ the weather like yesterday?",
        options: [{ id: "a", text: "is" }, { id: "b", text: "does" }, { id: "c", text: "was" }, { id: "d", text: "were" }],
        correctAnswer: "c",
        explanationEn: "'Yesterday' = past. 'What was the weather like?' uses past 'was'.",
        explanationVi: "'Yesterday' = quá khứ. 'What was the weather like?' dùng 'was' quá khứ.",
      },
      {
        id: "8",
        questionEn: "He is ___ than his brother. (tall)",
        options: [{ id: "a", text: "more tall" }, { id: "b", text: "tallest" }, { id: "c", text: "taller" }, { id: "d", text: "most tall" }],
        correctAnswer: "c",
        explanationEn: "Comparative form of one-syllable adjective: tall → taller (add -er).",
        explanationVi: "Dạng so sánh hơn của tính từ 1 âm tiết: tall → taller (thêm -er).",
      },
    ],
  },

  B1: {
    titleEn: "B1 Intermediate: Present Perfect & Conditionals",
    titleVi: "B1 Trung cấp: Hiện tại hoàn thành & Câu điều kiện",
    description: "Kiểm tra thì hiện tại hoàn thành, câu điều kiện loại 1 và 2.",
    xpReward: 22,
    passingScore: 70,
    questions: [
      {
        id: "1",
        questionEn: "She ___ to Paris three times in her life.",
        options: [{ id: "a", text: "has been" }, { id: "b", text: "have been" }, { id: "c", text: "was" }, { id: "d", text: "went" }],
        correctAnswer: "a",
        explanationEn: "'She' (3rd sing.) uses 'has been'. Present perfect for life experience.",
        explanationVi: "'She' dùng 'has been'. Thì HTHT diễn tả kinh nghiệm sống.",
      },
      {
        id: "2",
        questionEn: "If it rains tomorrow, I ___ stay at home.",
        options: [{ id: "a", text: "would" }, { id: "b", text: "will" }, { id: "c", text: "am going to" }, { id: "d", text: "should" }],
        correctAnswer: "b",
        explanationEn: "Type 1 conditional (real/possible): If + present, will + base verb.",
        explanationVi: "Câu điều kiện loại 1 (có thể xảy ra): If + thì hiện tại, will + động từ.",
      },
      {
        id: "3",
        questionEn: "They ___ not replied to my message yet.",
        options: [{ id: "a", text: "have" }, { id: "b", text: "has" }, { id: "c", text: "had" }, { id: "d", text: "did" }],
        correctAnswer: "a",
        explanationEn: "'They' (plural) takes 'have'. 'Yet' signals present perfect.",
        explanationVi: "'They' số nhiều dùng 'have'. 'Yet' là tín hiệu thì HTHT.",
      },
      {
        id: "4",
        questionEn: "If I ___ rich, I would travel the world.",
        options: [{ id: "a", text: "am" }, { id: "b", text: "was" }, { id: "c", text: "were" }, { id: "d", text: "will be" }],
        correctAnswer: "c",
        explanationEn: "Type 2 conditional (unreal): If + were (all persons), would + base verb.",
        explanationVi: "Câu điều kiện loại 2 (không thực): If + were (mọi chủ ngữ), would + động từ.",
      },
      {
        id: "5",
        questionEn: "I ___ already finished the homework when she called.",
        options: [{ id: "a", text: "had" }, { id: "b", text: "have" }, { id: "c", text: "has" }, { id: "d", text: "did" }],
        correctAnswer: "a",
        explanationEn: "Past perfect (had + PP) for an action completed BEFORE another past action.",
        explanationVi: "Quá khứ hoàn thành (had + PP) cho hành động hoàn thành TRƯỚC một quá khứ khác.",
      },
      {
        id: "6",
        questionEn: "She suggested ___ to the cinema.",
        options: [{ id: "a", text: "go" }, { id: "b", text: "to go" }, { id: "c", text: "going" }, { id: "d", text: "gone" }],
        correctAnswer: "c",
        explanationEn: "'Suggest' is followed by gerund (-ing): suggest + going.",
        explanationVi: "'Suggest' đi với gerund (-ing): suggest + going.",
      },
      {
        id: "7",
        questionEn: "How long ___ you ___ English?",
        options: [{ id: "a", text: "did / learned" }, { id: "b", text: "have / been learning" }, { id: "c", text: "are / learning" }, { id: "d", text: "do / learn" }],
        correctAnswer: "b",
        explanationEn: "'How long' with action continuing until now = present perfect continuous.",
        explanationVi: "'How long' với hành động kéo dài đến nay = thì HTHT tiếp diễn.",
      },
      {
        id: "8",
        questionEn: "The report ___ by the manager last Monday.",
        options: [{ id: "a", text: "wrote" }, { id: "b", text: "is written" }, { id: "c", text: "was written" }, { id: "d", text: "has written" }],
        correctAnswer: "c",
        explanationEn: "Passive past simple: was/were + past participle. 'Last Monday' = past.",
        explanationVi: "Bị động quá khứ đơn: was/were + quá khứ phân từ. 'Last Monday' = quá khứ.",
      },
    ],
  },

  B2: {
    titleEn: "B2 Upper-Intermediate: Advanced Grammar & Vocabulary",
    titleVi: "B2 Trên trung cấp: Ngữ pháp nâng cao & Từ vựng",
    description: "Kiểm tra câu điều kiện loại 3, bị động, từ vựng học thuật.",
    xpReward: 28,
    passingScore: 70,
    questions: [
      {
        id: "1",
        questionEn: "If she had studied harder, she ___ the exam.",
        options: [{ id: "a", text: "would pass" }, { id: "b", text: "will have passed" }, { id: "c", text: "would have passed" }, { id: "d", text: "had passed" }],
        correctAnswer: "c",
        explanationEn: "Type 3 conditional (past unreal): If + had PP, would have + PP.",
        explanationVi: "Điều kiện loại 3 (quá khứ không thực): If + had PP, would have + PP.",
      },
      {
        id: "2",
        questionEn: "The new hospital ___ by the end of next year.",
        options: [{ id: "a", text: "will complete" }, { id: "b", text: "will have been completed" }, { id: "c", text: "is completing" }, { id: "d", text: "completes" }],
        correctAnswer: "b",
        explanationEn: "Future perfect passive: will have been + past participle.",
        explanationVi: "Bị động tương lai hoàn thành: will have been + quá khứ phân từ.",
      },
      {
        id: "3",
        questionEn: "He spoke so ___ that nobody could hear him.",
        options: [{ id: "a", text: "quiet" }, { id: "b", text: "quietly" }, { id: "c", text: "quieter" }, { id: "d", text: "quietness" }],
        correctAnswer: "b",
        explanationEn: "Adverbs modify verbs. 'Spoke' is a verb → quietly (adverb form: adjective + -ly).",
        explanationVi: "Trạng từ bổ nghĩa cho động từ. 'Spoke' là động từ → quietly (tính từ + -ly).",
      },
      {
        id: "4",
        questionEn: "Despite ___ hard, he failed the test.",
        options: [{ id: "a", text: "studying" }, { id: "b", text: "studied" }, { id: "c", text: "to study" }, { id: "d", text: "study" }],
        correctAnswer: "a",
        explanationEn: "'Despite' + gerund (-ing). 'Despite studying' = mặc dù đã học.",
        explanationVi: "'Despite' + gerund (-ing). 'Despite studying' = mặc dù đã học.",
      },
      {
        id: "5",
        questionEn: "The teacher insisted that every student ___ on time.",
        options: [{ id: "a", text: "arrives" }, { id: "b", text: "arrived" }, { id: "c", text: "arrive" }, { id: "d", text: "arriving" }],
        correctAnswer: "c",
        explanationEn: "Subjunctive after 'insist that': use base form (arrive), not arrives/arrived.",
        explanationVi: "Lối cầu khẩn sau 'insist that': dùng động từ nguyên thể (arrive), không thêm -s/-ed.",
      },
      {
        id: "6",
        questionEn: "I wish I ___ more time to travel when I was young.",
        options: [{ id: "a", text: "have" }, { id: "b", text: "had had" }, { id: "c", text: "had" }, { id: "d", text: "would have" }],
        correctAnswer: "b",
        explanationEn: "'Wish' about the past uses past perfect: 'I wish I had had' (regret about past).",
        explanationVi: "'Wish' về quá khứ dùng quá khứ hoàn thành: 'I wish I had had' (hối tiếc về quá khứ).",
      },
      {
        id: "7",
        questionEn: "Not only ___ she arrive late, but she also forgot her homework.",
        options: [{ id: "a", text: "did" }, { id: "b", text: "she did" }, { id: "c", text: "does" }, { id: "d", text: "has" }],
        correctAnswer: "a",
        explanationEn: "'Not only' causes inversion: Not only + auxiliary + subject + verb.",
        explanationVi: "'Not only' gây đảo ngữ: Not only + trợ động từ + chủ ngữ + động từ.",
      },
      {
        id: "8",
        questionEn: "The company's profits have ___ significantly over the past year. (increase)",
        options: [{ id: "a", text: "raised" }, { id: "b", text: "risen" }, { id: "c", text: "rose" }, { id: "d", text: "arisen" }],
        correctAnswer: "b",
        explanationEn: "'Rise' (no object) → risen. 'Raise' (needs object). Profits rise by themselves.",
        explanationVi: "'Rise' (không cần tân ngữ) → risen. 'Raise' (cần tân ngữ). Lợi nhuận tự tăng.",
      },
    ],
  },

  C1: {
    titleEn: "C1 Advanced: Nuance, Rhetoric & Complex Grammar",
    titleVi: "C1 Nâng cao: Sắc thái, Tu từ & Ngữ pháp phức tạp",
    description: "Kiểm tra cấu trúc nâng cao, từ vựng học thuật và sắc thái ngôn ngữ.",
    xpReward: 35,
    passingScore: 72,
    questions: [
      {
        id: "1",
        questionEn: "Had I known about the meeting, I ___ attended.",
        options: [{ id: "a", text: "would" }, { id: "b", text: "would have" }, { id: "c", text: "will have" }, { id: "d", text: "had" }],
        correctAnswer: "b",
        explanationEn: "Inverted conditional 3 (formal): Had I known... = If I had known... → would have + PP.",
        explanationVi: "Đảo ngữ điều kiện loại 3 (trang trọng): Had I known... = If I had known... → would have + PP.",
      },
      {
        id: "2",
        questionEn: "The research findings were deemed ___ by the scientific community.",
        options: [{ id: "a", text: "innovate" }, { id: "b", text: "groundbreaking" }, { id: "c", text: "ground-break" }, { id: "d", text: "innovated" }],
        correctAnswer: "b",
        explanationEn: "'Groundbreaking' (đột phá) is a compound adjective used in academic/formal contexts.",
        explanationVi: "'Groundbreaking' (đột phá) là tính từ ghép dùng trong ngữ cảnh học thuật/trang trọng.",
      },
      {
        id: "3",
        questionEn: "She managed ___ the project despite numerous setbacks.",
        options: [{ id: "a", text: "completing" }, { id: "b", text: "complete" }, { id: "c", text: "to complete" }, { id: "d", text: "having completed" }],
        correctAnswer: "c",
        explanationEn: "'Manage' is always followed by infinitive (to + verb), not gerund.",
        explanationVi: "'Manage' luôn đi với infinitive (to + verb), không phải gerund.",
      },
      {
        id: "4",
        questionEn: "The legislation was passed, ___ many experts had predicted would happen.",
        options: [{ id: "a", text: "who" }, { id: "b", text: "that" }, { id: "c", text: "which" }, { id: "d", text: "what" }],
        correctAnswer: "c",
        explanationEn: "'Which' introduces a non-defining relative clause referring to the whole previous clause.",
        explanationVi: "'Which' mở đầu mệnh đề quan hệ phi hạn định, chỉ toàn bộ mệnh đề trước đó.",
      },
      {
        id: "5",
        questionEn: "It is ___ that the government takes immediate action on this issue.",
        options: [{ id: "a", text: "vital" }, { id: "b", text: "vitally" }, { id: "c", text: "vitality" }, { id: "d", text: "vitalize" }],
        correctAnswer: "a",
        explanationEn: "'It is + adjective + that' structure. 'Vital' is the adjective needed here.",
        explanationVi: "Cấu trúc 'It is + tính từ + that'. 'Vital' là tính từ cần dùng ở đây.",
      },
      {
        id: "6",
        questionEn: "No sooner ___ sat down than the phone rang.",
        options: [{ id: "a", text: "I had" }, { id: "b", text: "had I" }, { id: "c", text: "I have" }, { id: "d", text: "I did" }],
        correctAnswer: "b",
        explanationEn: "'No sooner' causes inversion: No sooner + had + subject + PP... than...",
        explanationVi: "'No sooner' gây đảo ngữ: No sooner + had + chủ ngữ + PP... than...",
      },
      {
        id: "7",
        questionEn: "The proposal was met with considerable ___ from the board of directors.",
        options: [{ id: "a", text: "skeptic" }, { id: "b", text: "skeptically" }, { id: "c", text: "skepticism" }, { id: "d", text: "skeptical" }],
        correctAnswer: "c",
        explanationEn: "'Met with' needs a noun: skepticism (noun). Skeptical = adjective, skeptically = adverb.",
        explanationVi: "'Met with' cần danh từ: skepticism (danh từ). Skeptical = tính từ, skeptically = trạng từ.",
      },
      {
        id: "8",
        questionEn: "By the time the rescue team arrived, the survivors ___ in the shelter for 3 days.",
        options: [{ id: "a", text: "were sheltering" }, { id: "b", text: "had been sheltering" }, { id: "c", text: "have sheltered" }, { id: "d", text: "had sheltered" }],
        correctAnswer: "b",
        explanationEn: "Past perfect continuous (had been + -ing): duration of action before another past event.",
        explanationVi: "Quá khứ hoàn thành tiếp diễn (had been + -ing): thời gian hành động trước sự kiện quá khứ khác.",
      },
    ],
  },

  C2: {
    titleEn: "C2 Mastery: Pragmatics, Rhetoric & Precision",
    titleVi: "C2 Thành thạo: Ngữ dụng học, Tu từ & Sự chính xác",
    description: "Kiểm tra ở mức độ thành thạo: sắc thái tinh tế, uyển ngữ, tu từ và cấu trúc phức tạp.",
    xpReward: 45,
    passingScore: 75,
    questions: [
      {
        id: "1",
        questionEn: "Were it not for her intervention, the project ___ failed entirely.",
        options: [{ id: "a", text: "would" }, { id: "b", text: "would have" }, { id: "c", text: "will have" }, { id: "d", text: "might" }],
        correctAnswer: "b",
        explanationEn: "'Were it not for' = formal inverted conditional 3. Result: would have + PP.",
        explanationVi: "'Were it not for' = đảo ngữ điều kiện loại 3 trang trọng. Kết quả: would have + PP.",
      },
      {
        id: "2",
        questionEn: "The phrase 'between jobs' is a ___ for being unemployed.",
        options: [{ id: "a", text: "simile" }, { id: "b", text: "metaphor" }, { id: "c", text: "euphemism" }, { id: "d", text: "hyperbole" }],
        correctAnswer: "c",
        explanationEn: "Euphemism (uyển ngữ) = indirect, softened expression for an uncomfortable truth.",
        explanationVi: "Euphemism (uyển ngữ) = cách diễn đạt gián tiếp, nhẹ nhàng cho một thực tế khó chịu.",
      },
      {
        id: "3",
        questionEn: "The manifesto called on citizens to ___ their civic duties.",
        options: [{ id: "a", text: "uphold" }, { id: "b", text: "upkeep" }, { id: "c", text: "underpin" }, { id: "d", text: "undershoot" }],
        correctAnswer: "a",
        explanationEn: "'Uphold duties/values' = maintain and support them. A formal, C2-level collocation.",
        explanationVi: "'Uphold duties/values' = duy trì và ủng hộ. Collocation trang trọng ở trình độ C2.",
      },
      {
        id: "4",
        questionEn: "Such ___ the complexity of the situation that even experts were baffled.",
        options: [{ id: "a", text: "is" }, { id: "b", text: "was" }, { id: "c", text: "has been" }, { id: "d", text: "being" }],
        correctAnswer: "b",
        explanationEn: "'Such was + noun' is a formal inversion for emphasis. Context is past narrative.",
        explanationVi: "'Such was + danh từ' là đảo ngữ trang trọng để nhấn mạnh. Ngữ cảnh tường thuật quá khứ.",
      },
      {
        id: "5",
        questionEn: "His writing is characterised by a masterful use of ___: 'Life is a journey.'",
        options: [{ id: "a", text: "simile" }, { id: "b", text: "alliteration" }, { id: "c", text: "anaphora" }, { id: "d", text: "metaphor" }],
        correctAnswer: "d",
        explanationEn: "Metaphor = direct comparison without 'like/as'. 'Life IS a journey' — no 'like'.",
        explanationVi: "Metaphor (ẩn dụ) = so sánh trực tiếp không dùng 'like/as'. 'Life IS a journey'.",
      },
      {
        id: "6",
        questionEn: "The diplomat's remarks were deliberately ___, leaving multiple interpretations open.",
        options: [{ id: "a", text: "ambiguous" }, { id: "b", text: "ambiguity" }, { id: "c", text: "ambiguously" }, { id: "d", text: "ambiguate" }],
        correctAnswer: "a",
        explanationEn: "Predicate adjective after 'were': 'were deliberately ambiguous'. Adjective modifies subject.",
        explanationVi: "Tính từ vị ngữ sau 'were': 'were deliberately ambiguous'. Tính từ bổ nghĩa cho chủ ngữ.",
      },
      {
        id: "7",
        questionEn: "The implication of his silence was ___ he was hiding something.",
        options: [{ id: "a", text: "which" }, { id: "b", text: "that" }, { id: "c", text: "what" }, { id: "d", text: "how" }],
        correctAnswer: "b",
        explanationEn: "'The implication was that...' — 'that' introduces a noun clause as subject complement.",
        explanationVi: "'The implication was that...' — 'that' mở đầu mệnh đề danh từ làm bổ ngữ chủ ngữ.",
      },
      {
        id: "8",
        questionEn: "Seldom ___ such courage displayed in such difficult circumstances.",
        options: [{ id: "a", text: "has been" }, { id: "b", text: "have been" }, { id: "c", text: "is" }, { id: "d", text: "was" }],
        correctAnswer: "a",
        explanationEn: "Inversion after 'seldom' (present perfect): Seldom + has/have + subject + PP.",
        explanationVi: "Đảo ngữ sau 'seldom' (thì HTHT): Seldom + has/have + chủ ngữ + PP.",
      },
    ],
  },
};

type Phase = "select" | "intro" | "playing" | "result";

export default function QuizPage() {
  const getCookie = (name: string) => {
    if (typeof document === "undefined") return undefined;
    return document.cookie.split("; ").find((r) => r.startsWith(name + "="))?.split("=")[1];
  };
  const userName = decodeURIComponent(getCookie("user_name") ?? "") || undefined;
  const userLevelCookie = getCookie("user_level") || "A1";
  const navUser = userName ? { name: userName, email: "", currentLevel: userLevelCookie } : null;

  const [selectedLevel, setSelectedLevel] = useState<Level>((userLevelCookie as Level) || "A1");
  const [phase, setPhase] = useState<Phase>("select");
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const quiz = QUIZZES[selectedLevel];
  const question = quiz.questions[currentQ];
  const totalQ = quiz.questions.length;
  const isCorrect = selected === question?.correctAnswer;
  const lc = LEVEL_COLORS[selectedLevel] || LEVEL_COLORS.A1;

  const score = quiz.questions.reduce((acc, q) => acc + (answers[q.id] === q.correctAnswer ? 1 : 0), 0);
  const scorePercent = Math.round((score / totalQ) * 100);
  const passed = scorePercent >= quiz.passingScore;
  const xpEarned = passed ? quiz.xpReward : Math.round(quiz.xpReward * 0.3);

  const resetQuiz = () => {
    setCurrentQ(0);
    setSelected(null);
    setConfirmed(false);
    setAnswers({});
  };

  const handleConfirm = () => {
    if (!selected) return;
    setConfirmed(true);
    setAnswers((prev) => ({ ...prev, [question.id]: selected }));
  };

  const handleNext = () => {
    if (currentQ + 1 >= totalQ) {
      setPhase("result");
    } else {
      setCurrentQ((q) => q + 1);
      setSelected(null);
      setConfirmed(false);
    }
  };

  // ─── LEVEL SELECTION ──────────────────────────────────────────
  if (phase === "select") {
    return (
      <div style={{ minHeight: "100vh" }}>
        <Navbar user={navUser} />
        <div style={{ maxWidth: "680px", margin: "0 auto", padding: "2.5rem 1.5rem" }}>
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <div style={{ fontSize: "3rem", marginBottom: "0.75rem" }}>📝</div>
            <h1 style={{ fontSize: "1.8rem", fontWeight: 800, marginBottom: "0.5rem" }}>Kiểm Tra Tiếng Anh</h1>
            <p style={{ color: "hsl(var(--text-muted))", fontSize: "0.92rem" }}>
              Chọn cấp độ CEFR để làm bài kiểm tra phù hợp với trình độ của bạn
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem", marginBottom: "2rem" }}>
            {LEVELS.map((lvl) => {
              const c = LEVEL_COLORS[lvl];
              const q = QUIZZES[lvl];
              const isSelected = selectedLevel === lvl;
              return (
                <button
                  key={lvl}
                  onClick={() => setSelectedLevel(lvl)}
                  style={{
                    padding: "1.25rem 1rem",
                    borderRadius: "var(--radius-lg)",
                    border: `2px solid ${isSelected ? c.color : "hsl(var(--border))"}`,
                    background: isSelected ? c.bg : "hsl(var(--bg-card))",
                    cursor: "pointer", transition: "all 0.18s",
                    textAlign: "center",
                    transform: isSelected ? "translateY(-2px)" : "none",
                    boxShadow: isSelected ? `0 6px 20px ${c.color}30` : "none",
                  }}
                >
                  <div className={c.badge} style={{ display: "inline-block", padding: "0.3rem 0.75rem", borderRadius: "9999px", fontSize: "1rem", fontWeight: 800, marginBottom: "0.5rem" }}>
                    {lvl}
                  </div>
                  <div style={{ fontSize: "0.72rem", color: "hsl(var(--text-muted))", marginBottom: "0.2rem" }}>
                    {q.questions.length} câu hỏi
                  </div>
                  <div style={{ fontSize: "0.7rem", color: "hsl(var(--text-muted))" }}>
                    +{q.xpReward} XP
                  </div>
                  {isSelected && (
                    <div style={{ marginTop: "0.4rem", fontSize: "0.72rem", color: c.color, fontWeight: 600 }}>
                      ✓ Đã chọn
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Preview selected quiz */}
          <div className="glass" style={{ borderRadius: "var(--radius-lg)", padding: "1.25rem 1.5rem", marginBottom: "1.5rem", borderLeft: `4px solid ${lc.color}` }}>
            <div style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem" }}>
              <BookOpen size={18} style={{ color: lc.color, flexShrink: 0, marginTop: "2px" }} />
              <div>
                <div style={{ fontWeight: 700, fontSize: "0.92rem", marginBottom: "0.25rem" }}>{quiz.titleEn}</div>
                <div style={{ fontSize: "0.8rem", color: "hsl(var(--text-muted))" }}>{quiz.description}</div>
              </div>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "0.75rem", marginBottom: "1.5rem" }}>
            {[
              { icon: <Target size={16} />, label: "Câu hỏi", value: totalQ },
              { icon: <Star size={16} />, label: "XP thưởng", value: `+${quiz.xpReward}` },
              { icon: <CheckCircle size={16} />, label: "Điểm qua", value: `${quiz.passingScore}%` },
            ].map(({ icon, label, value }) => (
              <div key={label} className="glass" style={{ borderRadius: "var(--radius)", padding: "0.875rem", textAlign: "center" }}>
                <div style={{ color: lc.color, display: "flex", justifyContent: "center", marginBottom: "0.3rem" }}>{icon}</div>
                <div style={{ fontSize: "1.1rem", fontWeight: 800 }}>{value}</div>
                <div style={{ fontSize: "0.7rem", color: "hsl(var(--text-muted))" }}>{label}</div>
              </div>
            ))}
          </div>

          <button
            className="btn-primary"
            onClick={() => { resetQuiz(); setPhase("playing"); }}
            style={{ width: "100%", padding: "1rem", fontSize: "1rem", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", gap: "0.6rem" }}
          >
            Bắt đầu kiểm tra {selectedLevel} <ArrowRight size={18} />
          </button>
        </div>
      </div>
    );
  }

  // ─── RESULT ───────────────────────────────────────────────────
  if (phase === "result") {
    return (
      <div style={{ minHeight: "100vh" }}>
        <Navbar user={navUser} />
        <div style={{ maxWidth: "600px", margin: "3rem auto", padding: "0 1.5rem" }}>
          <div className="glass" style={{ borderRadius: "var(--radius-xl)", padding: "2.5rem 2rem", textAlign: "center" }}>
            <div style={{ fontSize: "3.5rem", marginBottom: "0.75rem" }}>{passed ? "🏆" : "📚"}</div>
            <span className={lc.badge} style={{ padding: "0.25rem 0.75rem", borderRadius: "9999px", fontSize: "0.8rem", fontWeight: 700, display: "inline-block", marginBottom: "0.75rem" }}>
              {selectedLevel}
            </span>
            <h2 style={{ fontSize: "1.5rem", fontWeight: 800, marginBottom: "0.375rem" }}>
              {passed ? "Xuất sắc! Bạn đã vượt qua!" : "Cố lên! Hãy thử lại!"}
            </h2>
            <p style={{ color: "hsl(var(--text-muted))", marginBottom: "2rem", fontSize: "0.88rem" }}>
              {passed ? `Kiến thức ${selectedLevel} của bạn rất tốt!` : `Cần đạt ${quiz.passingScore}% để vượt qua bài ${selectedLevel}.`}
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem", marginBottom: "2rem" }}>
              {[
                { label: "Điểm số", value: `${scorePercent}%`, color: passed ? "hsl(var(--accent))" : "hsl(var(--error))" },
                { label: "Đúng/Tổng", value: `${score}/${totalQ}`, color: lc.color },
                { label: "XP nhận được", value: `+${xpEarned}`, color: "hsl(var(--level-b1))" },
              ].map(({ label, value, color }) => (
                <div key={label} className="glass" style={{ borderRadius: "var(--radius)", padding: "1rem" }}>
                  <div style={{ fontSize: "1.4rem", fontWeight: 800, color }}>{value}</div>
                  <div style={{ fontSize: "0.72rem", color: "hsl(var(--text-muted))" }}>{label}</div>
                </div>
              ))}
            </div>

            {/* Review */}
            <div style={{ textAlign: "left", marginBottom: "2rem" }}>
              <div style={{ fontSize: "0.85rem", fontWeight: 700, marginBottom: "0.75rem" }}>📋 Chi tiết câu trả lời:</div>
              {quiz.questions.map((q, i) => {
                const userAns = answers[q.id];
                const correct = userAns === q.correctAnswer;
                return (
                  <div key={q.id} className="glass" style={{ borderRadius: "var(--radius)", padding: "0.875rem", marginBottom: "0.5rem" }}>
                    <div style={{ display: "flex", alignItems: "flex-start", gap: "0.625rem" }}>
                      {correct
                        ? <CheckCircle size={16} style={{ color: "hsl(var(--accent))", flexShrink: 0, marginTop: "2px" }} />
                        : <XCircle size={16} style={{ color: "hsl(var(--error))", flexShrink: 0, marginTop: "2px" }} />}
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: "0.8rem", fontWeight: 600, marginBottom: "0.2rem" }}>
                          Câu {i + 1}: {q.questionEn}
                        </div>
                        {!correct && (
                          <>
                            <div style={{ fontSize: "0.75rem", color: "hsl(var(--error))", marginBottom: "0.2rem" }}>
                              ✗ Bạn chọn: {q.options.find(o => o.id === userAns)?.text || "Không trả lời"}
                            </div>
                            <div style={{ fontSize: "0.75rem", color: "hsl(var(--accent))", marginBottom: "0.25rem" }}>
                              ✓ Đúng: {q.options.find(o => o.id === q.correctAnswer)?.text}
                            </div>
                            <div style={{ fontSize: "0.73rem", color: "hsl(var(--text-muted))", lineHeight: 1.5 }}>
                              💡 {q.explanationVi}
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center", flexWrap: "wrap" }}>
              <button className="btn-primary" onClick={() => { resetQuiz(); setPhase("playing"); }} style={{ display: "flex", alignItems: "center", gap: "0.4rem", padding: "0.625rem 1.5rem" }}>
                <RotateCcw size={15} /> Làm lại {selectedLevel}
              </button>
              <button className="btn-ghost" onClick={() => { resetQuiz(); setPhase("select"); }} style={{ padding: "0.625rem 1.5rem" }}>
                Chọn cấp độ khác
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ─── PLAYING ──────────────────────────────────────────────────
  const progressPct = Math.round((currentQ / totalQ) * 100);

  return (
    <div style={{ minHeight: "100vh" }}>
      <Navbar user={navUser} />
      <div style={{ maxWidth: "640px", margin: "0 auto", padding: "2rem 1.5rem" }}>

        {/* Top bar */}
        <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.25rem" }}>
          <button onClick={() => { resetQuiz(); setPhase("select"); }} style={{ background: "none", border: "none", cursor: "pointer", color: "hsl(var(--text-muted))", fontSize: "0.8rem" }}>
            ← Đổi cấp
          </button>
          <span className={lc.badge} style={{ padding: "0.2rem 0.6rem", borderRadius: "9999px", fontSize: "0.72rem", fontWeight: 700 }}>
            {selectedLevel}
          </span>
          <div style={{ flex: 1, height: "8px", background: "hsl(var(--bg-hover))", borderRadius: "4px", overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${progressPct}%`, background: `linear-gradient(90deg, ${lc.color}, ${lc.color}99)`, borderRadius: "4px", transition: "width 0.4s ease" }} />
          </div>
          <span style={{ fontSize: "0.8rem", color: "hsl(var(--text-muted))", whiteSpace: "nowrap" }}>
            {currentQ + 1}/{totalQ}
          </span>
        </div>

        {/* Question */}
        <div className="glass" style={{ borderRadius: "var(--radius-xl)", padding: "2rem", marginBottom: "1.25rem" }}>
          <div style={{ fontSize: "0.72rem", color: "hsl(var(--text-muted))", marginBottom: "0.75rem", fontWeight: 500 }}>
            Câu {currentQ + 1} — Trắc nghiệm
          </div>
          <h2 style={{ fontSize: "1.2rem", fontWeight: 700, lineHeight: 1.6 }}>
            {question.questionEn}
          </h2>
        </div>

        {/* Options */}
        <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem", marginBottom: "1.5rem" }}>
          {question.options.map((opt) => {
            const isSelected = selected === opt.id;
            const isCorrectOpt = confirmed && opt.id === question.correctAnswer;
            const isWrongSelected = confirmed && isSelected && !isCorrect;

            let bg = "hsl(var(--bg-card))";
            let border = "hsl(var(--border))";
            let textColor = "hsl(var(--text))";

            if (!confirmed && isSelected) { bg = `${lc.color}18`; border = lc.color; }
            if (isCorrectOpt) { bg = "hsl(var(--accent) / 0.1)"; border = "hsl(var(--accent))"; textColor = "hsl(var(--accent))"; }
            if (isWrongSelected) { bg = "hsl(var(--error) / 0.1)"; border = "hsl(var(--error))"; textColor = "hsl(var(--error))"; }

            return (
              <button
                key={opt.id}
                disabled={confirmed}
                onClick={() => setSelected(opt.id)}
                style={{
                  width: "100%", padding: "1rem 1.25rem",
                  borderRadius: "var(--radius)", border: `1.5px solid ${border}`,
                  background: bg, color: textColor, cursor: confirmed ? "default" : "pointer",
                  textAlign: "left", display: "flex", alignItems: "center", gap: "0.875rem",
                  fontWeight: isSelected || isCorrectOpt ? 600 : 400, fontSize: "0.9rem",
                  transition: "all 0.15s ease",
                }}
              >
                <span style={{ width: "28px", height: "28px", borderRadius: "50%", border: `1.5px solid ${border}`, display: "grid", placeItems: "center", fontSize: "0.75rem", fontWeight: 700, flexShrink: 0, background: isCorrectOpt ? "hsl(var(--accent))" : isWrongSelected ? "hsl(var(--error))" : "transparent", color: (isCorrectOpt || isWrongSelected) ? "white" : textColor }}>
                  {opt.id.toUpperCase()}
                </span>
                {opt.text}
                {isCorrectOpt && <CheckCircle size={16} style={{ marginLeft: "auto" }} />}
                {isWrongSelected && <XCircle size={16} style={{ marginLeft: "auto" }} />}
              </button>
            );
          })}
        </div>

        {/* Explanation */}
        {confirmed && (
          <div style={{ borderRadius: "var(--radius)", padding: "1rem 1.25rem", marginBottom: "1.25rem", background: isCorrect ? "hsl(var(--accent) / 0.1)" : "hsl(var(--error) / 0.1)", border: `1px solid ${isCorrect ? "hsl(var(--accent) / 0.3)" : "hsl(var(--error) / 0.3)"}` }}>
            <div style={{ fontWeight: 700, marginBottom: "0.375rem", color: isCorrect ? "hsl(var(--accent))" : "hsl(var(--error))" }}>
              {isCorrect ? "✅ Chính xác!" : "❌ Chưa đúng"}
            </div>
            <div style={{ fontSize: "0.82rem", lineHeight: 1.6 }}>🇺🇸 {question.explanationEn}</div>
            <div style={{ fontSize: "0.8rem", color: "hsl(var(--text-muted))", marginTop: "0.25rem", lineHeight: 1.6 }}>🇻🇳 {question.explanationVi}</div>
          </div>
        )}

        {!confirmed ? (
          <button className="btn-primary" style={{ width: "100%", justifyContent: "center", padding: "0.875rem" }} disabled={!selected} onClick={handleConfirm}>
            Xác nhận
          </button>
        ) : (
          <button className="btn-primary" style={{ width: "100%", justifyContent: "center", padding: "0.875rem", display: "flex", alignItems: "center", gap: "0.4rem" }} onClick={handleNext}>
            {currentQ + 1 >= totalQ ? "Xem kết quả" : "Câu tiếp theo"} <ArrowRight size={16} />
          </button>
        )}
      </div>
    </div>
  );
}
