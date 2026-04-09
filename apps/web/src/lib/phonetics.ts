// Vietnamese-style phonetic pronunciation guide
// Mục đích: giúp người Việt đọc tiếng Anh gần đúng hơn
// Format: "anh/vinh" style - ghi âm theo tiếng Việt

export const PHONETICS: Record<string, string> = {
  // === GREETINGS ===
  "hello": "hê-lô",
  "hi": "hai",
  "bye": "bai",
  "goodbye": "gút-bai",
  "good morning": "gút mo-ninh",
  "good afternoon": "gút áp-tờ-nun",
  "good evening": "gút i-vờ-ninh",
  "good night": "gút nai-t",
  "nice to meet you": "nai-s tờ mit diu",
  "how are you": "hao a diu",
  "thank you": "thanh-k diu",
  "thanks": "thanh-k-s",
  "sorry": "so-ri",
  "excuse me": "ek-skiuz mi",
  "please": "pli-z",
  "yes": "dé-s",
  "no": "nô",
  "ok": "ô-kê",
  "great": "grây-t",

  // === BODY PARTS ===
  "head": "hé-đ",
  "hair": "he",
  "face": "phây-s",
  "eye": "ai",
  "eyes": "ai-z",
  "ear": "ia",
  "ears": "ia-z",
  "nose": "nô-z",
  "mouth": "mao-t",
  "tooth": "tu-t",
  "teeth": "ti-t",
  "lip": "líp",
  "chin": "chin",
  "neck": "né-k",
  "shoulder": "shô-đờ",
  "arm": "a-m",
  "elbow": "eo-bô",
  "hand": "han-đ",
  "finger": "phi-nhgờ",
  "chest": "che-st",
  "stomach": "stắm-mắc",
  "back": "bắk",
  "leg": "lé-g",
  "knee": "ni",
  "foot": "phú-t",
  "feet": "phi-t",
  "toe": "tô",
  "skin": "skin",

  // === NUMBERS ===
  "one": "oăn",
  "two": "tu",
  "three": "thri",
  "four": "pho",
  "five": "phai-v",
  "six": "sík-s",
  "seven": "sé-vờn",
  "eight": "ây-t",
  "nine": "nai-n",
  "ten": "ten",
  "eleven": "i-lé-vờn",
  "twelve": "tueo-v",
  "thirteen": "thờ-ti-n",
  "twenty": "tueo-ơn-ti",
  "thirty": "thờ-ti",
  "fifty": "phíp-ti",
  "hundred": "hăn-đờ-rét",
  "thousand": "thao-zờn-đ",

  // === COLORS ===
  "red": "ré-đ",
  "blue": "bru",
  "green": "gri-n",
  "yellow": "de-lô",
  "white": "oai-t",
  "black": "blắk",
  "orange": "o-rinh-dờ",
  "purple": "pờ-pồl",
  "pink": "pinh-k",
  "brown": "braonh",
  "grey": "grây",
  "gray": "grây",

  // === DAYS ===
  "monday": "măn-đây",
  "tuesday": "tiu-z-đây",
  "wednesday": "wen-z-đây",
  "thursday": "thờ-z-đây",
  "friday": "phrái-đây",
  "saturday": "sắt-tờ-đây",
  "sunday": "săn-đây",

  // === MONTHS ===
  "january": "dzan-iu-eo-ri",
  "february": "phép-bru-eo-ri",
  "march": "ma-ch",
  "april": "ây-prồl",
  "may": "mây",
  "june": "dzu-n",
  "july": "dzu-lai",
  "august": "o-gờ-st",
  "september": "sép-tem-bờ",
  "october": "ok-tô-bờ",
  "november": "nô-vem-bờ",
  "december": "đi-sem-bờ",

  // === FAMILY ===
  "mother": "mắ-đờ",
  "father": "pha-đờ",
  "sister": "si-stờ",
  "brother": "brắ-đờ",
  "grandmother": "grăn-mắ-đờ",
  "grandfather": "grăn-pha-đờ",
  "daughter": "đo-tờ",
  "son": "săn",
  "wife": "oai-f",
  "husband": "hăz-bần-đ",
  "uncle": "ăng-kồl",
  "aunt": "a-n-t",
  "cousin": "kắ-zờn",

  // === FOOD ===
  "rice": "rái-s",
  "bread": "bré-đ",
  "water": "uo-tờ",
  "milk": "mil-k",
  "coffee": "cô-phi",
  "tea": "ti",
  "juice": "dzu-s",
  "egg": "ék",
  "meat": "mi-t",
  "seafood": "si-phud",
  "poultry": "pôl-tri",
  "beef": "bi-f",
  "apple": "áp-pồl",
  "banana": "bờ-na-nờ",
  "grape": "grây-p",
  "mango": "men-gô",

  // === CLOTHES ===
  "shirt": "shờ-t",
  "dress": "đré-s",
  "pants": "pan-ts",
  "shoes": "shu-z",
  "hat": "hắt",
  "jacket": "dzắk-ét",
  "skirt": "skờ-t",
  "socks": "so-ks",
  "glasses": "gla-si-z",

  // === ANIMALS ===
  "dog": "đo-g",
  "cat": "kắt",
  "bird": "bờ-đ",
  "fish": "phish",
  "horse": "ho-s",
  "cow": "kao",
  "pig": "pig",
  "chicken": "chi-kờn",
  "duck": "đắk",
  "goat": "gôt",
  "rabbit": "ráp-bít",
  "elephant": "e-li-phần-t",
  "tiger": "tai-gờ",
  "monkey": "mănh-ki",
  "snake": "snây-k",

  // === CLASSROOM ===
  "book": "búk",
  "pen": "phen",
  "pencil": "phen-sồl",
  "notebook": "nôu-búk",
  "desk": "đé-sk",
  "chair": "che",
  "teacher": "ti-chờ",
  "student": "stiu-đần-t",
  "eraser": "i-rây-zờ",
  "ruler": "ru-lờ",

  // === TRANSPORT ===
  "car": "ca",
  "bus": "bắ-s",
  "train": "trây-n",
  "plane": "plây-n",
  "taxi": "tắk-si",
  "bicycle": "bai-si-kồl",
  "motorbike": "mô-tờ-baik",

  // === COMMON VERBS ===
  "eat": "i-t",
  "drink": "đrinh-k",
  "sleep": "sli-p",
  "work": "uờ-k",
  "study": "stắ-đi",
  "play": "plây",
  "run": "răn",
  "walk": "uok",
  "read": "ri-đ",
  "write": "rái-t",
  "speak": "spi-k",
  "listen": "lí-sờn",
  "understand": "ăn-đờ-stăn-đ",
  "learn": "lờ-n",
  "help": "heo-p",
  "love": "lắv",
  "like": "lai-k",
  "want": "uon-t",
  "need": "ni-đ",
  "have": "hắv",

  // === WEATHER ===
  "sunny": "sắn-ni",
  "rainy": "rây-ni",
  "cloudy": "clao-đi",
  "windy": "uyn-đi",
  "hot": "hót",
  "cold": "côl-đ",
  "warm": "uorm",
  "cool": "cul",

  // === ADJECTIVES ===
  "big": "big",
  "small": "smol",
  "tall": "tol",
  "short": "sho-t",
  "fast": "phast",
  "slow": "slô",
  "good": "gút",
  "bad": "bắt",
  "beautiful": "biu-ti-phồl",
  "happy": "hắp-pi",
  "sad": "sắt",
  "tired": "tai-ờt",
  "hungry": "hăng-gri",
  "busy": "bí-zi",
  "easy": "i-zi",
  "difficult": "đi-phi-kồlt",
  "important": "im-po-tần-t",
  "interesting": "in-tờ-rés-tinh",
  "expensive": "ik-spén-siv",
  "cheap": "chi-p",

  // === COMMON PHRASES ===
  "i don't know": "ai đôn nô",
  "i understand": "ai ăn-đờ-stăn-đ",
  "i don't understand": "ai đôn ăn-đờ-stăn-đ",
  "can you help me": "kan diu heo-p mi",
  "how much": "hao măch",
  "how many": "hao mé-ni",
  "what time": "uot taim",
  "where is": "ue i-z",
  "my name is": "mai nây-m i-z",
};

/** Tra phiên âm Việt cho một từ tiếng Anh */
export function getPhonetic(word: string): string | null {
  const key = word.toLowerCase().trim();
  return PHONETICS[key] ?? null;
}

/** Trích từ chính từ vocabulary string như "head (đầu) — My head hurts." */
export function extractEnglishWord(en: string): string {
  // Remove content in parentheses, take before dash/em dash
  const cleaned = en
    .replace(/\(.*?\)/g, '')    // remove (...)
    .replace(/→.*$/, '')         // remove → ...
    .split(/\s*[—\-]\s*/)[0]     // take before dash
    .trim();
  // Return full cleaned phrase (for speaking full sentence context)
  return cleaned;
}

/** Trích chỉ từ đầu tiên (để tra phiên âm) */
export function extractFirstWord(en: string): string {
  const full = extractEnglishWord(en).toLowerCase();
  // Try full phrase first
  if (PHONETICS[full]) return full;
  // Try first word
  return full.split(/\s+/)[0];
}
