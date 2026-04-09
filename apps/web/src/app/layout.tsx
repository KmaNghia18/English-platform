import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages } from "next-intl/server";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "EnglishAI — Học Tiếng Anh Cùng AI",
    template: "%s | EnglishAI",
  },
  description:
    "Website học tiếng Anh toàn diện với AI, hệ thống CEFR A1-C2, flashcard SRS, quiz tương tác và luyện hội thoại.",
  keywords: ["học tiếng anh", "english learning", "CEFR", "AI", "flashcard", "quiz"],
  authors: [{ name: "EnglishAI" }],
  openGraph: {
    type: "website",
    locale: "vi_VN",
    alternateLocale: "en_US",
    title: "EnglishAI — Học Tiếng Anh Cùng AI",
    description: "Lộ trình học tiếng Anh cá nhân hóa từ A1 đến C2 với AI",
    siteName: "EnglishAI",
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getLocale();
  const messages = await getMessages();

  return (
    <html lang={locale} className="dark" suppressHydrationWarning>
      <body className={`${inter.variable} ${jakarta.variable} font-sans antialiased`} suppressHydrationWarning>
        {/* Ambient background orbs */}
        <div className="orb orb-primary" aria-hidden="true" />
        <div className="orb orb-secondary" aria-hidden="true" />
        <div className="orb orb-accent" aria-hidden="true" />

        <NextIntlClientProvider messages={messages} locale={locale}>
          <div className="page-content">
            {children}
          </div>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

