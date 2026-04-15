# 🎓 EnglishAI — Học Tiếng Anh Cùng AI
# https://english-platform-ten.vercel.app/

> **Nền tảng học tiếng Anh toàn diện** với lộ trình CEFR A1→C2, AI conversation, flashcard SRS, quiz tương tác và nhiều tính năng luyện tập.

[![Next.js](https://img.shields.io/badge/Next.js-16.2-black?logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?logo=typescript)](https://typescriptlang.org)
[![Prisma](https://img.shields.io/badge/Prisma-6.x-2D3748?logo=prisma)](https://prisma.io)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Neon-336791?logo=postgresql)](https://neon.tech)

---

## 📋 Mục lục

- [Tổng quan](#-tổng-quan)
- [Tính năng](#-tính-năng)
- [Kiến trúc](#-kiến-trúc)
- [Yêu cầu hệ thống](#-yêu-cầu-hệ-thống)
- [Cài đặt & Chạy local](#-cài-đặt--chạy-local)
- [Cấu trúc project](#-cấu-trúc-project)
- [Biến môi trường](#-biến-môi-trường)
- [Database](#-database)
- [Deploy lên Vercel](#-deploy-lên-vercel)
- [API Reference](#-api-reference)
- [Tech Stack](#-tech-stack)

---

## 🌟 Tổng quan

**EnglishAI** là nền tảng học tiếng Anh dành cho người Việt, tích hợp AI để cá nhân hóa lộ trình học theo chuẩn CEFR (A1 → C2). Người dùng có thể học từ vựng, luyện ngữ pháp, luyện hội thoại với AI, làm quiz và theo dõi tiến trình qua gamification (XP, streak, leaderboard).

**Production DB:** Neon PostgreSQL (cloud, Singapore)
**Web App:** Next.js 16 (Turbopack) — deploy Vercel

---

## ✨ Tính năng

### 📚 Nội dung học
| Tính năng | Mô tả |
|-----------|-------|
| **Bài học** | 69+ bài học chia theo CEFR A1→C2 (Vocabulary, Grammar, Reading, Listening, Writing, Speaking) |
| **Từ vựng** | 839+ từ vựng với phiên âm, định nghĩa EN/VI, ví dụ |
| **Flashcard SRS** | Hệ thống thẻ ghi nhớ theo thuật toán SM-2 (Spaced Repetition) |
| **Quiz** | Câu hỏi trắc nghiệm, điền từ, true/false theo từng bài học |

### 🤖 AI Features
| Tính năng | Mô tả |
|-----------|-------|
| **AI Chat** | Luyện hội thoại với AI theo 6 tình huống: Daily, Job Interview, Travel, Business, Academic, Debate |
| **CEFR-aware** | AI tự điều chỉnh độ khó theo cấp độ A1→C2 của người dùng |
| **Feedback tức thì** | AI sửa lỗi ngữ pháp, gợi ý từ vựng sau mỗi câu trả lời |
| **Generate Lesson** | Dùng Claude AI tạo bài học mới theo chủ đề |

### 🎮 Gamification
| Tính năng | Mô tả |
|-----------|-------|
| **XP System** | Nhận XP sau mỗi bài học/quiz/flashcard |
| **Streak** | Theo dõi chuỗi ngày học liên tiếp |
| **Leaderboard** | Bảng xếp hạng theo tuần/tháng/all-time |
| **Achievements** | Huy hiệu khi đạt mốc (7-day streak, 100 words, perfect score...) |

### 🛠 Luyện tập chuyên sâu
- **Luyện Viết** — Bài tập viết với gợi ý
- **Luyện Nghe** — Nghe và trả lời câu hỏi
- **Đọc Hiểu** — Reading comprehension
- **Phát Âm** — Text-to-speech luyện phát âm
- **Vocab Game** — Trò chơi từ vựng tương tác
- **Placement Test** — Kiểm tra trình độ đầu vào

### 👤 Tài khoản
- Đăng ký / Đăng nhập bằng email + password
- Lưu tiến trình học cá nhân
- Cài đặt ngôn ngữ giao diện (VI/EN)

---

## 🏗 Kiến trúc

```
┌─────────────────────────────────────────────────────────┐
│                    User Browser                         │
└─────────────────────┬───────────────────────────────────┘
                      │
┌─────────────────────▼───────────────────────────────────┐
│              Vercel Edge (CDN)                          │
│                                                         │
│  ┌──────────────────────────────────────────────────┐   │
│  │         Next.js 16 App (apps/web)                │   │
│  │                                                  │   │
│  │  Pages: /, /lessons, /vocabulary, /flashcards,   │   │
│  │         /quiz, /ai-chat, /leaderboard, ...       │   │
│  │                                                  │   │
│  │  API Routes (/api/...):                          │   │
│  │    auth, lessons, vocabulary, flashcards,        │   │
│  │    quizzes, ai-chat, progress, leaderboard       │   │
│  └──────────────────────────────────────────────────┘   │
└─────────────────────┬───────────────────────────────────┘
                      │
        ┌─────────────┴────────────┐
        │                         │
┌───────▼────────┐    ┌───────────▼──────────┐
│ Neon PostgreSQL│    │  OpenRouter / Groq   │
│  (Singapore)   │    │     AI APIs          │
│                │    │                      │
│  - users       │    │  - AI Chat           │
│  - lessons     │    │  - Grammar feedback  │
│  - vocabulary  │    │  - Lesson generation │
│  - flashcards  │    └──────────────────────┘
│  - progress    │
│  - streaks     │
└────────────────┘
```

### Monorepo Structure
```
english-platform/              ← Monorepo root (npm workspaces)
├── apps/
│   ├── web/                   ← Next.js frontend + API routes
│   └── api/                   ← Fastify REST API (optional)
├── packages/
│   ├── database/              ← Prisma schema + seed scripts
│   ├── types/                 ← Shared TypeScript types
│   ├── ui/                    ← Shared UI components
│   └── config/                ← Shared configs (ESLint, TS)
└── turbo.json                 ← Turborepo config
```

---

## 💻 Yêu cầu hệ thống

| Công cụ | Phiên bản |
|---------|-----------|
| Node.js | >= 20.0.0 |
| npm | >= 10.x |
| Git | bất kỳ |
| (Tùy chọn) Docker | >= 24.x |

---

## 🚀 Cài đặt & Chạy local

### 1. Clone project

```bash
git clone <repo-url>
cd english-platform
```

### 2. Cài dependencies

```bash
npm install
```

### 3. Cấu hình biến môi trường

```bash
# Copy file mẫu
cp .env.example .env
```

Mở `.env` và điền các giá trị (xem phần [Biến môi trường](#-biến-môi-trường)):

```env
# Dùng Neon PostgreSQL (khuyến nghị)
DATABASE_URL="postgresql://USER:PASS@ep-xxx.ap-southeast-1.aws.neon.tech/neondb?sslmode=require"
DIRECT_URL="postgresql://USER:PASS@ep-xxx.ap-southeast-1.aws.neon.tech/neondb?sslmode=require"

# Hoặc SQLite cho dev nhanh
# DATABASE_URL="file:./dev.db"
```

Tạo `.env.local` trong `apps/web/`:
```bash
cp apps/web/.env.local.example apps/web/.env.local  # nếu có
# hoặc tạo thủ công:
echo 'DATABASE_URL="..."' > apps/web/.env.local
```

### 4. Setup Database

```bash
# Generate Prisma Client
cd packages/database
npx prisma generate

# Push schema lên DB (tạo tables)
npx prisma db push

# Seed dữ liệu mẫu
node prisma/seed.js
node prisma/seed-big.js       # thêm 54 bài học + 65 vocab
node prisma/seed-vocab.js     # thêm 800+ từ vựng

# Quay lại root
cd ../..
```

### 5. Chạy development server

**Chỉ cần Web App (Next.js):**
```bash
cd apps/web
npx next dev --port 3000
```

**Chạy cả Web + API (Fastify):**
```bash
# Terminal 1 — Web
cd apps/web && npx next dev --port 3000

# Terminal 2 — API
cd apps/api && npx tsx src/server.ts
```

Truy cập: **http://localhost:3000**

---

## 📁 Cấu trúc project

```
english-platform/
├── apps/
│   ├── web/                          # Next.js App
│   │   ├── src/
│   │   │   ├── app/
│   │   │   │   ├── page.tsx          # Trang chủ (landing)
│   │   │   │   ├── lessons/          # Danh sách & chi tiết bài học
│   │   │   │   ├── vocabulary/       # Từ vựng theo cấp độ
│   │   │   │   ├── flashcards/       # Flashcard SRS
│   │   │   │   ├── quiz/             # Quiz tương tác
│   │   │   │   ├── ai-chat/          # Luyện hội thoại AI
│   │   │   │   ├── leaderboard/      # Bảng xếp hạng
│   │   │   │   ├── dashboard/        # Dashboard cá nhân
│   │   │   │   ├── placement-test/   # Kiểm tra đầu vào
│   │   │   │   ├── writing/          # Luyện viết
│   │   │   │   ├── listening/        # Luyện nghe
│   │   │   │   ├── reading/          # Đọc hiểu
│   │   │   │   ├── pronunciation/    # Luyện phát âm
│   │   │   │   ├── vocab-game/       # Trò chơi từ vựng
│   │   │   │   ├── login/            # Đăng nhập
│   │   │   │   ├── register/         # Đăng ký
│   │   │   │   ├── settings/         # Cài đặt
│   │   │   │   └── api/              # Next.js API Routes
│   │   │   │       ├── auth/         ← Đăng ký, đăng nhập, logout
│   │   │   │       ├── lessons/      ← CRUD bài học
│   │   │   │       ├── vocabulary/   ← Từ vựng
│   │   │   │       ├── flashcards/   ← Flashcard + review SRS
│   │   │   │       ├── quizzes/      ← Quiz + attempt
│   │   │   │       ├── ai-chat/      ← AI conversation
│   │   │   │       ├── progress/     ← Tiến trình học
│   │   │   │       └── leaderboard/  ← Xếp hạng
│   │   │   ├── components/           # UI Components (Navbar, ...)
│   │   │   ├── lib/                  # Utilities (db, auth-client, ...)
│   │   │   └── i18n/                 # Đa ngôn ngữ (VI/EN)
│   │   ├── .env.local                # Biến môi trường (không commit)
│   │   ├── next.config.ts
│   │   └── tsconfig.json
│   │
│   └── api/                          # Fastify REST API (optional)
│       ├── src/
│       │   ├── server.ts             # Entry point
│       │   └── routes/               # Route handlers
│       ├── tsconfig.json
│       └── package.json
│
├── packages/
│   └── database/
│       ├── prisma/
│       │   ├── schema.prisma         # Database schema
│       │   ├── seed.js               # Seed cơ bản (levels + vocab + lessons)
│       │   ├── seed-big.js           # Seed đầy đủ A1→C2
│       │   ├── seed-vocab.js         # 800+ từ vựng
│       │   └── seed-pg.ts            # Seed dùng pg driver trực tiếp
│       └── src/index.ts              # Export Prisma client
│
├── .env                              # Biến môi trường root (không commit)
├── .env.example                      # Mẫu biến môi trường
├── docker-compose.yml                # PostgreSQL + Redis local (nếu cần)
├── turbo.json                        # Turborepo config
├── DEPLOY.md                         # Hướng dẫn deploy chi tiết
└── README.md                         # File này
```

---

## 🔐 Biến môi trường

### `apps/web/.env.local` (Frontend)

| Biến | Mô tả | Ví dụ |
|------|-------|-------|
| `DATABASE_URL` | Neon PostgreSQL pooled URL | `postgresql://...` |
| `DIRECT_URL` | Neon PostgreSQL direct URL | `postgresql://...` |
| `BETTER_AUTH_SECRET` | Secret key cho auth (32+ chars) | `k9F2sPq1...` |
| `BETTER_AUTH_URL` | URL của app | `https://your-app.vercel.app` |
| `OPENROUTER_API_KEY` | API key OpenRouter (AI Chat) | `sk-or-v1-...` |
| `OPENROUTER_MODEL` | Model AI mặc định | `qwen/qwen3-30b-a3b:free` |
| `ANTHROPIC_API_KEY` | API key Anthropic Claude (tùy chọn) | `sk-ant-...` |
| `NEXT_PUBLIC_APP_URL` | URL public của app | `https://your-app.vercel.app` |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary (upload ảnh/audio) | `ddadigj91` |
| `CLOUDINARY_API_KEY` | Cloudinary API key | `744865234145478` |
| `CLOUDINARY_API_SECRET` | Cloudinary secret | `...` |

### `.env` (Root / API server)

Tương tự web, thêm:

| Biến | Mô tả | Mặc định |
|------|-------|---------|
| `API_PORT` | Port Fastify API | `3001` |
| `NODE_ENV` | Environment | `development` |
| `REDIS_URL` | Redis connection (nếu dùng) | `redis://localhost:6379` |

---

## 🗄 Database

### Schema chính

```
users              → User accounts, auth, settings
sessions           → Login sessions
levels             → 6 CEFR levels: A1, A2, B1, B2, C1, C2
lessons            → Bài học (type: VOCABULARY/GRAMMAR/READING/LISTENING/WRITING/SPEAKING)
vocabulary         → Từ vựng + phonetic + example EN/VI
flashcard_decks    → Nhóm thẻ ghi nhớ
flashcards         → Từng thẻ (front/back)
flashcard_reviews  → SM-2 review history per user
quizzes            → Quiz liên kết với lesson
quiz_questions     → Câu hỏi (MULTIPLE_CHOICE/TRUE_FALSE/FILL_BLANK)
quiz_attempts      → Lịch sử làm bài của user
user_progress      → Tiến trình học bài của user
user_streaks       → Streak + XP + total minutes
xp_history         → Lịch sử nhận XP
achievements       → Danh sách huy hiệu
user_achievements  → Huy hiệu đã đạt được
conversation_sessions → Phiên hội thoại AI
conversation_messages → Tin nhắn trong phiên
```

### Dữ liệu đã seed (production Neon)
- ✅ 6 cấp độ CEFR
- ✅ **839+ từ vựng** (A1: 207, A2: 193, B1: 176, B2: 115, C1: 62, C2: 86)
- ✅ **69+ bài học** đầy đủ nội dung song ngữ EN/VI
- ✅ 137+ flashcards
- ✅ 6 achievements

### Prisma commands

```bash
cd packages/database

npx prisma generate          # Generate client
npx prisma db push           # Sync schema → DB (no migration files)
npx prisma migrate dev       # Tạo migration file + apply
npx prisma studio            # GUI quản lý DB tại localhost:5555
```

---

## 🚀 Deploy lên Vercel

### Bước 1: Tạo Neon Database

1. Vào [neon.tech](https://neon.tech) → Sign up → New Project
2. Region: **Singapore** (gần Việt Nam)
3. Copy **Connection Strings** (Pooled + Direct)

### Bước 2: Deploy

**Option A — Vercel CLI:**
```bash
npm install -g vercel
cd apps/web
vercel --prod
```

**Option B — GitHub Auto-deploy:**
1. Push code lên GitHub
2. Import repo vào [vercel.com](https://vercel.com)
3. Root Directory: `apps/web`
4. Framework: Next.js

### Bước 3: Environment Variables trên Vercel

Vào **Settings → Environment Variables** và thêm:

```
DATABASE_URL          = postgresql://... (Neon pooled)
DIRECT_URL            = postgresql://... (Neon direct)
BETTER_AUTH_SECRET    = <random 32 chars>
BETTER_AUTH_URL       = https://your-app.vercel.app
OPENROUTER_API_KEY    = sk-or-v1-...
OPENROUTER_MODEL      = qwen/qwen3-30b-a3b:free
NEXT_PUBLIC_APP_URL   = https://your-app.vercel.app
```

### Bước 4: Setup DB lần đầu

```bash
# Từ máy local, với DATABASE_URL trỏ về Neon:
cd packages/database
npx prisma db push
node prisma/seed.js
node prisma/seed-big.js
node prisma/seed-vocab.js
```

> Xem chi tiết: [DEPLOY.md](./DEPLOY.md)

---

## 📡 API Reference

### Web API Routes (`/api/...`)

| Method | Endpoint | Mô tả |
|--------|----------|-------|
| `POST` | `/api/auth/register` | Đăng ký tài khoản |
| `POST` | `/api/auth/login` | Đăng nhập |
| `POST` | `/api/auth/logout` | Đăng xuất |
| `GET` | `/api/lessons` | Danh sách bài học (filter: level, type, page) |
| `GET` | `/api/lessons/[id]` | Chi tiết bài học |
| `GET` | `/api/vocabulary` | Từ vựng (filter: level, pos, q, page) |
| `GET` | `/api/flashcards` | Flashcard cần ôn tập hôm nay |
| `POST` | `/api/flashcards/review` | Submit kết quả review (SM-2) |
| `GET` | `/api/quizzes/[id]` | Chi tiết quiz |
| `POST` | `/api/quizzes/[id]/attempt` | Submit bài quiz |
| `POST` | `/api/ai-chat` | Gửi tin nhắn đến AI |
| `GET` | `/api/progress/[userId]` | Lấy tiến trình học |
| `POST` | `/api/progress/complete` | Đánh dấu hoàn thành bài học |
| `GET` | `/api/leaderboard` | Bảng xếp hạng (period: weekly/monthly/alltime) |

### Fastify API (`localhost:3001/api/v1/...`)

> API này là optional — web app hoạt động độc lập qua Next.js API routes.

---

## 🛠 Tech Stack

### Frontend
| Technology | Version | Mục đích |
|------------|---------|---------|
| **Next.js** | 16.2 | React framework + SSR + API routes |
| **React** | 19.2 | UI library |
| **TypeScript** | 5.7 | Type safety |
| **Tailwind CSS** | v4 | Styling |
| **next-intl** | 4.9 | Internationalization (VI/EN) |
| **Zustand** | 5.0 | State management |
| **TanStack Query** | 5.x | Data fetching & caching |
| **Lucide React** | 1.7 | Icons |

### Backend
| Technology | Version | Mục đích |
|------------|---------|---------|
| **Prisma** | 6.x | ORM + DB migrations |
| **PostgreSQL** | 16 | Database (Neon cloud) |
| **Better Auth** | 1.x | Authentication |
| **Fastify** | 5.x | REST API server (optional) |

### AI / External Services
| Service | Mục đích |
|---------|---------|
| **OpenRouter** | AI Chat (Groq Llama 4, Qwen, v.v.) |
| **Anthropic Claude** | Generate lesson content |
| **Cloudinary** | Upload ảnh/audio |
| **Neon** | Serverless PostgreSQL |

### DevOps
| Tool | Mục đích |
|------|---------|
| **Turborepo** | Monorepo build tool |
| **Vercel** | Hosting + CI/CD |
| **Docker Compose** | Local Redis/PostgreSQL (optional) |

---

## 🤝 Đóng góp

1. Fork repository
2. Tạo branch: `git checkout -b feat/ten-tinh-nang`
3. Commit: `git commit -m "feat: mô tả ngắn"`
4. Push: `git push origin feat/ten-tinh-nang`
5. Tạo Pull Request

**Commit convention:** `feat | fix | refactor | docs | chore: mô tả`

---

## 📄 License

MIT © EnglishAI Team
