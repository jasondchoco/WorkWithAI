import type { Metadata } from "next";
import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://workwithai.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "WorkWithAI | AI Business x Product",
    template: "%s | WorkWithAI",
  },
  description: "비개발자가 AI로 사업 구조를 바꾼 실전 기록",
  keywords: [
    "AI 비즈니스",
    "AI 포트폴리오",
    "비개발자 AI",
    "AI 자동화",
    "서재문",
    "Jason Seo",
  ],
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: "WorkWithAI",
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <head>
        <link
          rel="stylesheet"
          as="style"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body className="antialiased">
        <Navigation />
        {children}
        <Footer />
      </body>
    </html>
  );
}
