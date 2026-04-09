# 🚀 Hướng dẫn Deploy English Platform

## Tổng quan kiến trúc

```
Local Dev:  Next.js → in-memory store (không cần DB)
Production: Next.js (Vercel) → Neon PostgreSQL (cloud)
```

---

## BƯỚC 1: Tạo Neon Database (miễn phí)

1. Truy cập **https://neon.tech** → Sign up bằng GitHub (free)
2. Nhấn **"New Project"**
3. Đặt tên: `english-platform`, region: `Singapore` (gần VN nhất)
4. Sau khi tạo xong, copy **Connection string**:
   ```
   postgresql://USER:PASSWORD@ep-xxx.ap-southeast-1.aws.neon.tech/english_platform?sslmode=require
   ```
5. Vào **Settings → Connection Pooling**, copy thêm **Pooled connection string**

---

## BƯỚC 2: Cập nhật .env

Mở file `.env` tại root project, thêm:

```env
# Neon DB (production)
DATABASE_URL="postgresql://USER:PASS@ep-xxx.ap-southeast-1.aws.neon.tech/english_platform?sslmode=require"
DIRECT_URL="postgresql://USER:PASS@ep-xxx.ap-southeast-1.aws.neon.tech/english_platform?sslmode=require"
```

> ⚠️ **Lưu ý**: `DATABASE_URL` = pooled connection, `DIRECT_URL` = direct connection
> Neon cung cấp cả 2 trong dashboard.

---

## BƯỚC 3: Push schema lên Neon

```bash
cd packages/database
npx prisma generate
npx prisma db push
```

Verify schema OK:
```bash
npx prisma studio  # Mở UI quản lý DB
```

---

## BƯỚC 4: Seed dữ liệu

```bash
# Chạy seed SQL lên Neon (thay DATABASE_URL trong lệnh)
npx tsx scripts/seed-neon.ts
```

Hoặc copy nội dung `packages/database/prisma/seed.sql` vào **Neon SQL Editor** (trong dashboard).

---

## BƯỚC 5: Deploy lên Vercel

### Option A: Vercel CLI (nhanh nhất)
```bash
npm install -g vercel
vercel login
vercel --prod
```

### Option B: GitHub + Vercel (auto-deploy)
1. Push code lên GitHub
2. Vào **vercel.com** → Import repository
3. Framework: Next.js, Root: `apps/web`
4. Set environment variables (xem phần dưới)

### Environment variables trên Vercel:
| Key | Value |
|---|---|
| `DATABASE_URL` | Neon pooled connection string |
| `DIRECT_URL` | Neon direct connection string |
| `OPENROUTER_API_KEY` | sk-or-v1-... |
| `OPENROUTER_MODEL` | qwen/qwen3-30b-a3b:free |
| `NEXTAUTH_SECRET` | (random 32 chars) |
| `NEXTAUTH_URL` | https://your-app.vercel.app |

Generate NEXTAUTH_SECRET:
```bash
openssl rand -base64 32
# hoặc: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

---

## BƯỚC 6: vercel.json (nếu cần)

Tạo file `apps/web/vercel.json`:
```json
{
  "buildCommand": "cd ../.. && npm run build --workspace=apps/web",
  "outputDirectory": ".next"
}
```

---

## Cấu trúc hoạt động sau deploy

```
User → Vercel Edge → Next.js API Route → Neon PostgreSQL
                                         (Serverless PG)
```

- **Auth**: Register/Login → lưu user vào Neon với `passwordHash` + `passwordSalt`
- **Data**: Lessons, Vocabulary, Flashcards → query từ Neon
- **AI Chat**: Next.js → OpenRouter API (không cần DB)
- **Session**: Cookie-based (7 ngày), stateless

---

## Kiểm tra sau deploy

```bash
# Test register
curl -X POST https://your-app.vercel.app/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@test.com","password":"Test12345"}'

# Test login
curl -X POST https://your-app.vercel.app/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"Test12345"}'
```

---

## FAQ

**Q: Local dev có cần Neon không?**
A: Không. Khi `DATABASE_URL` chứa `localhost`, app tự dùng in-memory store.

**Q: Data local có sang production không?**
A: Không. Production dùng Neon riêng. Cần seed lại dữ liệu.

**Q: Neon free tier có đủ dùng không?**
A: Có. Free tier: 512MB storage, 3GB bandwidth/tháng — dư cho demo/production nhỏ.
